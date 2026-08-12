const requests = new Map();

const LIMIT = 10;
const WINDOW = 60 * 1000;

export const slidingWindowLog = (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();

    let timestamps = requests.get(ip) || [];

    timestamps = timestamps.filter(
        time => now - time < WINDOW
    );

    if (timestamps.length >= LIMIT) {
        return res.status(429).json({
            message: "Too many requests"
        });
    }

    timestamps.push(now);
    //console.log(`IP: ${ip}, Timestamps: ${timestamps}`);

    requests.set(ip, timestamps);

    next();
}
export default slidingWindowLog;