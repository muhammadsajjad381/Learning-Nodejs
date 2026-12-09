const http = require("http");

const server = http.createServer((req, res) => {
console.log(req.url, req.method)

if(req.url ==='/home'){
  res.write('<h1>Welcome to the Home</h1>')
}

  res.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <a href="/home">Home</a>
    <a href="/men">Men</a>
    <a href="/women">Women</a>
    <a href="/kids">Kids</a>
    <a href="/cart">Cart</a>
    
</body>
</html>`);
  res.end();
});
const PORT = 3001;
server.listen(PORT, () => {
  console.log(`server is running on ${PORT}`);
});
