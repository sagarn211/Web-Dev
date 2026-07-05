const jwt = require("jsonwebtoken");
const JWT_SECRET = "your_secret_key"; // change this in production!

function auth(requiredRole) {
  return (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) return res.status(403).json({ error: "No token" });

    const token = authHeader.split(" ")[1];
    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) return res.status(403).json({ error: "Invalid token" });

      if (requiredRole && user.role !== requiredRole) {
        return res.status(403).json({ error: "Access denied" });
      }

      req.user = user;
      next();
    });
  };
}

module.exports = auth;