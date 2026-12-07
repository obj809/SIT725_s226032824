const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

const port = 3000;
const statuses = ['Received', 'Preparing', 'Ready'];
const orders = [];

app.use(express.static('public'));

const sendOrders = () => {
  io.emit('orders', orders);
  console.log(`Sent order list to ${io.engine.clientsCount} clients`);
};

io.on('connection', (socket) => {
  console.log(`a user connected: ${socket.id}`);
  socket.emit('orders', orders);

  socket.on('order:create', (order) => {
    if (!order.name || !order.item) return;
    const newOrder = { id: orders.length + 1, name: order.name, item: order.item, status: statuses[0] };
    orders.push(newOrder);
    console.log(`Order created by ${socket.id}: #${newOrder.id} ${newOrder.name} - ${newOrder.item}`);
    sendOrders();
  });

  socket.on('order:advance', (id) => {
    const order = orders.find((o) => o.id === id);
    if (!order || order.status === 'Ready') return;
    order.status = statuses[statuses.indexOf(order.status) + 1];
    console.log(`Order #${order.id} moved to ${order.status} by ${socket.id}`);
    sendOrders();
  });

  socket.on('disconnect', () => {
    console.log(`user disconnected: ${socket.id}`);
  });
});

http.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
