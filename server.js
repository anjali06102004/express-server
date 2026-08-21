const express = require('express')
const app = express()
const PORT = 3000;

//route 
app.get('/', (req, res) => {
    res.send("hello this is my express server");
});

//start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

