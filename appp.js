const fs = require("fs");
const http = require("http");
const { buffer } = require("stream/consumers");
const server = http.createServer((req, res) => {
  const stream = fs.createReadStream("data.txt");
  const body = [];
  stream.on("data", (chunk) => {
    body.push(chunk);
  });
  stream.on("end", () => {
    const completeData = Buffer.concat(body);
    console.log(completeData.toString());
    res.end("Data received Successfully");
  });
});
const Port = 3001;
server.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});
