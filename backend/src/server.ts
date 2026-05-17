import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import leadRoutes from "./routes/leadRoutes";

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/leads", leadRoutes);
mongoose
  .connect("mongodb://127.0.0.1:27017/smart-leads")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});