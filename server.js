import express from "express";
import dotenv from "dotenv";
const app = express();
import cors from "cors"

dotenv.config();

import hotelRoutes from "./routes/hotelRoutes.js"
app.use(cors());

app.use("/", hotelRoutes);


app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});