// Server response 
const http = require("http");
const colors = require("colors")
 
const getSystemStatus = () => {
   return "Server is healthy"
    
}

// Passing variables
const myData = {
    name: "Sajjad",
    day: 2,
    topic: "Server response",
    title: "Day-2"
}
const server = http.createServer((req, res) => {
    res.writeHead(200, {'content-Type': 'text/html' })
     res.write(`<h1>Node.js Day:${myData.day}</h1>`)
     res.write(`<h1>Welcome:${myData.name}</h1>`)
     res.write(`<title>${myData.title}</title>`)
     res.write(`<h1>Today Topic is:${myData.day.red}</h1>`)
     res.write(`<h1>Server Status:${getSystemStatus()}</h1>`)
     res.end()
})

server.listen(5000, ()=> {
    console.log('Server is running on port localhost:5000'.cyan.underline);
    
})