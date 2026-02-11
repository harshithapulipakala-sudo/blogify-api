require('dotenv').config();

const express = require("express");
const app = express();

const cors = require('cors');
const port = process.env.PORT || 2350;


const postsRouter = require("./routes/posts.routes");
const requestLogger = require("./middleware/requestlogger");
const errorHandler = require("./middleware/errorhandler");
const userRoutes = require('./routes/users.routes');

//main router


// --------------------
// Global Middleware
// --------------------
app.use(express.json());
app.use(requestLogger);
app.use(cors());


// --------------------
// Routes
// --------------------
app.get("/", (req, res) => {
  res.send("Blogify API is running and it is working");
});

//middleware test route
app.get("/about", (req, res) => {
  res.send("About page");
});
//


// Mount routes
app.use('/api/v1/users', userRoutes);


app.use("/api/v1/posts", postsRouter);
//test error handling middleware
app.get("/error-test", (req, res, next) => {
  const error = new Error("Internal server error");
  next(error);
});

// --------------------
// 404 Handler
// --------------------
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found"
  });
});


// --------------------
// Central Error Handler
// --------------------
app.use(errorHandler);




// --------------------
// Start Server
// --------------------
app.listen(port, () => {
  console.log(`Server running at port ${port}`);
});