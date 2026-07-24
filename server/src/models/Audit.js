const mongoose = require("mongoose");

const auditSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
    },

    status: Number,

    responseTime: Number,

    https: Boolean,

    title: String,

    server: String,

    contentType: String,

    checkedAt: Date,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Audit", auditSchema);