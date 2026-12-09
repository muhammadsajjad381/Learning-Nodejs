const { createReadStream } = require('fs');
const http = require('http');
const PORT = 3000;

const server = http.createServer((req, res) => {
    const stream = createReadStream('data.txt')
     const body = []
    stream.on('data', (chunk) => {
   body.push(chunk)
   console.log(chunk)
   console.log('This is Chunk')
    })
    stream.on('end', () => {
        const completeData = Buffer.concat(body);
        console.log(completeData.toString())
        console.log('Data Received')
    })
})

server.listen(PORT, () => {
    console.log(`Sever is running on port ${PORT}`)
})
