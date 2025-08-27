const request = require('supertest');
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello, Web Services!');
});

app.get('/1', (req, res) => {
    res.send('Hello, Web Services!');
});
// 404 handler (สำหรับเส้นทางที่ไม่ถูกต้อง)
app.use((req, res) => {
    res.status(404).send('404 Not Found');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});