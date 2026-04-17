const express = require('express');
const app = express();
const port = 3000;

// route utama
app.get('/', (req, res) => {
  res.send('Server CRUD Mahasiswa jalan 🚀');
});

// jalankan server
app.listen(port, () => {
  console.log(`Server running di http://localhost:${port}`);
});