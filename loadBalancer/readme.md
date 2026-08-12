# Node.js Load Balancer

A simple **Load Balancer and Reverse Proxy** built using **Node.js,
Express.js, and `http-proxy-middleware`**.

This project demonstrates how a load balancer can distribute incoming
client requests across multiple backend servers using different
load-balancing algorithms.

## 🚀 Features

-   Reverse proxy using `http-proxy-middleware`
-   Multiple backend Node.js servers
-   Round Robin load balancing
-   Weighted Round Robin load balancing
-   Least Connections load balancing
-   CORS support
-   JSON request handling
-   Easy local testing with multiple ports

## 🏗️ Architecture

``` text
                         Client
                           |
                           | HTTP Request
                           v
                  +-------------------+
                  |   Load Balancer   |
                  |    Express :4000  |
                  +---------+---------+
                            |
              +-------------+-------------+
              |             |             |
              v             v             v
        +-----------+ +-----------+ +-----------+
        |  Server 1 | |  Server 2 | |  Server 3 |
        |   :50001  | |   :50002  | |   :50003  |
        +-----------+ +-----------+ +-----------+
```

The client only communicates with the load balancer on port `4000`. The
load balancer decides which backend server should process the request
and forwards the request using a reverse proxy.

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   Node.js
-   Express.js
-   JavaScript ES Modules
-   `http-proxy-middleware`
-   CORS

------------------------------------------------------------------------

## 📁 Project Structure

``` text
loadBalancer/
│
├── node_modules/
├── index.js
├── server.js
├── package.json
├── package-lock.json
├── readme.md
└── .gitignore
```

### `.gitignore`

The `node_modules` directory should not be committed to Git.

``` gitignore
node_modules/
```

Install dependencies after cloning the project using:

``` bash
npm install
```

------------------------------------------------------------------------

# ⚙️ Installation

## 1. Clone the repository

``` bash
git clone <your-repository-url>
```

## 2. Enter the project directory

``` bash
cd loadBalancer
```

## 3. Install dependencies

``` bash
npm install
```

------------------------------------------------------------------------

# ▶️ Running the Project

The project uses three backend servers:

``` text
Server 1 → http://localhost:50001
Server 2 → http://localhost:50002
Server 3 → http://localhost:50003
```

The load balancer runs on:

``` text
http://localhost:4000
```

Start the backend servers:

``` bash
node server.js
```

Then, in another terminal, start the load balancer:

``` bash
node index.js
```

You should see output similar to:

``` text
Server 1 is running on port 50001
Server 2 is running on port 50002
Server 3 is running on port 50003

Load Balancer running on port 4000
```

------------------------------------------------------------------------

# 🔀 Reverse Proxy

The load balancer uses `http-proxy-middleware` to forward requests to
the selected backend server.

``` js
createProxyMiddleware({
    target: target,
    changeOrigin: true
})
```

For example:

``` text
Client
   |
   | GET /lc
   v
Load Balancer :4000
   |
   | Forward request
   v
Server :50002
```

The client does not need to know which backend server handled the
request.

------------------------------------------------------------------------

# ⚖️ Load Balancing Algorithms

This project demonstrates three load-balancing algorithms.

## 1. Round Robin

Round Robin distributes requests sequentially among the available
servers.

``` text
Request 1 → Server 1
Request 2 → Server 2
Request 3 → Server 3
Request 4 → Server 1
Request 5 → Server 2
Request 6 → Server 3
```

The implementation maintains a server index:

``` js
let currentServer = 0;
```

The next server is selected using:

``` js
const target = servers[currentServer];

currentServer =
    (currentServer + 1) % servers.length;
```

### Endpoint

``` text
GET /rb
```

### Test

``` bash
curl http://localhost:4000/rb
```

Run the request multiple times to observe the server rotation.

------------------------------------------------------------------------

# 2. Weighted Round Robin

Weighted Round Robin assigns different weights to backend servers.

``` js
const weights = [4, 2, 3];
```

This means:

``` text
Server 1 → Weight 4
Server 2 → Weight 2
Server 3 → Weight 3
```

The load distribution over 9 requests is approximately:

``` text
Server 1 → 4 requests
Server 2 → 2 requests
Server 3 → 3 requests
```

The weighted server list is generated using:

``` js
const wrrbServers = [];

for (let i = 0; i < weights.length; i++) {
    for (let j = 0; j < weights[i]; j++) {
        wrrbServers.push(servers[i]);
    }
}
```

The resulting list is conceptually:

``` text
[
    Server 1,
    Server 1,
    Server 1,
    Server 1,
    Server 2,
    Server 2,
    Server 3,
    Server 3,
    Server 3
]
```

### Endpoint

``` text
GET /wrb
```

### Test

``` bash
curl http://localhost:4000/wrb
```

Weighted Round Robin is useful when backend servers have different
capacities.

For example:

``` text
Server 1 → 8 CPU
Server 2 → 4 CPU
Server 3 → 2 CPU
```

The stronger server can receive a higher weight.

------------------------------------------------------------------------

# 3. Least Connections

Least Connections selects the backend server with the smallest number of
currently tracked active requests/connections.

For example:

``` text
Server 1 → 5
Server 2 → 2
Server 3 → 7
```

The next request is sent to:

``` text
Server 2
```

because it has the lowest count.

The project maintains connection counts using:

``` js
const connectionCounts =
    new Array(servers.length).fill(0);
```

The server with the minimum count is selected:

``` js
const targetIndex =
    connectionCounts.indexOf(
        Math.min(...connectionCounts)
    );
```

The count is increased when a request is forwarded:

``` js
connectionCounts[targetIndex]++;
```

After the proxied response completes, the count is decreased:

``` js
connectionCounts[targetIndex]--;
```

### Endpoint

