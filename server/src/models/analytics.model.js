import mongoose from "mongoose";

const analyticsSchema = new mongoose.Schema(
  {
    urlId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Url",
      required: true,
      index: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    ipAddress: {
      type: String,
      default: null,
    },

    userAgent: {
      type: String,
      default: null,
    },

    referrer: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

analyticsSchema.index({
  userId: 1,
  createdAt: -1,
});

analyticsSchema.index({
  urlId: 1,
  createdAt: -1,
});

const Analytics = mongoose.model(
  "Analytics",
  analyticsSchema
);

export default Analytics;