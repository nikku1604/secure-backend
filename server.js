const express = require("express");
const rateLimiter = require("./middlewares/rateLimiter");
const requestValidator = require("./middlewares/requestValidator");
const { processDataAsync } = require("./utils/asyncProcessor");

const app = express();
app.use(express.json());

app.use(rateLimiter);

app.post("/api/process", requestValidator, async (req, res) => {
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.socket.remoteAddress;

  processDataAsync(req.body, ip);

  res.status(202).json({ message: "Processing started" });
});



app.use((err, req, res, next) => {
  return res.status(500).json({ error: "Internal Server Error" });
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