``` text
GET /lc
```

### Test

``` bash
curl http://localhost:4000/lc
```

------------------------------------------------------------------------

# 🔄 Least Connections Flow

``` text
                 Client Request
                       |
                       v
                +--------------+
                | Load Balancer|
                +------+-------+
                       |
                       v
              Check connection counts
                       |
                       v
                Find minimum
                       |
              +--------+--------+
              |        |        |
              v        v        v
             S1       S2       S3
             5        2        7
                      |
                      v
                  Select S2
                      |
                      v
                 Proxy Request
                      |
                      v
                    S2
                      |
                      v
                 Response
                      |
                      v
             Decrease count
```

------------------------------------------------------------------------

# 🧪 Testing the Backend Servers

Each backend server responds to:

``` text
GET /
```

You can test them directly:

``` bash
curl http://localhost:50001/
```

``` bash
curl http://localhost:50002/
```

``` bash
curl http://localhost:50003/
```

Each server returns:

``` json
{
    "message": "Hello from Servers"
}
```

------------------------------------------------------------------------

# 🧪 Testing the Load Balancer

The load balancer runs on port `4000`.

### Round Robin

``` bash
curl http://localhost:4000/rb
```

### Weighted Round Robin

``` bash
curl http://localhost:4000/wrb
```

### Least Connections

``` bash
curl http://localhost:4000/lc
```

Check the terminal running the load balancer to see which backend
receives each request.

------------------------------------------------------------------------

# 📊 Algorithm Comparison

  -----------------------------------------------------------------------
  Algorithm               Selection Strategy      Best Use Case
  ----------------------- ----------------------- -----------------------
  Round Robin             Sequential server       Servers with similar
                          selection               capacity

  Weighted Round Robin    Selection based on      Servers with different
                          assigned weights        capacities

  Least Connections       Select server with      Requests with different
                          minimum active          processing times
                          connections             
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 🔍 Round Robin vs Weighted Round Robin vs Least Connections

### Round Robin

``` text
S1 → S2 → S3 → S1 → S2 → S3
```

It does not consider server capacity or current workload.

### Weighted Round Robin

``` text
S1 → S1 → S1 → S1
S2 → S2
S3 → S3 → S3
```

It considers the configured capacity/weight of each server.

### Least Connections

``` text
S1 = 5 connections
S2 = 2 connections
S3 = 7 connections

New request → S2
```

It considers the current workload tracked by the load balancer.

------------------------------------------------------------------------

# 🧠 Why Use a Load Balancer?

A single backend server can become a bottleneck when traffic increases.

Without a load balancer:

``` text
             All Traffic
                 |
                 v
            +---------+
            | Server  |
            +---------+
```

With a load balancer:

``` text
                  Traffic
                     |
                     v
              +-------------+
              |Load Balancer|
              +------+------+
                     |
          +----------+----------+
          |          |          |
          v          v          v
        Server 1   Server 2   Server 3
```

Benefits include:

-   Scalability
-   Better traffic distribution
-   Higher availability
-   Better resource utilization
-   Easier horizontal scaling
-   Reduced pressure on individual servers

------------------------------------------------------------------------

# 🔐 Load Balancer vs Reverse Proxy

A **reverse proxy** receives requests from clients and forwards them to
backend servers.

A **load balancer** decides how traffic should be distributed among
multiple backend servers.

In this project, the same Express application performs both jobs:

``` text
Express Load Balancer
        |
        +-- Reverse Proxy
        |      └── Forward request
        |
        +-- Load Balancer
               └── Select backend server
```

Therefore:

``` text
Load Balancer = Traffic Distribution
Reverse Proxy = Request Forwarding
```

A load balancer commonly acts as a reverse proxy.

------------------------------------------------------------------------

# ⚠️ Important Note About Least Connections

This project is an educational implementation of Least Connections.

The connection counts are maintained inside the Node.js load-balancer
process:

``` js
const connectionCounts =
    new Array(servers.length).fill(0);
```

In a production-grade load balancer, connection/request state and
backend health are handled using more sophisticated networking and
monitoring mechanisms.

Also, this implementation tracks proxied request activity rather than
attempting to reproduce all of the TCP-level behavior of a production
infrastructure load balancer.

------------------------------------------------------------------------

# 🔮 Future Improvements

The project can be extended with:

-   Health checks
-   Automatic removal of unhealthy servers
-   Server recovery
-   Weighted Least Connections
-   IP Hash
-   Consistent Hashing
-   Random load balancing
-   Least Response Time
-   Retry mechanism
-   Circuit breaker
-   Sticky sessions
-   Distributed state management
-   Redis-based connection tracking
-   Docker support
-   Environment-based configuration
-   Monitoring and metrics
-   Request logging

------------------------------------------------------------------------

# 📚 HLD Concepts Covered

This project helps understand several important High-Level Design
concepts:

-   Load Balancing
-   Reverse Proxy
-   Horizontal Scaling
-   Traffic Distribution
-   Round Robin
-   Weighted Round Robin
-   Least Connections
-   Backend Servers
-   Request Routing
-   Proxy Middleware
-   Scalability
-   Availability
-   Fault Tolerance

------------------------------------------------------------------------

# 🎯 Learning Objective

The goal of this project is to understand the internal working of a
basic load balancer and how different routing algorithms affect traffic
distribution.

The project demonstrates how:

``` text
Client
   ↓
Load Balancer
   ↓
Load-Balancing Algorithm
   ↓
Selected Backend
   ↓
Reverse Proxy
   ↓
Response
```

can be implemented using **Node.js and Express.js**.

------------------------------------------------------------------------

## 👨‍💻 Author

**Alok Kumar**

Built as part of learning **High-Level Design, Backend Engineering,
Reverse Proxies, and Load Balancing**.
