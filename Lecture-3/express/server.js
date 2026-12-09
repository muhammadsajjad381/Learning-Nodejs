const express = require('express');
const app = express();
const productController = require('./controllers/productController')
const noteController =require('./controllers/noteController')
const getErrorController = require('./controllers/errorController')
// const products = [ "Laptop", "Mechanical Keyboard", "Wireless Mouse"]
app.use(express.urlencoded({extended: true}))

// app.get('/products', (req, res) => {
//     const ProItems = products.map((item) => `<li>${item}</li>`)
//     res.send(`<h1>avaiable Items</h1><ul>${ProItems}</ul>`)
// })

// app.get('/products', productController.getProductsPage)
app.get('/home', (req, res) => {
res.status(200).send("<h1>Welcome to the Home Page</h1>")
})
app.get('/add-note', noteController.getNoteForm)
app.post('/add-note', noteController.postAddNote)
app.get('/notes', noteController.getAllNotes)
app.use(getErrorController.getError)
// app.use(express.json())
// let users = [
//     {id:1, name: 'Sajjad'},
//     {id: 2, name: 'Zahir'},
//     {id: 3, name: 'Ali'}
// ]
// app.get('/users', (req, res) => {
//     res.json(users)
// })
// app.post('/users', (req, res) => {
//     const newUser = req.body
//     users.push(newUser);

//     res.status(201).json({
//         message :'user created successfully',
//         users
//     })
    
// })

// app.delete('/users/:id', (req, res) => {
//     const id = Number(req.params.id)
//      users = users.filter(user => user.id !== id)
//     res.json({
//         message: 'User Deleted successfully',
//         users
//     })
// })
// // app.use((req, res, next) => {
// //     console.log(`[${new Date().toISOString()}] ${req.method}, ${req.url}`)
// //     next()
// // })
// // app.get('/home', (req, res) => {
// //     console.log('Home Page')
// //     res.send('Home')
// //     // console.log(res)
// // })
// // app.get('/about', (req, res) => {
// //     console.log('About Page')
// //     res.send('About')
// // })
// // app.get('/contact', (req, res) => {
// //     console.log('contact Page')
// //     res.send('Contact')
// // }) 
// // app.get('/error', (req, res) => {
// //     console.log('contNot Found ')
// //     res.status(404).send('Not Found')
// // }) 

app.listen(3001, () => {
    console.log('Server running on http://localhost:3000/add-note ')
})
