const http = require("http");
http.createServer((req, res) => {
    res.write("<h1>Hello IM Sajjad</h1>");
    res.end("this is the end")
}).listen(3000)