import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
    windowMs: 60 * 1000, // 60 seconds
    max: 10, // Limit each IP to 10 requests per `window` (here, per 10 seconds)
    message: 'Too many requests from this IP, please try again after 10 seconds',
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
})

export default limiter;