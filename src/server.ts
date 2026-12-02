import "dotenv/config";
import express from "express";
import userRoutes from "./routes/user.route";
import restaurantRoutes from "./routes/restaurant.route";
import orderRoutes from "./routes/order.route";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "API is running" });
});

app.use("/users", userRoutes);
app.use("/restaurants", restaurantRoutes);
app.use("/orders", orderRoutes);
 
const port = Number(process.env.PORT) || 3000;

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running at http://0.0.0.0:${port}`);
});