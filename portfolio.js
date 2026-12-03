const portfolioProjects = document.getElementById("liste-realisations");
const categoryFilters = document.getElementById("filtres-realisations");
const filterStatus = document.getElementById("resultats-realisations");
const cards = [...portfolioProjects.querySelectorAll("[data-project]")];
const filterButtons = [...categoryFilters.querySelectorAll("button[data-filter]")];

function filterProjects(category) {
  let visibleCount = 0;

  for (const card of cards) {
    card.hidden = category !== "all" && card.dataset.project !== category;
    if (!card.hidden) visibleCount += 1;
  }

  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  }

  portfolioProjects.toggleAttribute("data-filtered", category !== "all");
  filterStatus.textContent = visibleCount === 1 ? "1 réalisation affichée." : visibleCount + " réalisations affichées.";
}

function revealProject(hash) {
  const project = cards.find((card) => "#" + card.id === hash);
  if (!project) return;

  if (project.hidden) filterProjects(project.dataset.project);
  const details = project.querySelector("details");
  if (details) details.open = true;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => filterProjects(button.dataset.filter));
}

document.addEventListener("click", (event) => {
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor) revealProject(anchor.hash);
});

window.addEventListener("hashchange", () => revealProject(location.hash));
categoryFilters.hidden = false;
revealProject(location.hash);
