const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

// ✅ Protect Routes Middleware
const protect = async (req, res, next) => {
  let token;

  // Check token in headers
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from database (without password)
      req.user = await User.findById(decoded.id).select("-password");

      next(); // Continue to route
    } catch (error) {
      return res.status(401).json({
        message: "Not Authorized, Token Failed ❌",
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      message: "Not Authorized, No Token ❌",
    });
  }
};


// ✅ Only Librarian Can Access
const librarianOnly = (req, res, next) => {
  if (req.user && req.user.role === "librarian") {
    next();
  } else {
    return res.status(403).json({
      message: "Access Denied ❌ Librarian Only",
    });
  }
};

module.exports = { protect, librarianOnly };


