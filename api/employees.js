import express from "express";
import { getEmployee, getEmployees, deleteEmployee, updateEmployee, createEmployee } from "#db/queries/employees";
const employeeRouter = express.Router();
const MISSING_COLUMN_ERROR_CODE = "23502";
export default employeeRouter;

employeeRouter.get("/", async (req, res) => res.status(200).send(await getEmployees()));

employeeRouter.post("/", async (req, res) => {
  if (!req.body) res.status(400).send("No body to parse");
  try {
    res.status(201).send(await createEmployee(req.body));
  } catch (e) {
    if (e.code === MISSING_COLUMN_ERROR_CODE) res.status(400).send("Missing column --> " + e.column);
  }
});

employeeRouter.param("id", async (req, res, next) => {
  const id = req.params.id;
  const employee = await getEmployee(id);
  if (!employee) res.status(404).send("No employee found with id " + id);
  req.employee = employee;
  next();
});

employeeRouter.get("/:id", async (req, res) => {
  res.status(200).send(req.employee);
});

employeeRouter.delete("/:id", async (req, res) => {
  res.status(204).send(await deleteEmployee(req.params.id));
});

employeeRouter.put("/:id", async (req, res) => {
  if (!req.body) res.status(400).send("No body to parse");
  try {
    res.status(200).send(await updateEmployee({ id: req.params.id, ...req.body }));
  } catch (e) {
    if (e.code === MISSING_COLUMN_ERROR_CODE) {
      console.log(e);
      res.status(400).send("Missing column " + e.column);
    }
  }
});
