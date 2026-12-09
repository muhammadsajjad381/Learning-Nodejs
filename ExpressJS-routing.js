const express = require('express');
const app = express();
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`);
    
})

app.get('/', (req, res) => {
    res.send('<h1>Home</h1> ')
    
}) 
app.get('/user/:userid-:bookid', (req, res) => {
    res.send('Book id : ' + req.params.bookid)
    
}) 

app.get('/search', (req, res) => {
    const name = req.query.name
    const age = req.query.age
    const rollNo = req.query.rollNo
    res.send(`name: ${name}, age : ${age}, rollNo : ${rollNo}`)
    
}) 