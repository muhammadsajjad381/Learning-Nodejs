const http = require("http");
const fs = require("fs");
const arg = process.argv;
const PORT = arg[2]
http.createServer((req, res) => {
fs.readFile('html/web.html', 'utf-8', (err, data) => {
    res.write(err ? 'internal server error'.red : data )
    res.end();
})
}).listen(PORT)