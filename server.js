const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/api', (req, res) => {
    res.json({ message: "Coffee Shop API Running" });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});