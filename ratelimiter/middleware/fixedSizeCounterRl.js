const requests = new Map();
const LIMIT = 10;
const WINDOW = 60 * 1000;

export const fixedWindowLimiter = (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();

    let data = requests.get(ip);

    if (!data || now - data.start >= WINDOW) {
        data = {
            count: 0,
            start: now
        };
    }

    if (data.count >= LIMIT) {
        return res.status(429).json({
            message: "Too many requests"
        });
    }

    data.count++;

    requests.set(ip, data);

    next();
}
