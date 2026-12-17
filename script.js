/* =========================================
   Mini DevTrack — Application Logic
   Pure Vanilla JavaScript + LocalStorage
   ========================================= */

const STORAGE_KEY = "mini_devtrack_problems";

// Allowed options to keep data consistent
const VALID_TOPICS = [
  "Arrays",
  "Strings",
  "Hashing",
  "Trees",
  "Graphs",
  "Dynamic Programming",
];

const VALID_DIFFICULTIES = ["Easy", "Medium", "Hard"];

// Application State
let problems = [];

// Cached DOM Elements
const problemForm = document.getElementById("problem-form");
const nameInput = document.getElementById("problem-name");
const topicSelect = document.getElementById("problem-topic");
const difficultySelect = document.getElementById("problem-difficulty");
const urlInput = document.getElementById("problem-url");
const formMessage = document.getElementById("form-message");

const totalCountEl = document.getElementById("total-count");
const solvedCountEl = document.getElementById("solved-count");
const remainingCountEl = document.getElementById("remaining-count");
const completionRateEl = document.getElementById("completion-rate");
const progressBarFill = document.getElementById("progress-bar-fill");
const progressBarContainer = document.getElementById("progress-bar-container");

const filterTopicSelect = document.getElementById("filter-topic");
const filterStatusSelect = document.getElementById("filter-status");
const problemsTbody = document.getElementById("problems-tbody");
const emptyState = document.getElementById("empty-state");
const emptySubtitle = document.getElementById("empty-subtitle");
const brandLink = document.querySelector(".brand");
const navLinks = document.querySelectorAll(".nav-link");

/**
 * Load saved problems safely from browser LocalStorage.
 */
function loadProblems() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) {
      return [];
    }
    const parsed = JSON.parse(rawData);
    if (!Array.isArray(parsed)) {
      return [];
    }

    // Validate each saved item so malformed storage entries never break rendering
    return parsed
      .filter(
        (item) =>
          item &&
          typeof item === "object" &&
          typeof item.id === "string" &&
          typeof item.name === "string" &&
          item.name.trim() !== "" &&
          VALID_TOPICS.includes(item.topic) &&
          VALID_DIFFICULTIES.includes(item.difficulty)
      )
      .map((item) => ({
        id: item.id,
        name: item.name.trim(),
        topic: item.topic,
        difficulty: item.difficulty,
        url: typeof item.url === "string" && isValidOptionalUrl(item.url.trim()) ? item.url.trim() : "",
        solved: Boolean(item.solved),
        createdAt: typeof item.createdAt === "string" ? item.createdAt : new Date().toISOString(),
      }));
  } catch (error) {
    console.error("Could not load problems from LocalStorage:", error);
    return [];
  }
}

/**
 * Save the current list of problems to browser LocalStorage.
 */
function saveProblems() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(problems));
  } catch (error) {
    console.error("Could not save problems to LocalStorage:", error);
    showFormMessage("Unable to save changes to LocalStorage.", "error");
  }
}

/**
 * Generate a simple unique ID for each problem item.
 */
