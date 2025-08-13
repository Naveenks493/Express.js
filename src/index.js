const mongoose = require('mongoose');
const server = require('./app');
require('dotenv').config(); // load env package

const mongodb_uri = process.env.MONGODB_URI;
const port = process.env.PORT;

mongoose.connect(mongodb_uri)
  .then(() => {
    console.log("MongoDB connected");
    server.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.log('MongoDB connection error:', err);
  });
