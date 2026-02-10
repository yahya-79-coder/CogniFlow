const yearEl = document.getElementById("year");
const coachStyleEl = document.getElementById("coachStyle");
const consistencyEl = document.getElementById("consistency");
const trajectoryEl = document.getElementById("trajectory");
const memoryAlertsEl = document.getElementById("memoryAlerts");
const examModeBtn = document.getElementById("examModeBtn");
const examPlanEl = document.getElementById("examPlan");

const weakTopics = [
  { name: "Algebraic fractions", forgetInDays: 2 },
  { name: "Cell transport", forgetInDays: 4 },
  { name: "Poetry comparison", forgetInDays: 3 }
];

function coachStyleForYear(year) {
  if (year <= 9) return "Tutor style: Supportive teacher — guided hints and confidence-building.";
  if (year <= 11) return "Tutor style: Strict examiner — mark-scheme language and precision required.";
  return "Tutor style: Ruthless coach — time pressure, challenge drills, and independent execution.";
}

function gradeTrajectory(consistency) {
  const score = Math.round(consistency * 0.45 + 35);
  if (score >= 85) return `Projected trajectory: A*/9 zone (${score} readiness score).`;
  if (score >= 70) return `Projected trajectory: Strong B/A zone (${score} readiness score).`;
  return `Projected trajectory: At risk (${score} readiness score). Increase daily consistency.`;
}

function renderMemoryAlerts() {
  memoryAlertsEl.innerHTML = "";
  weakTopics
    .sort((a, b) => a.forgetInDays - b.forgetInDays)
    .forEach((topic) => {
      const li = document.createElement("li");
      li.textContent = `${topic.name}: revise in ${topic.forgetInDays} day(s).`;
      memoryAlertsEl.appendChild(li);
    });
}

function renderExamMode() {
  examPlanEl.innerHTML = "";
  [
    "25 min: weakest concept + blurting",
    "20 min: examiner-style past question",
    "15 min: error log review (mistake library)",
    "10 min: formula/definition lock-in"
  ].forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    examPlanEl.appendChild(li);
  });
}

yearEl.addEventListener("change", () => {
  coachStyleEl.textContent = coachStyleForYear(Number(yearEl.value));
});

consistencyEl.addEventListener("input", () => {
  trajectoryEl.textContent = gradeTrajectory(Number(consistencyEl.value));
});

examModeBtn.addEventListener("click", () => {
  renderExamMode();
  examModeBtn.textContent = "Exam Mode Active";
});

coachStyleEl.textContent = coachStyleForYear(Number(yearEl.value));
trajectoryEl.textContent = gradeTrajectory(Number(consistencyEl.value));
renderMemoryAlerts();
