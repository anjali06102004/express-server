const express = require('express') //import express
const app = express()  // create an express app/server
const PORT = 3000;     //defie the port nnumber on which server runs

//route 
app.get('/', (req, res) => {
    res.send("hello this is my express server");
});

app.get('/users', (req, res) => {
    res.json([
        {id: 1, name: "Anjali"},
        {id: 2, name: "Rinki"}
    ]);
});

//start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});




