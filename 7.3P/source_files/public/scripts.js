const socket = io();

const form = document.getElementById('order-form');
const nameInput = document.getElementById('name');
const itemInput = document.getElementById('item');
const list = document.getElementById('orders');

socket.on('connect', () => {
  console.log('Connected to server:', socket.id);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const order = { name: nameInput.value, item: itemInput.value };
  socket.emit('order:create', order);
  console.log('Sent order:create', order);
  form.reset();
});

socket.on('orders', (orders) => {
  console.log('Received orders:', orders);
  list.innerHTML = '';
  orders.forEach((order) => {
    const li = document.createElement('li');
    li.textContent = `#${order.id} ${order.name} - ${order.item}: ${order.status} `;

    const button = document.createElement('button');
    button.textContent = 'Next';
    button.disabled = order.status === 'Ready';
    button.addEventListener('click', () => {
      socket.emit('order:advance', order.id);
      console.log('Sent order:advance', order.id);
    });

    li.appendChild(button);
    list.appendChild(li);
  });
});
