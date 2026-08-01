import mongoose from "mongoose";
import Url from "../models/url.model.js";
import Analytics from "../models/analytics.model.js";

export const getAnalyticsSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    const [totalUrls, clickResult] = await Promise.all([
      Url.countDocuments({
        userId,
      }),

      Url.aggregate([
        {
          $match: {
            userId,
          },
        },
        {
          $group: {
            _id: null,
            totalClicks: {
              $sum: "$clickCount",
            },
          },
        },
      ]),
    ]);

    const totalClicks =
      clickResult.length > 0
        ? clickResult[0].totalClicks
        : 0;

    return res.status(200).json({
      success: true,

      summary: {
        totalUrls,
        totalClicks,
      },
    });
  } catch (error) {
    console.error(
      "GET ANALYTICS SUMMARY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch analytics summary",
    });
  }
};


export const getClicksByDate = async (req, res) => {
  try {
    const userId = req.user._id;

    const days = Math.min(
      Math.max(Number(req.query.days) || 7, 1),
      90
    );

    const startDate = new Date();

    startDate.setDate(
      startDate.getDate() - (days - 1)
    );

    startDate.setHours(0, 0, 0, 0);

    const clicks = await Analytics.aggregate([
      {
        $match: {
          userId,
          createdAt: {
            $gte: startDate,
          },
        },
      },

      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
            },
          },

          clicks: {
            $sum: 1,
          },
        },
      },

      {
        $sort: {
          _id: 1,
        },
      },

      {
        $project: {
          _id: 0,
          date: "$_id",
          clicks: 1,
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      clicks,
    });
  } catch (error) {
    console.error(
      "GET CLICKS BY DATE ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch click analytics",
    });
  }
};

export const getRecentActivity = async (req, res) => {
  try {
    const userId = req.user._id;

    const activities = await Analytics.find({
      userId,
    })
      .sort({
        createdAt: -1,
      })
      .limit(10)
      .populate(
        "urlId",
        "shortCode originalUrl"
      );

    return res.status(200).json({
      success: true,
      activities,
    });
  } catch (error) {
    console.error(
      "GET RECENT ACTIVITY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch recent activity",
    });
  }
};
export const getUrlAnalytics = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid URL id" });
    }
    const url = await Url.findOne({ _id: req.params.id, userId: req.user._id });
    if (!url) return res.status(404).json({ success: false, message: "URL not found" });

    const clicks = await Analytics.aggregate([
      { $match: { urlId: url._id } },
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, clicks: { $sum: 1 } } },
      { $sort: { _id: 1 } },
      { $project: { _id: 0, date: "$_id", clicks: 1 } },
    ]);

    return res.status(200).json({ success: true, analytics: { url, clicks } });
  } catch (error) {
    console.error("GET URL ANALYTICS ERROR:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch URL analytics" });
  }
};
