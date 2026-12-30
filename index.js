const path = require("path");
const express = require("express");

const app = express();
const dist = path.join(__dirname, "client", "dist");

app.use(express.static(dist));

app.use((req, res, next) => {
  if (req.method !== "GET") return next();
  res.sendFile(path.join(dist, "index.html"), (err) => {
    if (err) next(err);
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Client build is missing. Start the server with npm start so the site is built first.");
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Portfolio running at http://localhost:" + port);
});