function createProblemId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `prob_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Validate an optional URL so only http:// or https:// links are accepted.
 */
function isValidOptionalUrl(rawUrl) {
  if (!rawUrl) {
    return true;
  }
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Display a temporary validation or success message below the form.
 */
function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}

/**
 * Update all dashboard statistic cards and the progress bar.
 */
function updateStats() {
  const total = problems.length;
  const solved = problems.filter((item) => item.solved).length;
  const remaining = total - solved;
  const percentage = total === 0 ? 0 : Math.round((solved / total) * 100);

  totalCountEl.textContent = String(total);
  solvedCountEl.textContent = String(solved);
  remainingCountEl.textContent = String(remaining);
  completionRateEl.textContent = `${percentage}%`;

  progressBarFill.style.width = `${percentage}%`;
  progressBarContainer.setAttribute("aria-valuenow", String(percentage));
}

/**
 * Build a single table row (which turns into a card on small screens).
 */
function createProblemRow(problem) {
  const row = document.createElement("tr");
  row.className = problem.solved ? "problem-row solved" : "problem-row";

  // 1. Status cell
  const statusCell = document.createElement("td");
  statusCell.setAttribute("data-label", "Status");
  const statusPill = document.createElement("span");
  statusPill.className = problem.solved ? "pill status-solved" : "pill status-pending";
  statusPill.textContent = problem.solved ? "Solved" : "Unsolved";
  statusCell.appendChild(statusPill);

  // 2. Problem Name cell
  const nameCell = document.createElement("td");
  nameCell.setAttribute("data-label", "Problem");
  const nameSpan = document.createElement("span");
  nameSpan.className = "problem-title-text";
  nameSpan.textContent = problem.name;
  nameCell.appendChild(nameSpan);

  // 3. Topic cell
  const topicCell = document.createElement("td");
  topicCell.setAttribute("data-label", "Topic");
  const topicPill = document.createElement("span");
  topicPill.className = "pill topic-pill";
  topicPill.textContent = problem.topic;
  topicCell.appendChild(topicPill);

  // 4. Difficulty cell
  const difficultyCell = document.createElement("td");
  difficultyCell.setAttribute("data-label", "Difficulty");
  const diffPill = document.createElement("span");
  diffPill.className = `pill difficulty-${problem.difficulty.toLowerCase()}`;
  diffPill.textContent = problem.difficulty;
  difficultyCell.appendChild(diffPill);

  // 5. LeetCode Link cell
  const linkCell = document.createElement("td");
  linkCell.setAttribute("data-label", "Link");
  if (problem.url) {
    const link = document.createElement("a");
    link.href = problem.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "problem-link";
    link.textContent = "Open LeetCode";
    linkCell.appendChild(link);
  } else {
    const noLink = document.createElement("span");
    noLink.className = "no-link";
    noLink.textContent = "—";
    linkCell.appendChild(noLink);
  }

  // 6. Actions cell (Mark Solved / Undo + Delete)
  const actionsCell = document.createElement("td");
  actionsCell.setAttribute("data-label", "Actions");
  actionsCell.className = "actions-col";

  const actionGroup = document.createElement("div");
  actionGroup.className = "action-buttons";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = problem.solved ? "btn btn-sm btn-solve is-solved" : "btn btn-sm btn-solve";
  toggleBtn.dataset.action = "toggle";
  toggleBtn.dataset.id = problem.id;
  toggleBtn.textContent = problem.solved ? "Solved ✓" : "Mark Solved";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-sm btn-delete";
  deleteBtn.dataset.action = "delete";
  deleteBtn.dataset.id = problem.id;
  deleteBtn.textContent = "Delete";

  actionGroup.appendChild(toggleBtn);
  actionGroup.appendChild(deleteBtn);
  actionsCell.appendChild(actionGroup);

  row.appendChild(statusCell);
  row.appendChild(nameCell);
  row.appendChild(topicCell);
  row.appendChild(difficultyCell);
  row.appendChild(linkCell);
  row.appendChild(actionsCell);

  return row;
}

/**
 * Filter and render the problems list plus dashboard stats.
 */
function renderApp() {
  updateStats();

  const selectedTopic = filterTopicSelect.value;
  const selectedStatus = filterStatusSelect.value;

  const filteredProblems = problems.filter((problem) => {
    const matchesTopic = selectedTopic === "All" || problem.topic === selectedTopic;
    const matchesStatus =
      selectedStatus === "All" ||
      (selectedStatus === "Solved" && problem.solved) ||
      (selectedStatus === "Unsolved" && !problem.solved);
    return matchesTopic && matchesStatus;
  });

  problemsTbody.innerHTML = "";

  if (filteredProblems.length === 0) {
    emptyState.classList.remove("hidden");
    emptySubtitle.textContent =
      problems.length === 0
        ? "Add your first DSA problem above to start tracking your progress."
        : "No problems match your current filter selection.";
    return;
  }

  emptyState.classList.add("hidden");
  filteredProblems.forEach((problem) => {
    problemsTbody.appendChild(createProblemRow(problem));
  });
}

/**
 * Handle adding a new DSA problem from the form.
 */
function handleAddProblem(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const topic = topicSelect.value;
  const difficulty = difficultySelect.value;
  const url = urlInput.value.trim();

  if (!name) {
    showFormMessage("Please enter a coding problem name.", "error");
    nameInput.focus();
    return;
  }

  if (!VALID_TOPICS.includes(topic)) {
    showFormMessage("Please select a valid topic.", "error");
    topicSelect.focus();
    return;
  }

  if (!VALID_DIFFICULTIES.includes(difficulty)) {
    showFormMessage("Please select a difficulty level.", "error");
    difficultySelect.focus();
    return;
  }

  if (!isValidOptionalUrl(url)) {
    showFormMessage("Please enter a valid http:// or https:// LeetCode URL.", "error");
    urlInput.focus();
    return;
  }

  const newProblem = {
    id: createProblemId(),
    name,
    topic,
    difficulty,
    url,
    solved: false,
    createdAt: new Date().toISOString(),
  };

  problems.unshift(newProblem);
  saveProblems();

  // Reset filters if the active filter would hide the newly added problem
  const hiddenByTopic = filterTopicSelect.value !== "All" && filterTopicSelect.value !== newProblem.topic;
  const hiddenByStatus = filterStatusSelect.value === "Solved";
  if (hiddenByTopic || hiddenByStatus) {
    filterTopicSelect.value = "All";
    filterStatusSelect.value = "All";
  }

  renderApp();

  problemForm.reset();
  showFormMessage(`Added "${name}" to your tracker.`, "success");
}

/**
 * Toggle the solved state of a problem by its ID.
 */
function toggleProblemSolved(problemId) {
  problems = problems.map((problem) =>
    problem.id === problemId ? { ...problem, solved: !problem.solved } : problem
  );
  saveProblems();
  renderApp();
}

/**
 * Delete a problem by its ID.
 */
function deleteProblem(problemId) {
  problems = problems.filter((problem) => problem.id !== problemId);
  saveProblems();
  renderApp();
}

/**
 * Handle clicks on Mark Solved and Delete buttons via event delegation.
 */
function handleTableClick(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const { action, id } = button.dataset;
  if (action === "toggle") {
    toggleProblemSolved(id);
  } else if (action === "delete") {
    deleteProblem(id);
  }
}

/**
 * Set the active navigation link by section hash (e.g., "#dashboard").
 */
function setActiveNavLink(targetHash) {
  const hashToMatch = targetHash || "#dashboard";
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === hashToMatch);
  });
}

/**
 * Keep navigation highlighting synced across nav links, brand logo, and URL hash changes.
 */
function setupNavigation() {
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveNavLink(link.getAttribute("href"));
    });
  });

  if (brandLink) {
    brandLink.addEventListener("click", () => {
      setActiveNavLink("#dashboard");
    });
  }

  window.addEventListener("hashchange", () => {
    setActiveNavLink(window.location.hash);
  });

  if (window.location.hash) {
    setActiveNavLink(window.location.hash);
  }
}

/**
 * Clear validation error messages once the user begins editing the form.
 */
function clearErrorOnEdit() {
  if (formMessage.classList.contains("error")) {
    showFormMessage("", "");
  }
}

/**
 * Initialize Mini DevTrack when the DOM is ready.
 */
function init() {
  problems = loadProblems();
  renderApp();
  setupNavigation();

  problemForm.addEventListener("submit", handleAddProblem);
  problemForm.addEventListener("input", clearErrorOnEdit);
  problemForm.addEventListener("change", clearErrorOnEdit);
  problemsTbody.addEventListener("click", handleTableClick);
  filterTopicSelect.addEventListener("change", renderApp);
  filterStatusSelect.addEventListener("change", renderApp);
}

document.addEventListener("DOMContentLoaded", init);
