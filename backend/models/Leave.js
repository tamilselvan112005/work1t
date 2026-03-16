const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  // ⭐ ADDED: Names from the frontend
  studentName: {
    type: String,
    required: true
  },
  mentorName: {
    type: String,
    required: true
  },
  chairpersonName: {
    type: String,
    required: true
  },

  type: {
    type: String,
    // Added capitalized versions to match what React sends
    enum: ["leave", "od", "Leave", "OD"], 
    required: true
  },

  // ⭐ ADDED: Dates from the frontend
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },

  reason: {
    type: String,
    required: true
  },

  // ⭐ ADDED: Proof file path for ODs
  proof: {
    type: String,
    default: null
  },

  status: {
    type: String,
    enum: ["pending", "approved", "rejected", "Pending", "Approved", "Rejected"],
    default: "pending"
  },

  // ⭐ ADDED (Optional): Individual flow statuses for your dashboard UI
  mentorStatus: { type: String, default: "pending" },
  cpStatus: { type: String, default: "pending" },
  hodStatus: { type: String, default: "pending" },

  semester: {
    type: Number,
    default: 1 
  }

}, { timestamps: true });

module.exports = mongoose.model("Leave", leaveSchema);