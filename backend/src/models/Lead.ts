import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    company: String,
    status: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Lead", LeadSchema);