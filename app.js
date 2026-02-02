const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello from Distroless Node.js Docker Image 🚀");
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
