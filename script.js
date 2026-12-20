const projects = [
  {
    id: "ransomware",
    number: "PROJECT / 01",
    category: "THREAT DETECTION · REAL-TIME MONITORING",
    symbol: "⌁",
    title: "Real-Time Ransomware Detection",
    subtitle: "Monitoring file-system activity with Apache Kafka",
    summary: "A Python-based monitoring system designed to identify suspicious file activity, including rapid or mass file renaming associated with ransomware-like behaviour, and generate immediate alerts.",
    tags: ["Python 3", "Apache Kafka", "Watchdog", "Kali Linux", "Kafka-Python"],
    why: "I built this project to understand how ransomware-like activity affects files and how suspicious behaviour can be detected while it is happening. I wanted to move beyond studying the attack concept and build a small monitoring workflow that could react to file-system events.",
    objective: "Monitor file activity, identify suspicious patterns such as mass file renaming using threshold-based detection, and notify the user when activity crosses the configured threshold.",
    tools: ["Python 3", "Apache Kafka", "Watchdog library", "Kali Linux", "Kafka-Python", "Linux desktop notifications and sound alerts"],
    actions: ["Set up Apache Kafka in a Kali Linux environment.", "Used Python and Watchdog to monitor file-system activity.", "Developed Kafka producers and consumers to pass event data through the monitoring workflow.", "Implemented threshold-based detection for suspicious file activity.", "Simulated ransomware-like file renaming to test detection behaviour.", "Added desktop notifications and sound alerts for detected activity."],
    skills: ["File-system monitoring", "Event-driven programming", "Kafka producer/consumer workflow", "Threshold-based detection", "Security alerting", "Testing and troubleshooting"],
    outcome: "Developed a working real-time ransomware detection prototype that monitors file activity and generates desktop and sound alerts when suspicious behaviour is detected.",
    relevance: "File activity monitoring and rapid alerting are useful defensive concepts in endpoint detection and response. This prototype demonstrates a basic approach to identifying potentially harmful behaviour early. It is an educational project, not a replacement for a production endpoint security platform.",
    evidence: [
      { label: "GitHub repository", type: "Repository URL placeholder" },
      { label: "Screenshots", type: "Desktop alert and monitoring screenshots" },
      { label: "Write-up", type: "Project explanation placeholder" },
      { label: "Demo", type: "Demo video or recording placeholder" },
      { label: "Technical documentation", type: "Producer/consumer details and setup notes" },
      { label: "Ransomware simulation Bash script", type: "Test script evidence" }
    ],
    note: "Evidence links are placeholders until the relevant repository, screenshots or documents are uploaded."
  },
  {
    id: "android",
    number: "PROJECT / 02",
    category: "ANDROID SECURITY · STATIC ANALYSIS · MACHINE LEARNING",
    symbol: "◈",
    title: "Android Security Advisor",
    subtitle: "ML-powered permissions, malware detection and vulnerability assessment",
    summary: "An Android security application that brings together app permission analysis, APK static analysis, vulnerability assessment and machine-learning-based malicious PDF detection.",
    tags: ["Android Studio", "Kotlin", "Python", "Androguard", "APKTool", "Machine Learning"],
    why: "I wanted to explore how Android users could be better informed about applications that request unnecessary permissions or contain security weaknesses. The project also gave me an opportunity to investigate how machine learning could support malicious-file detection.",
    objective: "Analyse Android application permissions and APK files, identify potential security weaknesses, and detect malicious PDF files using a machine-learning approach.",
    tools: ["Android Studio", "Kotlin", "Python", "Androguard", "APKTool", "Machine-learning techniques"],
    actions: ["Developed an Android security application.", "Analysed app permissions and APK files to review requested access.", "Identified unnecessary permissions and potential security weaknesses.", "Performed static analysis of application code and package contents.", "Reviewed outdated applications and security concerns.", "Integrated machine-learning-based malicious PDF detection.", "Presented security recommendations to users."],
    skills: ["Android application security", "APK analysis", "Permission analysis", "Static analysis", "Vulnerability assessment", "Machine-learning application", "Security-focused development"],
    outcome: "Developed an Android security advisor combining permission analysis, vulnerability assessment and ML-based malicious PDF detection. The project reported 92–94% detection accuracy in its evaluation.",
    relevance: "Permission review and APK static analysis help identify mobile application risks before or during use. Malicious PDF detection adds a file-security component to the workflow. The reported accuracy relates to the project's evaluation and should be interpreted in the context of its dataset and testing method.",
    evidence: [
      { label: "GitHub repository", type: "Repository URL placeholder" },
      { label: "Screenshots", type: "Android application screenshots" },
      { label: "Write-up", type: "Project explanation placeholder" },
      { label: "Demo", type: "Application demo placeholder" },
      { label: "Technical documentation", type: "Final Year Project report" },
      { label: "ML model results", type: "Evaluation evidence" },
      { label: "Related research publications", type: "Published papers" }
    ],
    note: "This was a group final-year project. Add the report, application captures, source code and model evaluation files when they are ready to share."
  }
];

