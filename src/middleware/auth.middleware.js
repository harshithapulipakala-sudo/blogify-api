const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
  let token;

  console.log("AUTH HEADER:", req.headers.authorization); // 

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      return next(); // 👈 important to return
    } catch (error) {
      console.error('JWT ERROR:', error.message);

      return res.status(401).json({
        success: false,
        message: 'Not authorized, token failed',
      });
    }
  }

  return res.status(401).json({
    success: false,
    message: 'Not authorized, no token provided',
  });
};

module.exports = protect;