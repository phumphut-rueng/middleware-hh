import express from "express";
import validationCreateAssignment from "./middlewares/assignment.validation.mjs";
import connectionPool from "./utils/db.mjs";

const app = express();
const port = 4001;

app.use(express.json());

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.post("/assignments", [validationCreateAssignment], async (req, res) => {
  try {
    const insertSql =
      "INSERT INTO assignments (title, content, category, length, status) VALUES ($1, $2, $3, $4, $5)";
    const values = [
      req.body.title,
      req.body.content,
      req.body.category,
      req.body.length,
      req.body.status,
    ];
    await connectionPool.query(insertSql, values);

    const { rows } = await connectionPool.query("SELECT * FROM assignments");
    return res.status(201).json({
      message: "Create assignment successfully",
      data: rows,
    });
  } catch (error) {
    console.error("Failed to create assignment:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
