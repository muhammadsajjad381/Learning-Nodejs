const express = require('express')
const app = express()
const { findHomeById, getAllHomes } = require("./data/homesStore");

app.get('/homes/:homeId', (req, res) => {
    const home = findHomeById(req.params.homeId)
    if(!home){
       return res.status(404).send('<h1>Home Not Found</h1>')
    }
    res.send(`
        <h1>${home.title}</h1>
        <p>City: ${home.city}</p>
        <p>Price: ${home.price}</p>
        `)

        
})
app.get('/homes', (req, res) => {
    res.send(getAllHomes())
})
app.listen(3001, ()=>{
    console.log('server is running on given port')
})