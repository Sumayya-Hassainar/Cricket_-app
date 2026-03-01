const mongoose = require("mongoose")

const matchSchema = new mongoose.Schema({
  teamA: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
  teamB: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
  totalRuns: { type: Number, default: 0 },
  wickets: { type: Number, default: 0 },
  balls: { type: Number, default: 0 },
  status: { type: String, enum: ["live", "completed"], default: "live" }
}, { timestamps: true })

module.exports = mongoose.model("Match", matchSchema)