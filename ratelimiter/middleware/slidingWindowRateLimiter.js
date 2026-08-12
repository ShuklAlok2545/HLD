const users = new Map();
const limit = 10; // Maximum number of requests allowed
const windowSize = 60 * 1000; // Time window in milliseconds (1 minute)

export const slidingWindowRateLimiter = (req, res, next) => {
    const userIp = req.ip;
    const now = Date.now();
    let data = users.get(userIp);

    if(!data){
        data = {
            previous:0,
            current:0,
            windowStart: now
        }
        users.set(userIp,data);
    }

    const elapsedTime = now - data.windowStart;

    if(elapsedTime >= windowSize){
        data.previous = data.current;
        data.current = 0;
        data.windowStart = now;
    } 

    const elasped = now - data.windowStart;
    const weight = (windowSize - elasped) / windowSize;
    const totalRequests = data.current + (data.previous * weight);

    if(totalRequests >= limit){
        return res.status(429).json({message: 'Too many requests, please try again later.'});
    }
    
    data.current++;
    next();
}