const express = require('express');
const app = express();
const PORT = 3000;

// Phục vụ folder public
app.use(express.static('public'));

// Khi truy cập '/', gửi file test.html
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/test.html');
});

// Listen tất cả IP để ngrok và iPhone có thể truy cập
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${PORT}`);
});