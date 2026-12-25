import { db } from "../Database/database.js";
import express from "express";
import crypto from "node:crypto";
import { promisify } from "node:util";
import { randomBytes } from "node:crypto";

const app = express();
app.use(express.json());
const scryptAsync = promisify(crypto.scrypt);

async function hashPassword(password, salt) {
    const buff = await scryptAsync(password, salt, 64);
    return buff.toString("hex");
};

async function verifyPassword(password, salt, storedHash) {
    const newHash = await hashPassword(password, salt);
    const newBuffer = Buffer.from(newHash, "hex");
    const storedBuffer = Buffer.from(storedHash, "hex");
    if (newBuffer.length !== storedBuffer.length) {
        return false;
    };
    return crypto.timingSafeEqual(newBuffer, storedBuffer);
};

app.post("/register", async (req, res) => {
    const { email, password } = req.body;
    if (typeof email !== "string" || typeof password !== "string" ||
         email === "" || password === "") {
        return res.status(400).json({
            error: "Bad Requests!"
        });
    };

    const user = db.prepare(`
         SELECT id FROM users WHERE email = ?
        `).get(email);

        if (user) {
            return res.status(409).json({
                error: "Email already exists!"
            });
        }

         const salt = randomBytes(16).toString("hex");
         const passwordHash = await hashPassword(password, salt);
         db.prepare(`
            INSERT INTO users (email, password_hash, salt)
            VALUES (?, ?, ?)
            `).run(email, passwordHash, salt);

         return res.status(201).json({
              message: "User registered successfully"
        });

}); 


app.post("/login", async (req, res) => {
    const { email, password } = req.body;
        if (typeof email !== "string" || typeof password !== "string" ||
         email === "" || password === "") {
        return res.status(400).json({
            error: "Bad Requests!"
        });
    };
    const user = db.prepare(`
        SELECT * FROM users WHERE email = ?
        `).get(email);

        if (!user) {
            return res.status(401).json({
                error: "Invalid User"
            });
        }

        const verifyPasslogin = await verifyPassword(password, user.salt, user.password_hash); 
        if (!verifyPasslogin) {
            return res.status(401).json({
                error: "Invalid email or password!"
            });
        };
        const expiresAt =  new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();

        const token = randomBytes(32).toString("hex");
        db.prepare(`
            INSERT INTO sessions (token, user_id, expires_at)
            VALUES (?, ?, ?)
            `).run(token, user.id, expiresAt);
            res.status(200).json({
                message: "Successed!",
                sessions: token
            })
});


function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization
    if (!authHeader) {
        return res.status(401).json({
            error: "Unauthorized!"
        });
    };
    
    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer" || !parts[1]) {
        return res.status(401).json({
            error: "Invalid token format!"
        });
    }
    const token = parts[1];

    const session = db.prepare(`
         SELECT users.id, users.email, users.role, sessions.expires_at
         FROM sessions
         JOIN users ON sessions.user_id = users.id
         WHERE sessions.token = ? 
        `).get(token);

        if (!session) {
            return res.status(401).json({
                error: "Unauthorized!"
            });
        }

        if (Date.parse(session.expires_at) <= Date.now()) {
            return res.status(401).json({
                error: "It has expired!"
            });
        }
        req.user = {
            id: session.id,
            email: session.email,
            role: session.role
        };
        next();

};

app.get("/tasks", authMiddleware, (req, res) => {
    res.json({
        id: req.user.id,
        email: req.user.email,
        role: req.user.role
    });
});

function requireAdmin(req, res, next) {
    if (req.user.role !== "ADMIN") {
        return res.status(403).json({
            error: "Forbidden!"
        });
    };

    next();
};

app.get("/admin", authMiddleware, requireAdmin, (req, res) => {
    res.json({
        message: "Welcome Admin!"
    });
});

app.get("/admin/users", authMiddleware, requireAdmin, (req, res) => {
    const users = db.prepare(`
        SELECT id, email, role FROM users
        `).all();
        return res.status(200).json({
            users: users
        });
});

app.get("/admin/users/:id", authMiddleware, requireAdmin, (req, res) => {
    const userId = Number(req.params.id);

            if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                error: "Invalid User ID!"
            });
        };

    const user = db.prepare(`
        SELECT id, email, role FROM users WHERE id = ?
        `).get(userId);
        if (!user) {
            return res.status(404).json({
                error: "User Not Found!"
            });
        };

        res.status(200).json({
            message: "User Found.",
            user: user
        });
});


app.patch("/admin/users/:id/role", authMiddleware, requireAdmin, (req, res) => {
    
});

app.listen(3000, () => {
    console.log("app is running on port 3000");
});

