//const errorHandler = (err, req, res, next) => {
  //console.error(err.stack);

  //res.status(err.statusCode || 500).json({
    //success: false,
    //error: err.message || "Internal Server Error"
  //});
//};

//module.exports = errorHandler;

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  console.error(err); // for developer debugging

  // 1️⃣ Invalid ObjectId
  if (err.name === 'CastError') {
    const message = `Resource not found with id of ${err.value}`;
    return res.status(404).json({
      success: false,
      error: { message }
    });
  }

  // 2️⃣ Duplicate Key Error
  if (err.code === 11000) {
    const message = 'Duplicate field value entered';
    return res.status(400).json({
      success: false,
      error: { message }
    });
  }

  // 3️⃣ Validation Error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({
      success: false,
      error: { message }
    });
  }

  // 4️⃣ Default Server Error
  return res.status(500).json({
    success: false,
    error: { message: 'Internal Server Error' }
  });
};

module.exports = errorHandler;