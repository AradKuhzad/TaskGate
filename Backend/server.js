import { db } from "../Database/database.js";
import express from "express";
import crypto from "node:crypto";
import { promisify } from "node:util";

const app = express();
app.use(express.json());
const scrypt =



app.listen(3000, () => {
    console.log("app is running on port 3000");
});