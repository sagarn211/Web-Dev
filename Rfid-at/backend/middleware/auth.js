const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "CHANGE_THIS_SECRET";

/**
 * auth(requiredRole) -> middleware
 */
function auth(requiredRole) {
  return (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) return res.status(401).json({ error: "No token provided" });
    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Invalid token format" });

    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) return res.status(401).json({ error: "Invalid token" });
      if (requiredRole && user.role !== requiredRole) return res.status(403).json({ error: "Access denied" });
      req.user = user;
      next();
    });
  };
}

module.exports = auth;