require('dotenv').config();
const mongoose = require("mongoose");
const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 2350;


//ROUTER and middleware imports

const { requestLogger, errorHandler } = require('./middleware');
const mainRouter = require('./routes');
const connectDB = require('./config/db'); 
//connect to database
connectDB();


// --------------------
// Global Middleware
// --------------------
app.use(express.json());
app.use(cors());
app.use(requestLogger);


//to check if env variable is loaded correctly
console.log("MONGO_URI:", process.env.MONGO_URI);


// --------------------
// main server
// --------------------
app.get('/', (req, res) => {
  res.send('Blogify API is running and it is working');
});


// --------------------
// Versioned API Routes
// --------------------
app.use('/api/v1', mainRouter);




// --------------------
// Central Error Handler (LAST)
// --------------------
app.use(errorHandler); 





// --------------------
// Start Server
// --------------------
app.listen(port, () => {
  console.log(`Server running at port ${port}`);
});


