import redisClient, {
    isRedisAvailable,
} from "../config/redis.js";

import { encodeBase64 } from "../utils/generateShortCode.js";

let fallbackCounter = Date.now();

export const getNextUrlId = async () => {
    if (isRedisAvailable()) {
        try {
            return await redisClient.incr("url:counter");
        } catch (error) {
            console.error(
                "Redis counter failed, using fallback:",
                error.message
            );
        }
    }

    fallbackCounter += 1;

    return fallbackCounter;
};

export const generateShortCode = async () => {
    const id = await getNextUrlId();

    return encodeBase64(id);
};