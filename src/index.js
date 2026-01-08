
var http = require('http');

http.createServer((req, res)=>{
    res.write('hello world');
    res.write(req.url);
    res.end();
    console.log('server is running...');

}).listen(3030);
 