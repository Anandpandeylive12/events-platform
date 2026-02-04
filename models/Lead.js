import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema({
  email: String,
  eventId: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Lead =
  mongoose.models.Lead || mongoose.model("Lead", LeadSchema);

export default Lead;
