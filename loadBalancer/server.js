import express from "express";
import cors from "cors";

const PORTS = [[50001 || process.env.PORT1], [50002 || process.env.PORT2], [50003 || process.env.PORT3]];

const app = express();

app.use(express.json());
app.use(cors());

const bseUrl = "http://localhost:";
export const servers = [];

try{
  app.get('/', (req, res) => {
      res.json({ message: `Hello from Servers` });
      res.end();
    });

  //proxy servers
  for(let i = 0; i < PORTS.length; i++){
    function startServer(){
      app.listen((PORTS[i][0] || PORTS[i][1]), () => {
        console.log(`Server ${i + 1} is running on port ${PORTS[i][0] || PORTS[i][1]}`);
      });
    }   
      startServer();
      servers.push(`${bseUrl}${PORTS[i][0] || PORTS[i][1]}`);
  }
 }
catch (error) {
  console.error("Error starting the server:", error);
}



