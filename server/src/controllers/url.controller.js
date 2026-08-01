import mongoose from "mongoose";

import Url from "../models/url.model.js";
import Analytics from "../models/analytics.model.js";

import { generateShortCode } from "../services/url.service.js";
import { normalizeUrl } from "../utils/normalizeUrl.js";

import redisClient, {
    isRedisAvailable,
} from "../config/redis.js";


/*
|--------------------------------------------------------------------------
| Create Short URL
|--------------------------------------------------------------------------
*/

export const createShortUrl = async (req, res) => {
    try {
        const { originalUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({
                success: false,
                message: "URL is required",
            });
        }

        let normalizedUrl;

        try {
            normalizedUrl = normalizeUrl(originalUrl);
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }

        const shortCode = await generateShortCode();

        const newUrl = await Url.create({
            originalUrl: normalizedUrl,
            shortCode,
            userId: req.user._id,
        });

        const shortUrl = `${process.env.BACKEND_URL}/${shortCode}`;

        return res.status(201).json({
            success: true,
            message: "Short URL created successfully",

            url: {
                id: newUrl._id,
                originalUrl: newUrl.originalUrl,
                shortCode: newUrl.shortCode,
                shortUrl,
                clickCount: newUrl.clickCount,
                createdAt: newUrl.createdAt,
            },
        });
    } catch (error) {
        console.error("CREATE SHORT URL ERROR:", error);

        // MongoDB duplicate shortCode
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Short code collision. Please try again.",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


/*
|--------------------------------------------------------------------------
| Redirect Short URL
|--------------------------------------------------------------------------
*/

export const redirectShortUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const cacheKey = `url:cache:${shortCode}`;

        let cachedUrl = null;
        let originalUrl;
        let url;


        /*
        |--------------------------------------------------------------------------
        | Try Redis Cache
        |--------------------------------------------------------------------------
        */

        if (isRedisAvailable()) {
            try {
                cachedUrl = await redisClient.get(cacheKey);
            } catch (error) {
                console.error(
                    "Redis GET error:",
                    error.message
                );
            }
        }


        /*
        |--------------------------------------------------------------------------
        | Cache Hit
        |--------------------------------------------------------------------------
        */

        if (cachedUrl) {
            /*
             * We still fetch the URL document because we need:
             *
             * - url._id
             * - url.userId
             * - isActive
             *
             * for analytics and click tracking.
             */

            url = await Url.findOne({
                shortCode,
                isActive: true,
            });

            /*
             * URL may have been deleted/deactivated while
             * Redis still contains the cached URL.
             */

            if (!url) {
                if (isRedisAvailable()) {
                    try {
                        await redisClient.del(cacheKey);
                    } catch (error) {
                        console.error(
                            "Redis DEL error:",
                            error.message
                        );
                    }
                }

                return res.status(404).json({
                    success: false,
                    message: "Short URL not found",
                });
            }

            originalUrl = cachedUrl;
        }


        /*
        |--------------------------------------------------------------------------
        | Cache Miss
        |--------------------------------------------------------------------------
        */

        else {
            url = await Url.findOne({
                shortCode,
            });

            if (!url) {
                return res.status(404).json({
                    success: false,
                    message: "Short URL not found",
                });
            }

            if (!url.isActive) {
                return res.status(410).json({
                    success: false,
                    message:
                        "This short URL is no longer available",
                });
            }

            originalUrl = url.originalUrl;


            /*
            |--------------------------------------------------------------------------
            | Store URL in Redis
            |--------------------------------------------------------------------------
            */

            if (isRedisAvailable()) {
                try {
                    await redisClient.set(
                        cacheKey,
                        originalUrl,
                        {
                            EX: 60 * 60,
                        }
                    );
                } catch (error) {
                    console.error(
                        "Redis SET error:",
                        error.message
                    );
                }
            }
        }


        /*
        |--------------------------------------------------------------------------
        | Analytics Information
        |--------------------------------------------------------------------------
        */

        const ipAddress =
            req.headers["x-forwarded-for"]
                ?.split(",")[0]
                ?.trim() || req.ip;

        const userAgent =
            req.get("user-agent") || null;

        const referrer =
            req.get("referer") || null;


        /*
        |--------------------------------------------------------------------------
        | Update Click Count + Store Analytics
        |--------------------------------------------------------------------------
        */

        await Promise.all([
            Url.updateOne(
                {
                    _id: url._id,
                },
                {
                    $inc: {
                        clickCount: 1,
                    },
                }
            ),

            Analytics.create({
                urlId: url._id,
                userId: url.userId,
                ipAddress,
                userAgent,
                referrer,
            }),
        ]);


        /*
        |--------------------------------------------------------------------------
        | Redirect
        |--------------------------------------------------------------------------
        */

        return res.redirect(originalUrl);
    } catch (error) {
        console.error("REDIRECT URL ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


/*
|--------------------------------------------------------------------------
| Get User URLs
|--------------------------------------------------------------------------
*/

export const getUserUrls = async (req, res) => {
    try {
        const userId = req.user._id;

        const page = Math.max(
            Number(req.query.page) || 1,
            1
        );

        const limit = Math.min(
            Math.max(
                Number(req.query.limit) || 10,
                1
            ),
            50
        );

        const search =
            req.query.search?.trim() || "";

        const skip = (page - 1) * limit;


        /*
        |--------------------------------------------------------------------------
        | Build Filter
        |--------------------------------------------------------------------------
        */

        const filter = {
            userId,
        };

        if (search) {
            filter.$or = [
                {
                    originalUrl: {
                        $regex: search,
                        $options: "i",
                    },
                },
                {
                    shortCode: {
                        $regex: search,
                        $options: "i",
                    },
                },
            ];
        }


        /*
        |--------------------------------------------------------------------------
        | Fetch URLs + Count
        |--------------------------------------------------------------------------
        */

        const [urls, totalUrls] =
            await Promise.all([
                Url.find(filter)
                    .sort({
                        createdAt: -1,
                    })
                    .skip(skip)
                    .limit(limit),

                Url.countDocuments(filter),
            ]);

        const totalPages =
            Math.ceil(totalUrls / limit);


        return res.status(200).json({
            success: true,

            urls,

            pagination: {
                page,
                limit,
                totalUrls,
                totalPages,

                hasNextPage:
                    page < totalPages,

                hasPrevPage:
                    page > 1,
            },
        });
    } catch (error) {
        console.error(
            "GET USER URLS ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch URLs",
        });
    }
};


/*
|--------------------------------------------------------------------------
| Delete URL
|--------------------------------------------------------------------------
*/

export const deleteUrl = async (req, res) => {
    try {
        const { id } = req.params;


        /*
        |--------------------------------------------------------------------------
        | Validate MongoDB ID
        |--------------------------------------------------------------------------
        */

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid URL id",
            });
        }


        /*
        |--------------------------------------------------------------------------
        | Delete URL
        |--------------------------------------------------------------------------
        */

        const deletedUrl =
            await Url.findOneAndDelete({
                _id: id,
                userId: req.user._id,
            });

        if (!deletedUrl) {
            return res.status(404).json({
                success: false,
                message: "URL not found",
            });
        }


        /*
        |--------------------------------------------------------------------------
        | Remove Redis Cache
        |--------------------------------------------------------------------------
        */

        const cacheKey =
            `url:cache:${deletedUrl.shortCode}`;

        if (isRedisAvailable()) {
            try {
                await redisClient.del(cacheKey);
            } catch (error) {
                console.error(
                    "Redis DEL error:",
                    error.message
                );
            }
        }


        return res.status(200).json({
            success: true,
            message: "URL deleted successfully",
        });
    } catch (error) {
        console.error(
            "DELETE URL ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to delete URL",
        });
    }
};


