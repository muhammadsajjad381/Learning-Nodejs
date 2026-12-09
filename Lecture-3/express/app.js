const express = require('express');
const app = express()
const path = require('path')
// const userRoutes = require('./routes/userRoutes')
const pathHelper = require('./util/pathHelper')
app.use(express.static(path.join(__dirname,'public')))
// app.use(express.json())

// app.use(express.urlencoded({extended:true}));
// app.use('/users', userRoutes);

// app.post('/users', (req, res) => {
//     const newUser = req.body;
//     console.log({newUser})
//     res.json({message:'User created', data:newUser})
// })
// applying Page Not Fount 404 below
// app.use((req, res) => {
//   console.log('404 Page Not Found');
//   res.status(404).send('Not Found')
// })
// comon path

// app.use('/api', (req, res, next) => {
//   console.log(' APi request', req.url)
//   next()
// })
// app.get('/api/about', (req, res) => {
//   console.log('about')
//   res.send('about')
// })

// app.get('/api/status', (req, res) =>{
//   res.json({status: "OK", service:'API'})
//   console.log(req.url)
// })
// app.get('/api/version', (req, res) => {
//   res.json({version:'1.0.0'})
//    console.log(req.url)
// })

// sending Html file through filePath below

app.get('/', (req, res) =>{
  res.sendFile(pathHelper('view', 'home.html')

  )
})

app.get('/about', (req, res) =>{
  res.sendFile(pathHelper('view', 'about.html'
  ))
})
app.listen(3001, () => {
    console.log('Server is running on 3001 file name is app.js')
})