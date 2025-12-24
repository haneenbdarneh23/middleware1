//Haneen  && Adla
//50-2
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// executed for any request
// middleware For Hello1
app.use((req, res, next) => {
  console.log("Hello1");
  // allows the request to continue to the next middleware
  next();
});

// executed for any request
// middleware For Hello2
app.use((req, res, next) => {
  console.log("Hello2");
  // allows the request to continue to the next middleware
  next();
});

// all routes starting with /users
app.use("/users", (req, res) => {
  res.status(200).send("<h1>Welcome to the Users page</h1>");
});
// all other routes
app.use("/", (req, res) => {
  res.status(200).send("<h1>Welcome to the Home page</h1>");
});

// Start the server
app.listen(port, () => {
  console.log(`The application is running on port ${port}`);
});
