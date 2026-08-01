const BASE64_CHARS =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";

export const encodeBase64 = (number) => {
    if (number === 0) {
        return BASE64_CHARS[0];
    }

    let shortCode = "";

    while (number > 0) {
        const remainder = number % 64;

        shortCode = BASE64_CHARS[remainder] + shortCode;

        number = Math.floor(number / 64);
    }

    return shortCode;
};