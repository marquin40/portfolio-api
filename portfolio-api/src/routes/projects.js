const express = require("express");
const router = express.Router();
const store = require("../data/store");

// GET /projects
router.get("/", (req, res) => {
  res.json(store.projects);
});

// GET /projects/:id
router.get("/:id", (req, res) => {
  const project = store.projects.find((p) => p.id === Number(req.params.id));
  if (!project) return res.status(404).json({ error: "Projeto não encontrado" });
  res.json(project);
});

// POST /projects
router.post("/", (req, res) => {
  const { title, description, techs, link } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: "title e description são obrigatórios" });
  }
  const newProject = {
    id: store.projects.length + 1,
    title,
    description,
    techs: techs || [],
    link: link || null,
    createdAt: new Date().toISOString(),
  };
  store.projects.push(newProject);
  res.status(201).json(newProject);
});

// PUT /projects/:id
router.put("/:id", (req, res) => {
  const index = store.projects.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Projeto não encontrado" });

  store.projects[index] = { ...store.projects[index], ...req.body };
  res.json(store.projects[index]);
});

// DELETE /projects/:id
router.delete("/:id", (req, res) => {
  const index = store.projects.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Projeto não encontrado" });

  store.projects.splice(index, 1);
  res.status(204).send();
});

module.exports = router;