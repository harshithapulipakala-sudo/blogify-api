
//var http = require('http');

//http.createServer((req, res)=>{
  //  res.write('hello world');
    //res.write(req.url);
    //res.end();
    //console.log('server is running...');

//}).listen(3030);
 
//express server


const express = require("express");
const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Import the posts router
const postsRouter = require("./routes/posts.routes");

// Mount the posts router
app.use("/api/v1/posts", postsRouter);

// Test root route
app.get("/", (req, res) => {
  res.send("Blogify API is running");
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
