// Day 1: Hello World, Colors Package and Basic HTTP Server


// Using 'colors' methods directly after importing
const colors = require('colors');

console.log("Hello Node.js! My Journey Starts Today.".green.bold);

// 2. Using the Colors Package
// Log different colored messages to the terminal for debugging
console.log('Server starting...'.yellow);
console.log('Learning Node.js is fun!'.rainbow);

// 3. Create a Basic HTTP Server
// The 'http' module allows Node.js to transfer data over HTTP
const http = require('http');

const server = http.createServer((req, res) => {
    // Define the response header with a 200 OK status and content type
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.write("Testing Nodemon: It works automatically!");
    res.end();
    
});

// 4. Start the Server
// Listen for incoming requests on Port 5000
server.listen(5000, () => {
    console.log("Server is running on: http://localhost:5000".blue.underline);
});