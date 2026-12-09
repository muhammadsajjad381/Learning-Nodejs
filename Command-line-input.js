// console.log('====================================');
// console.log(`Sajjad ${srg[3]}`);
// console.log('====================================');

const { log } = require("console");
const http = require("http")
const arg = process.argv;
const PORT = arg[2]
http.createServer((req, res) => {
    res.write("testing input from cmd")
    res.end()
}).listen(PORT, () => {
    console.log(`server is running at http://localhost:${PORT}`);
    
})




// for dynamic PORT 