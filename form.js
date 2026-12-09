const http = require('http');
const queryString = require('queryString')
const fs = require('fs');
http.createServer((req, res) => {
    fs.readFile('html/form.html', 'utf-8', (err, data) => {
        if(err){
            res.writeHead(500, {'content-type': 'text/plain'})
            res.end('server Crashed') 
            return;
        } 
        if(req.url==='/')  {
    res.writeHead(200, {'content-type': 'text/html'})
   
            res.write(data)
        }else if(req.url==='/submit'){
            let dataBody = []
            req.on('data', (chunk) => {
                dataBody.push(chunk)
        
            })
            req.on('end', () =>{
                let rawData = Buffer.concat(dataBody).toString();
                let readableData = queryString.Parse(rawData)
                console.log(readableData);
                
            })
        
            res.write("<h1>Data Submitted</h1>")
        }
        res.end("")

        })
    }).listen(4500, () => {
    console.log("server is running");
    
})