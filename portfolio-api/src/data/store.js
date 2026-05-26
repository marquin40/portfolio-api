let projects = [
  {
    id: 1,
    title: "Portfólio Pessoal",
    description: "Site de portfólio com React",
    techs: ["React", "CSS", "Node.js"],
    //link: "https://github.com/seu-user/portfolio",
    createdAt: new Date().toISOString(),
  },
];

let experiences = [
  {
    id: 1,
    company: "Empresa XYZ",
    role: "Desenvolvedor Full Stack",
    startDate: "2022-01",
    endDate: null,
    description: "Desenvolvimento de APIs e interfaces web.",
  },
];

module.exports = { projects, experiences };