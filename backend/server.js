const express = require("express");
const cors = require("cors");
const rfqRoutes = require("./routes/rfqRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/rfq", rfqRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});