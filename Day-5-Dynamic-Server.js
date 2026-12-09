const http = require("http");
const fs = require("fs");
const colors = require('colors');

// Getting PORT from Command Line (e.g., node filename.js 5000)
const arg = process.argv;
const PORT = arg[2] || 3000; // Default to 3000 if no port is provided

http.createServer((req, res) => {
    // Reading HTML file dynamically
    fs.readFile('html/web.html', 'utf-8', (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Internal Server Error: Make sure html/web.html exists.');
            console.log("Error reading file!".red);
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.write(data);
            res.end();
        }
    });
}).listen(PORT, () => {
    console.log('===================================='.yellow);
    console.log(`Server started by: ${arg[3] || 'Sajjad'}`.cyan.bold);
    console.log(`Running at: http://localhost:${PORT}`.green.underline);
    console.log('===================================='.yellow);
});