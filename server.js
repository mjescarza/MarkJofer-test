const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve the index.html file when someone visits the main URL
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running smoothly at http://localhost:${PORT}`);
});