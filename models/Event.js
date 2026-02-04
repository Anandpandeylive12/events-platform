import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
  title: String,
  datetime: Date,
  venueName: String,
  venueAddress: String,
  city: { type: String, default: "Sydney" },
  description: String,
  category: [String],
  imageUrl: String,
  sourceName: String,
  originalUrl: String,
  status: {
    type: String,
    enum: ["new", "updated", "inactive", "imported"],
    default: "new"
  },
  lastScrapedAt: Date,
  importedAt: Date,
  importedBy: String,
  importNotes: String,
  aiSummary: {
  type: String
}

});

export default mongoose.models.Event || mongoose.model("Event", EventSchema);
