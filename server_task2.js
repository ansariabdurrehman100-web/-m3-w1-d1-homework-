// server_task2.js
const http = require("http");
const fs = require("fs");
const path = require("path");

// Helper to serve HTML files
function serveFile(res, filename) {
  fs.readFile(path.join(__dirname, filename), (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/html" });
      res.end("<h1>Server Error</h1>");
    } else {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    }
  });
}

// Create the server
const server = http.createServer((req, res) => {
  const url = req.url;

  if (url === "/" || url === "/home") {
    serveFile(res, "home.html");
  } else if (url === "/about") {
    serveFile(res, "about.html");
  } else if (url === "/contact") {
    serveFile(res, "contact.html");
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>Invalid Request!</h1>");
  }
});

// Listen on port 5000
server.listen(5000, () => {
  console.log("The NodeJS server on port 5000 is now running….");
});