/*
|--------------------------------------------------------------------------
| Update URL
|--------------------------------------------------------------------------
*/

export const updateUrl = async (req, res) => {
    try {
        const { id } = req.params;
        const { originalUrl } = req.body;


        /*
        |--------------------------------------------------------------------------
        | Validate MongoDB ID
        |--------------------------------------------------------------------------
        */

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid URL id",
            });
        }


        /*
        |--------------------------------------------------------------------------
        | Validate URL
        |--------------------------------------------------------------------------
        */

        if (!originalUrl) {
            return res.status(400).json({
                success: false,
                message: "URL is required",
            });
        }


        /*
        |--------------------------------------------------------------------------
        | Normalize URL
        |--------------------------------------------------------------------------
        */

        let normalizedUrl;

        try {
            normalizedUrl =
                normalizeUrl(originalUrl);
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }


        /*
        |--------------------------------------------------------------------------
        | Update URL
        |--------------------------------------------------------------------------
        */

        const updatedUrl =
            await Url.findOneAndUpdate(
                {
                    _id: id,
                    userId: req.user._id,
                },
                {
                    originalUrl:
                        normalizedUrl,
                },
                {
                    returnDocument: "after",
                    runValidators: true,
                }
            );


        if (!updatedUrl) {
            return res.status(404).json({
                success: false,
                message: "URL not found",
            });
        }


        /*
        |--------------------------------------------------------------------------
        | Invalidate Redis Cache
        |--------------------------------------------------------------------------
        |
        | We DELETE the old cache instead of updating it.
        |
        | On the next redirect, MongoDB will provide the
        | latest originalUrl and Redis will cache it again.
        |
        */

        const cacheKey =
            `url:cache:${updatedUrl.shortCode}`;

        if (isRedisAvailable()) {
            try {
                await redisClient.del(cacheKey);
            } catch (error) {
                console.error(
                    "Redis DEL error:",
                    error.message
                );
            }
        }


        return res.status(200).json({
            success: true,
            message: "URL updated successfully",
            url: updatedUrl,
        });
    } catch (error) {
        console.error(
            "UPDATE URL ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to update URL",
        });
    }
};