const projectGrid = document.getElementById("projectGrid");
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");
const toast = document.getElementById("toast");
let lastFocusedElement = null;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function renderProjects() {
  projectGrid.innerHTML = projects.map(project => `
    <article class="project-card" role="button" tabindex="0" data-project="${project.id}" aria-label="View details for ${escapeHTML(project.title)}">
      <div class="project-card-top"><span class="project-index">${escapeHTML(project.number)}</span><span class="project-symbol" aria-hidden="true">${project.symbol}</span></div>
      <div class="project-category">${escapeHTML(project.category)}</div>
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.summary)}</p>
      <div class="project-tags">${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
      <div class="project-card-bottom"><span>View project details</span><span aria-hidden="true">↗</span></div>
    </article>`).join("");
}

function detailBlock(title, content, isList = false) {
  const body = isList
    ? `<ul>${content.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`
    : `<p>${escapeHTML(content)}</p>`;
  return `<section class="detail-block"><h3>${escapeHTML(title)}</h3>${body}</section>`;
}

function openProject(id, trigger) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  lastFocusedElement = trigger || document.activeElement;
  modalContent.innerHTML = `
    <div class="modal-kicker">${escapeHTML(project.number)} &nbsp; / &nbsp; ${escapeHTML(project.category)}</div>
    <h2 id="modalTitle">${escapeHTML(project.title)}</h2>
    <p class="modal-summary">${escapeHTML(project.summary)}</p>
    <div class="modal-tags">${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
    <div class="detail-grid">
      ${detailBlock("WHY I BUILT IT", project.why)}
      ${detailBlock("OBJECTIVE", project.objective)}
      ${detailBlock("TOOLS & TECHNOLOGIES", project.tools, true)}
      ${detailBlock("WHAT I DID", project.actions, true)}
      ${detailBlock("SKILLS DEVELOPED", project.skills, true)}
      ${detailBlock("OUTCOME", project.outcome)}
      ${detailBlock("REAL-WORLD RELEVANCE", project.relevance)}
    </div>
    <div class="evidence-area">
      <h3>PROJECT EVIDENCE / DOCUMENTATION</h3>
      <div class="evidence-links">${project.evidence.map(item => `<button class="evidence-button" type="button" data-evidence="${escapeHTML(item.label)}">＋ ${escapeHTML(item.label)}</button>`).join("")}</div>
      <p class="modal-note">${escapeHTML(project.note)} Select an evidence item to see what link or file should be added.</p>
    </div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
}

projectGrid.addEventListener("click", event => {
  const card = event.target.closest("[data-project]");
  if (card) openProject(card.dataset.project, card);
});
projectGrid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-project]")) {
    event.preventDefault();
    openProject(event.target.dataset.project, event.target);
  }
});
modalClose.addEventListener("click", closeProject);
modal.addEventListener("click", event => {
  if (event.target === modal) closeProject();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProject();
  if (event.key === "Tab" && modal.classList.contains("open")) {
    const focusable = modal.querySelectorAll('button, a, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
modalContent.addEventListener("click", event => {
  const button = event.target.closest("[data-evidence]");
  if (button) showToast(`Add your ${button.dataset.evidence.toLowerCase()} file or URL here.`);
});
document.querySelectorAll("[data-placeholder]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showToast(link.dataset.placeholder);
  });
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

renderProjects();
