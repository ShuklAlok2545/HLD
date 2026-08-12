import express from  'express'
import limiter from './middleware/ratelimiter.js'
import {slidingWindowRateLimiter }from './middleware/slidingWindowRateLimiter.js'
import {slidingWindowLog} from './middleware/slidingWindowLogRl.js'
import {tokenBucket} from './middleware/bucketRl.js'
import {fixedWindowLimiter} from './middleware/fixedSizeCounterRl.js'

const app = express()
const PORT = 3000 || process.env.PORT

app.use(express.json())

//with express-rate-limit
// app.get('/',limiter,(req,res)=>{
//     res.send('Hello i am listening on port 3000')
// })


//with fixed window counter
// app.get('/',fixedWindowLimiter,(req,res)=>{
//     res.send('Hello i am listening on port 3000')
// })


//with sliding window counter
// app.get('/',slidingWindowRateLimiter,(req,res)=>{
//     res.send('Hello i am listening on port 3000')
// })


//with sliding window log
// app.get('/',slidingWindowLog,(req,res)=>{
//     res.send('Hello i am listening on port 3000')
// })


//with token bucket
// app.get('/',tokenBucket,(req,res)=>{
//     res.send('Hello i am listening on port 3000')
// })



app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})