const express = require("express");
const app = express();

app.use(express.json());

const projectsRouter = require("./routes/projects");
const experiencesRouter = require("./routes/experiences");

app.use("/projects", projectsRouter);
app.use("/experiences", experiencesRouter);

app.get("/", (req, res) => {
  res.json({ message: "Portfolio API rodando!" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});