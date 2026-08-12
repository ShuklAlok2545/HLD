# Rate Limiting Algorithms in Node.js

A Node.js and Express.js project demonstrating different **rate-limiting algorithms** used to control incoming API traffic and protect backend services from excessive requests.

The project implements multiple rate-limiting strategies as reusable Express middleware, allowing each algorithm to be enabled and tested independently.

## 🚀 Features

This project demonstrates the following rate-limiting approaches:

* **Express Rate Limit**
* **Fixed Window Counter**
* **Sliding Window Counter**
* **Sliding Window Log**
* **Token Bucket**

Each algorithm is implemented as separate middleware so that it can easily be plugged into an Express route.

## 📁 Project Structure

```text
.
├── middleware/
│   ├── ratelimiter.js
│   ├── fixedSizeCounterRl.js
│   ├── slidingWindowRateLimiter.js
│   ├── slidingWindowLogRl.js
│   └── bucketRl.js
│
├── index.js
├── package.json
└── README.md
```

## 🛠️ Tech Stack

* Node.js
* Express.js
* JavaScript (ES Modules)
* Express Middleware

## ⚙️ Installation

Clone the repository and install the dependencies:

```bash
git clone <your-repository-url>
cd <project-directory>
npm install
```

Start the server:

```bash
node index.js
```

The server runs on:

```text
http://localhost:3000
```

## 🔐 Rate-Limiting Algorithms

### 1. Express Rate Limit

Uses the `express-rate-limit` package to provide ready-to-use rate limiting.

```js
import limiter from './middleware/ratelimiter.js';

app.get('/', limiter, (req, res) => {
    res.send('Hello i am listening on port 3000');
});
```

This is useful when you need a simple production-ready rate limiter without implementing the algorithm manually.

---

### 2. Fixed Window Counter

The fixed-window algorithm divides time into fixed intervals.

For example:

```text
1 minute window
    │
    ├── Request 1
    ├── Request 2
    ├── Request 3
    └── Request N
```

Once the window expires, the counter resets.

```js
import { fixedWindowLimiter } from './middleware/fixedSizeCounterRl.js';

app.get('/', fixedWindowLimiter, (req, res) => {
    res.send('Hello i am listening on port 3000');
});
```

**Advantages:**

* Simple to implement
* Low memory usage
* Fast

**Limitation:**

Requests can burst around the boundary of two windows.

---

### 3. Sliding Window Counter

The sliding-window counter provides smoother traffic control than a fixed window by considering the current and previous windows.

```js
import { slidingWindowRateLimiter }
    from './middleware/slidingWindowRateLimiter.js';

app.get('/', slidingWindowRateLimiter, (req, res) => {
    res.send('Hello i am listening on port 3000');
});
```

**Advantages:**

* Smoother rate limiting
* More accurate than fixed windows
* Lower memory usage than a full sliding-window log

---

### 4. Sliding Window Log

The sliding-window log stores timestamps of requests and removes timestamps that fall outside the current time window.

```js
import { slidingWindowLog }
    from './middleware/slidingWindowLogRl.js';

app.get('/', slidingWindowLog, (req, res) => {
    res.send('Hello i am listening on port 3000');
});
```

**Advantages:**

* Very accurate
* Prevents boundary bursts better than fixed windows

**Limitation:**

* Requires more memory because request timestamps must be stored.

---

### 5. Token Bucket

The token-bucket algorithm maintains a bucket containing tokens.

Each request consumes a token:

```text
             Tokens
          ┌───────────┐
          │ ● ● ● ● ● │
          └─────┬─────┘
                │
             Request
                │
                ▼
           Token consumed
```

Tokens are continuously added at a configured rate until the bucket reaches its maximum capacity.

```js
import { tokenBucket } from './middleware/bucketRl.js';

app.get('/', tokenBucket, (req, res) => {
    res.send('Hello i am listening on port 3000');
});
```

**Advantages:**

* Allows controlled bursts
* Smooth traffic
* Commonly used for API throttling

---

## 🔄 Testing Different Algorithms

Only enable one limiter at a time in `index.js`.

### Fixed Window

```js
app.get('/', fixedWindowLimiter, (req, res) => {
    res.send('Hello i am listening on port 3000');
});
```

### Sliding Window Counter

```js
app.get('/', slidingWindowRateLimiter, (req, res) => {
    res.send('Hello i am listening on port 3000');
});
```

### Sliding Window Log

```js
app.get('/', slidingWindowLog, (req, res) => {
    res.send('Hello i am listening on port 3000');
});
```

### Token Bucket

```js
app.get('/', tokenBucket, (req, res) => {
    res.send('Hello i am listening on port 3000');
});
```

## 📊 Algorithm Comparison

| Algorithm              | Memory           | Burst Handling           | Accuracy                 | Complexity |
| ---------------------- | ---------------- | ------------------------ | ------------------------ | ---------- |
| Fixed Window           | Low              | Poor                     | Medium                   | Low        |
| Sliding Window Counter | Low              | Good                     | Good                     | Medium     |
| Sliding Window Log     | High             | Excellent                | High                     | Medium     |
| Token Bucket           | Low              | Excellent                | High                     | Medium     |
| Express Rate Limit     | Depends on store | Depends on configuration | Depends on configuration | Low        |

## 🧠 Key Concepts

This project demonstrates several important backend and system-design concepts:

* API rate limiting
* Traffic control
* Express middleware
* Request throttling
* Burst traffic handling
* Sliding windows
* Token buckets
* Backend protection
* API abuse prevention

## 🎯 Why Rate Limiting?

Rate limiting protects APIs from:

* Excessive traffic
* Brute-force requests
* Denial-of-Service-style request floods
* API abuse
* Accidental traffic spikes
* Resource exhaustion

For example, an API might allow:

```text
100 requests / minute / client
```

Once the client exceeds the limit:

```text
HTTP 429 Too Many Requests
```

## 🚀 Future Improvements

Possible improvements include:

* Redis-based distributed rate limiting
* IP-based rate limiting
* User/API-key-based limits
* Different limits for different API endpoints
* Configurable request limits
* HTTP `Retry-After` headers
* Rate-limit response headers
* Distributed rate limiting across multiple Node.js instances
* Monitoring and analytics

## 📚 Learning Goal

The main goal of this project is to understand **how different rate-limiting algorithms work internally** and how they can be implemented as reusable middleware in an Express.js application.

This project is also useful for understanding **HLD/system-design concepts**, particularly API gateways, traffic management, distributed systems, and backend scalability.
