import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Auth from "./Routes/AuthRoute.js";
import cors from "cors";

dotenv.config();
const app = express();
app.use(express.json());
const port = process.env.PORT || 1322;
const mongoUrl = process.env.MONGO_URL || "mongodb://localhost:27017/e_voting_system";

app.use(cors());
app.use("/api/auth", Auth);

mongoose
  .connect(mongoUrl)
  .then(() => console.log("Connected With DB Successfull"))
  .catch((e) => console.error("Db Connection Failed:", e.message || e));

app.listen(port, () => {
  console.log(`Server is Listening on PORT ${port}`);
});
