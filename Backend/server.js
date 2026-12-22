import { db } from "../Database/database.js";
import express from "express";
import crypto from "node:crypto";
import { promisify } from "node:util";

const app = express();
app.use(express.json());
    const buff = await scrypt(password, salt, 64);
    return buff.toString("hex");
}



app.listen(3000, () => {
    console.log("app is running on port 3000");
});