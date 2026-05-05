const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/telegram", (req, res) => {
  console.log("Got message:", req.body);
  res.send("OK");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server is running");
});
