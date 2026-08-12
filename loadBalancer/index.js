import express from 'express';
import {createProxyMiddleware }from 'http-proxy-middleware';
import cors from 'cors';
import {servers} from './server.js';

const app = express();
const PORT = 4000;

app.use(cors());

let currentServer = 0;

//1. round robin load balancing
// app.use("/rb", (req, res, next) => {
//     const target = servers[currentServer];
//     currentServer = (currentServer + 1) % servers.length;
//     console.log(`Forwarding request to ${target}`);
// // created a proxy middleware to forward the request to the target server
//     createProxyMiddleware({
//         target: target,
//         changeOrigin: true
//     })(req, res, next);
// });


//2.  // weighted round robin load balancing
// const wrrbServers = [];

// const weights = [4, 2, 3];

// for (let i = 0; i < weights.length; i++) {
//     for (let j = 0; j < weights[i]; j++) {
//         wrrbServers.push(servers[i]);
//     }
// }

// app.use("/wrb",(req,res,next)=>{
//     const totalWeight = weights.reduce((acc, w) => w + acc, 0);
//     const target = wrrbServers[currentServer];
//     currentServer = (currentServer + 1) % totalWeight;
//     console.log(`Forwarding request to ${target}`);
//     createProxyMiddleware({
//         target: target,
//         changeOrigin: true
//     })(req, res, next);
// })



//3. least connection load balancing
const connectionCounts = new Array(servers.length).fill(0);
// For testing purpose, we can set the initial connection count of the first server to a higher value
connectionCounts[0] = 3;

app.use("/lc",(req,res,next)=>{
    const targetIndex = connectionCounts.indexOf(Math.min(...connectionCounts));

    const target = servers[targetIndex];
    connectionCounts[targetIndex]++;

    console.log(`Forwarding request to ${target}`);
    createProxyMiddleware({
        target: target,
        changeOrigin: true,
        onProxyRes: (proxyRes, req, res) => {
            connectionCounts[targetIndex]--;
        }
    })(req, res, next);
})



app.listen(PORT, () => {
    console.log(`Load Balancer running on port ${PORT}`);
});