const users = new Map();
const CAPACITY = 10;
const REFILL_RATE = 2; // tokens per second

export const tokenBucket = (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();

    let bucket = users.get(ip);

    if (!bucket) {
        bucket = {
            tokens: CAPACITY,
            lastRefill: now
        };

        users.set(ip, bucket);
    }

    const elapsed = (now - bucket.lastRefill) / 1000;

    const tokensToAdd = elapsed * REFILL_RATE;

    bucket.tokens = Math.min(
        CAPACITY,
        bucket.tokens + tokensToAdd
    );

    bucket.lastRefill = now;

    if (bucket.tokens < 1) {
        return res.status(429).json({
            message: "Rate limit exceeded"
        });
    }
    bucket.tokens--;
    next();
}