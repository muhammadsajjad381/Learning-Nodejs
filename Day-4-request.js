const http = require("http");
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
 http.createServer((req, res) => {
  res.setHeader("content-type", "application/json");
        if(req.url ==="/"){
        res.write("<h1>all users data</h1>")
        res.end(JSON.stringify({
          success: true,
          data:userData
        }))
      }else if(req.url ==="/user1"){
        res.write("<h1>user-1</h1>")
        res.end(JSON.stringify({
          success: true,
          data:userData
        }))
      }else{
        res.write("<h1>other Page</h1>")
      }
    res.end()
}).listen(5000)