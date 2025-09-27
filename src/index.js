import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import config from "./config/index.js";
import connectDB from "./config/db.js";
import router from "./routes/index.js";

const app = express();

app.use(cors({ credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/", router());

app.get("/", (_, res) => res.send("Hello, World!"));

connectDB().then(() => {
    app.listen(config.PORT, () => { 
        console.log(`Server is listening on http://localhost:${config.PORT}`)
    });
});