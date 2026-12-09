// const http = require("http");
// const userData = [
//     {
//         name: 'sajjad',
//         age: 22,
//         email: ' sajjad123@gmail.com'
//     },
//     {
//         name: 'Ali',
//         age: 21,
//         email: 'ali1234s@gmail.com'
//     }
// ]
// http.createServer((req, res) => {
// res.setHeaders(200, {'Content-type', })
// res.write(JSON.stringify(userData))
// res.end();
// }).listen(5000, () => {
// console.log('Response is Healthy'.cyan)
// })

const http = require("http");
const PORT = 5000;
const userData = [
  {
    name: "sajjad",
    age: 21,
    id: 1,
    email: "aliniaxi1234@gmail.com",
  },
  {
    name: "ali",
    age: 22,
    id: 2,
    email: "sajjad786786@gmail.com",
  },
  {
    name: "Hamza",
    age: 40,
    id: 3,
    email: "Hamza747@gmail.com",
  },
];

const server = http.createServer((req, res) => {
  res.setHeader("content-type", "application/json");
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200);
    res.end(
      JSON.stringify({
        success: true,
        data: userData,
      })
    );
  } else {
    res.writeHead(404);
    res.end(
      JSON.stringify({
        message: "Not Found",
      })
    );
  }
});
console.log(server);
server.listen(PORT, () => {
  console.log(`server is running at http://localhost:${PORT}`);
});
