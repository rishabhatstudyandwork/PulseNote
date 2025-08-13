// server/src/middleware/auth.js
import jwt from "jsonwebtoken";

// Auth Middleware (checks if token exists & is valid)
export const authMiddleware = (req, res, next) => {
  const token = req.header("x-auth-token");
  if (!token) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};

// Alias for compatibility with `diary.js`
export const requireAuth = authMiddleware;

// Role Middleware (restricts access based on user role)
export const roleMiddleware = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ msg: "Access denied: insufficient permissions" });
    }
    next();
  };
};
