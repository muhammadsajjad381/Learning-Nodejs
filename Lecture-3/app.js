const http = require('http')

const server = http.createServer((req, res) => {

    if(req.url === '/'){
        res.setHeader('Content-Type', 'text/html')
        res.write('<html>')
        res.write('<head><title>Hello Sajjad</title></head>')
        res.write('<body><h1>This is Our Home</h1></body>')
        res.write('</html>')
        return res.end()
    }else if(req.url === '/about'){
         res.setHeader('Content-Type', 'text/html')
        res.write('<html>')
        res.write('<head><title>Hello About</title></head>')
        res.write('<body><h1>This is our About Page</h1></body>')
        res.write('</html>')
       return res.end()
    }else {

        console.log(req.url, req.method, req.headers)
        res.setHeader('Content-Type', 'text/html')
        res.write('<html>')
        res.write('<head><title>Other</title></head>')
        res.write('<body><h1>Other Pages</h1></body>')
        res.write('</html>')
        res.end()
    }
})
const PORT = 3001
server.listen(PORT, () => {
    console.log(`server is running on ${PORT
    }`)
})