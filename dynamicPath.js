 const express  = require('express')
const app = express();


// app.get('/homes/:homeId', (req, res) => {
//     const homeId = req.params.homeId
//     res.json({
//             requestedHomeId: homeId
//     })
// })
app.get('/homes', (req, res) => {
    res.send('<h1>Welcome to the Home Page</h1>')
})
app.get('/homes/:homeId', (req, res) => {
    const id = req.params.homeId
    res.send(`
        <h1>Home Details Page</h1>
    <p>Viewing details for Home ID: <strong>${id}</strong></p>
    <a href="/homes">Back to All Homes</a>
  `)
       } )


app.listen(3001, () => {
    console.log("Server is running on port 3001")
})