import { createClient } from "redis";

const redisClient = createClient({
    url: process.env.REDIS_URL,
});

redisClient.on("error", (error) => {
    console.error("Redis error:", error.message);
});

redisClient.on("connect", () => {
    console.log("Redis connecting...");
});

redisClient.on("ready", () => {
    console.log("Redis connected");
});

export const connectRedis = async () => {
    try {
        if (!redisClient.isOpen) {
            await redisClient.connect();
        }

        return true;
    } catch (error) {
        console.error(
            "Redis connection failed. Continuing without Redis:",
            error.message
        );

        return false;
    }
};

export const isRedisAvailable = () => {
    return redisClient.isOpen && redisClient.isReady;
};

export default redisClient;