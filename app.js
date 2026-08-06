import express from "express";
import employeeRouter from "#api/employees";
import morgan from "morgan";
const app = express();
export default app;

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => res.send("Welcome to the Fullstack Employees API."));
app.use("/employees", employeeRouter);

// When all else fails
app.use((err, req, res, next) => {
  console.log("ERROR");
  // console.error(err);
  res.status(500).send("Something went wrong, see logged error");
});
