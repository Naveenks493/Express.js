const jwt = require('jsonwebtoken');
require('dotenv').config();

const jwt_secret = process.env.JWT_SECRET;

const generatetoken = (id) => {
  const token =  jwt.sign({ id }, jwt_secret, { expiresIn: "1h" });
  return token
};

const verifyToken = (req, res, next) => {
  try {
    const tokenHeader = req.headers.authorization;

    if (!tokenHeader.startsWith("Bearer ")) {
      return res.status(401).send({ message: "Invalid token format" });
    }

    const token = tokenHeader.split(" ")[1];
    if (!token) {
      return res.status(404).send({ message: "Token not found" });
    }

    const decoded = jwt.verify(token, jwt_secret);
    req.user = decoded; 

    next();
  } catch (error) {
    return res.status(401).send({ message: "Token error", error: error.message });
  }
};

module.exports = { generatetoken, verifyToken };
