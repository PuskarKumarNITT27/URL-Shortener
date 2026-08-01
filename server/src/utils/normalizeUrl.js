export const normalizeUrl = (inputUrl) => {
    if (!inputUrl || typeof inputUrl !== "string") {
        throw new Error("URL is required");
    }

    let normalizedUrl = inputUrl.trim();

    if (!normalizedUrl) {
        throw new Error("URL is required");
    }

    const hasProtocol = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(
        normalizedUrl
    );

    if (!hasProtocol) {
        normalizedUrl = `https://${normalizedUrl}`;
    }

    try {
        const parsedUrl = new URL(normalizedUrl);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            throw new Error("Invalid URL protocol");
        }

        return parsedUrl.toString();
    } catch (error) {
        if (error.message === "Invalid URL protocol") {
            throw error;
        }

        throw new Error("Invalid URL");
    }
};