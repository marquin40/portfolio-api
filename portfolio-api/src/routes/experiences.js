const express = require("express");
const router = express.Router();
const store = require("../data/store");

// GET /experiences
router.get("/", (req, res) => {
  res.json(store.experiences);
});

// GET /experiences/:id
router.get("/:id", (req, res) => {
  const exp = store.experiences.find((e) => e.id === Number(req.params.id));
  if (!exp) return res.status(404).json({ error: "Experiência não encontrada" });
  res.json(exp);
});

// POST /experiences
router.post("/", (req, res) => {
  const { company, role, startDate, description } = req.body;
  if (!company || !role || !startDate) {
    return res.status(400).json({ error: "company, role e startDate são obrigatórios" });
  }
  const newExp = {
    id: store.experiences.length + 1,
    company,
    role,
    startDate,
    endDate: req.body.endDate || null,
    description: description || "",
  };
  store.experiences.push(newExp);
  res.status(201).json(newExp);
});

// PUT /experiences/:id
router.put("/:id", (req, res) => {
  const index = store.experiences.findIndex((e) => e.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Experiência não encontrada" });

  store.experiences[index] = { ...store.experiences[index], ...req.body };
  res.json(store.experiences[index]);
});

// DELETE /experiences/:id
router.delete("/:id", (req, res) => {
  const index = store.experiences.findIndex((e) => e.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Experiência não encontrada" });

  store.experiences.splice(index, 1);
  res.status(204).send();
});

module.exports = router;