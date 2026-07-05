const WebSocket = require("ws");

let wss;
let clients = [];

function setupWebSocket(server){
  wss = new WebSocket.Server({ server });
  wss.on("connection", (ws) => {
    clients.push(ws);
    ws.on("close", () => { clients = clients.filter(c => c !== ws); });
  });
}

function broadcastUpdate(data){
  clients.forEach(ws => ws.send(JSON.stringify(data)));
}

module.exports = { setupWebSocket, broadcastUpdate };