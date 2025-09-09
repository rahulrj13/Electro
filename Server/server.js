const express = require("express");
const cors = require("cors");
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

const electronicRoutes = require("./router/electronic-router");
app.use("/electronic", electronicRoutes);

app.get("/", (req, res) => {
  res.send("Hello Server 🚀");
});

const PORT = 9000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


