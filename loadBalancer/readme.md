A reverse proxy is a server-side intermediary that receives client requests and forwards them to backend servers, providing features such as routing, security, caching, and SSL termination. A load balancer specifically distributes traffic across multiple backend servers to improve availability, scalability, and performance. A load balancer is commonly implemented as a reverse proxy, so the two concepts can overlap.


Express Application
       │
       ├── Reverse Proxy
       │      └── Forward request to backend like this -> createProxyMiddleware({
                                                            target: selectedServer.url,
                                                            changeOrigin: true
                                                        })
       │
       └── Load Balancer
              └── Decide WHICH backend like this ->    let selectedServer = servers[0];
                                                        for (const server of servers) {
                                                            if (server.connections < selectedServer.connections) {
                                                                selectedServer = server;
                                                            }
                                                        }