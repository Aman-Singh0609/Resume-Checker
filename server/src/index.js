import express from "express";
import cors from "cors";
import jdRoute from "./routes/jd.js";
import analyzeRoute from "./routes/analyze.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/jd", jdRoute);
app.use("/analyze", analyzeRoute);

app.get("/", (req, res) => {
  res.send("Smart Resume API running");
});

app.listen(5050, () => {
  console.log("Server running on http://localhost:5050");
});
