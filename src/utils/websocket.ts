import WebSocket, { WebSocketServer } from 'ws';

interface Client {
  userId: number;
  ws: WebSocket;
}

const clients: Client[] = [];

export const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws: WebSocket, req) => {
  // Assume userId is sent as a query param when connecting
  const userId = Number(new URL(req.url!, `http://${req.headers.host}`).searchParams.get('userId'));
  if (!isNaN(userId)) {
    clients.push({ userId, ws });
    console.log(`User ${userId} connected to WebSocket`);
  }

  ws.on('close', () => {
    const index = clients.findIndex(c => c.ws === ws);
    if (index !== -1) clients.splice(index, 1);
  });
});

// Function to send notification
export const sendNotification = (userId: number, data: { title: string; message: string }) => {
  const client = clients.find(c => c.userId === userId);
  if (client) {
    client.ws.send(JSON.stringify(data));
  }
};
