import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // loads .env file and adds to process.env

const app = express();

// middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Your server is listening")
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})