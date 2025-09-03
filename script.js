const socket = io();

socket.on('roomFull', () => {
  alert('اتاق پر است! فقط دو نفر مجاز هستند.');
});

socket.on('chatMessage', (msg) => {
  const chat = document.getElementById('chat');
  chat.innerHTML += `<div><strong>دیگری:</strong> ${msg}</div>`;
});

function sendMessage() {
  const input = document.getElementById('message');
  const msg = input.value;
  if (msg.trim()) {
    socket.emit('chatMessage', msg);
    const chat = document.getElementById('chat');
    chat.innerHTML += `<div><strong>شما:</strong> ${msg}</div>`;
    input.value = '';
  }
}