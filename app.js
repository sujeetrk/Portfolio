const CREDENTIALS = [
  {
    id: "adobe-hackathon",
    category: "achievement",
    issuer: "Adobe × Unstop",
    badgeClass: "badge-amber",
    title: "Adobe University Hackathon — Shortlisted",
    date: "Aug 2026",
    description:
      "Shortlisted participant representing Jain (Deemed-to-be University), Bengaluru in the Adobe University Hackathon organised by Adobe.",
    metaCode: "Issued: 9th August 2026 · Shortlisted",
    pdfUrl: "./certificates/adobe-university-hackathon.pdf",
    downloadName: "Sujeeth_RK_Adobe_University_Hackathon.pdf",
    verifyUrl: null,
    buttonLabel: "View Certificate",
  },
  {
    id: "infosys-internship",
    category: "ai",
    issuer: "Infosys Springboard",
    badgeClass: "badge-blue",
    title: "Internship 6.0 (B3): AI-Based Automated Content Marketing Optimizer",
    date: "Sep – Nov 2025",
    description:
      "Completed the mandatory internship assignment building an LLM & NLP automated content optimization and A/B testing pipeline.",
    metaCode: "Issued: Jan 13, 2026 · Wingspan Verified",
    pdfUrl: "./certificates/infosys-internship-6.0.pdf",
    downloadName: "Sujeeth_RK_Infosys_Internship_6.0.pdf",
    verifyUrl: "https://verify.onwingspan.com",
    buttonLabel: "View Certificate",
  },
  {
    id: "infosys-prompt",
    category: "ai",
    issuer: "Infosys Springboard",
    badgeClass: "badge-indigo",
    title: "Prompt Engineering",
    date: "Jun 2025",
    description:
      "Course completion credential covering structured prompting patterns, LLM reasoning workflows, and generative AI task design.",
    metaCode: "Issued: June 17, 2025 · Wingspan Verified",
    pdfUrl: "./certificates/infosys-prompt-engineering.pdf",
    downloadName: "Sujeeth_RK_Prompt_Engineering.pdf",
    verifyUrl: "https://verify.onwingspan.com",
    buttonLabel: "View Certificate",
  },
  {
    id: "infosys-genai",
    category: "ai",
    issuer: "Infosys Springboard",
    badgeClass: "badge-indigo",
    title: "Generative AI Unleashing",
    date: "Jun 2025",
    description:
      "Completed foundational and applied Generative AI coursework covering modern foundation models and real-world deployment patterns.",
    metaCode: "Issued: June 17, 2025 · Wingspan Verified",
    pdfUrl: "./certificates/infosys-generative-ai-unleashing.pdf",
    downloadName: "Sujeeth_RK_Generative_AI_Unleashing.pdf",
    verifyUrl: "https://verify.onwingspan.com",
    buttonLabel: "View Certificate",
  },
  {
    id: "simplilearn-git",
    category: "systems",
    issuer: "Simplilearn SkillUP",
    badgeClass: "badge-emerald",
    title: "Git Training (Git / GitHub)",
    date: "Aug 2026",
    description:
      "Verified completion of version control workflows, branching, merging, and collaborative repository practices with Git.",
    metaCode: "Certificate Code: 10639288",
    pdfUrl: "./certificates/simplilearn-git-training.pdf",
    downloadName: "Sujeeth_RK_Simplilearn_Git_Training.pdf",
    verifyUrl: null,
    buttonLabel: "View Certificate",
  },
  {
    id: "coursera-os-sec",
    category: "systems",
    issuer: "Coursera",
    badgeClass: "badge-blue",
    title: "Operating Systems and Security",
    date: "Listed on Resume",
    description:
      "Credential listed on resume covering core operating systems architecture, process management, memory, and system security fundamentals.",
    metaCode: "Documented on Resume PDF",
    pdfUrl: "./resume/Sujeeth_RK_Resume.pdf",
    downloadName: "Sujeeth_RK_Resume.pdf",
    verifyUrl: null,
    buttonLabel: "View in Resume",
  },
];

const RESUME_DOC = {
  id: "resume",
  issuer: "Curriculum Vitae",
  title: "Sujeeth R K — Resume (ATS Single-Page PDF)",
  metaCode: "Updated Resume · B.Tech CSE (AI & ML) · CGPA 9.23/10",
  pdfUrl: "./resume/Sujeeth_RK_Resume.pdf",
  downloadName: "Sujeeth_RK_Resume.pdf",
  verifyUrl: null,
};

const EYE_ICON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
`;

const DOWNLOAD_ICON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
`;

let activeFilter = "all";
let activeModalList = [];
let activeModalIndex = -1;

const certsGrid = document.getElementById("certsGrid");
const filterPills = document.querySelectorAll(".filter-pill");

const docModal = document.getElementById("docModal");
const modalIssuer = document.getElementById("modalIssuer");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalPdfFrame = document.getElementById("modalPdfFrame");
const modalPrevBtn = document.getElementById("modalPrevBtn");
const modalNextBtn = document.getElementById("modalNextBtn");
const modalVerifyBtn = document.getElementById("modalVerifyBtn");
const modalOpenTabBtn = document.getElementById("modalOpenTabBtn");
const modalDownloadBtn = document.getElementById("modalDownloadBtn");
const modalCloseBtn = document.getElementById("modalCloseBtn");

function renderCertificates(filter = "all") {
  const items = filter === "all" ? CREDENTIALS : CREDENTIALS.filter((c) => c.category === filter);

  certsGrid.innerHTML = items
    .map(
      (cert) => `
      <article class="cert-card">
        <div class="cert-top">
          <span class="cert-issuer ${cert.badgeClass}">${cert.issuer}</span>
          <span class="cert-date">${cert.date}</span>
        </div>
        <h3 class="cert-title">${cert.title}</h3>
        <p class="cert-desc">${cert.description}</p>
        <div class="cert-meta-code">${cert.metaCode}</div>
        <div class="cert-actions">
          <button
            type="button"
            class="btn btn-primary btn-sm cert-view-btn"
            data-cert-id="${cert.id}"
          >
            ${EYE_ICON}
            ${cert.buttonLabel}
          </button>
          <a
            href="${cert.pdfUrl}"
            download="${cert.downloadName}"
            class="btn btn-outline btn-sm"
            title="Download ${cert.title} PDF"
            aria-label="Download ${cert.title} PDF"
          >
            ${DOWNLOAD_ICON}
          </a>
        </div>
      </article>
    `
    )
    .join("");
}

function openDocumentModal(doc, list = [], index = -1) {
  activeModalList = list;
  activeModalIndex = index;

  modalIssuer.textContent = doc.issuer;
  modalTitle.textContent = doc.title;
  modalMeta.textContent = doc.metaCode || "";
  modalPdfFrame.src = `${doc.pdfUrl}#view=FitH`;
  modalOpenTabBtn.href = doc.pdfUrl;
  modalDownloadBtn.href = doc.pdfUrl;
  modalDownloadBtn.setAttribute("download", doc.downloadName);

  if (doc.verifyUrl) {
    modalVerifyBtn.href = doc.verifyUrl;
    modalVerifyBtn.hidden = false;
  } else {
    modalVerifyBtn.hidden = true;
  }

  const showNav = list.length > 1 && index >= 0;
  modalPrevBtn.hidden = !showNav;
  modalNextBtn.hidden = !showNav;

  docModal.hidden = false;
  docModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalCloseBtn.focus();
}

function closeDocumentModal() {
  docModal.hidden = true;
  docModal.setAttribute("aria-hidden", "true");
  modalPdfFrame.src = "";
  document.body.style.overflow = "";
}

function openCertById(certId) {
  const index = CREDENTIALS.findIndex((c) => c.id === certId);
  if (index === -1) return;
  openDocumentModal(CREDENTIALS[index], CREDENTIALS, index);
}

// Active section highlighting on scroll
const sectionLinks = document.querySelectorAll("[data-section-link]");
const pageSections = document.querySelectorAll(".page-section[id]");

function setActiveNav(sectionId) {
  sectionLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-section-link") === sectionId);
  });
}

if ("IntersectionObserver" in window && pageSections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    { rootMargin: "-40% 0px -45% 0px", threshold: 0.05 }
  );

  pageSections.forEach((sec) => observer.observe(sec));
}

const STREAMLIT_TABS = {
  generator: {
    title: "Generate Content Variations (Trend-Based)",
    summary:
      "Builds dynamic prompts using Groq LLaMA (llama-3.3-70b-versatile) or Google Gemini APIs, then re-scores and optimizes marketing copy against trending topics and keywords.",
    features: [
      "Platform-specific copy generation with audience & tone personalization",
      "Keyword-injected dynamic prompt templates via dynamic_prompt.py",
      "Trend-based rewriting & scoring via TrendBasedOptimizer",
    ],
    files: [
      "app/content_engine/content_generator.py",
      "app/content_engine/dynamic_prompt.py",
      "app/content_engine/trend_based_optimizer.py",
      "app/integrations/trend_fetcher.py",
    ],
  },
  sentiment: {
    title: "Sentiment & Emotion Engine",
    summary:
      "Evaluates generated variants using Hugging Face transformer models to detect sentiment polarity, emotion labels, toxicity risk, and multi-language cues before publishing.",
    features: [
      "Hugging Face sentiment polarity (Positive / Neutral / Negative) & emotion detection",
      "Trend-aware sentiment score fusion + toxicity estimation",
      "Persistent session state results & Google Sheets logging",
    ],
    files: [
      "app/sentiment_engine/sentiment_analyzer.py",
      "app/integrations/sheets_connector.py",
    ],
  },
  ab: {
    title: "Performance Comparison (A/B Testing Coach)",
    summary:
      "Compares Variant A vs Variant B side by side, computing predicted success probability and selecting the stronger candidate automatically.",
    features: [
      "Multi-factor variant scoring combining sentiment, trend alignment & ML predictions",
      "Probability-based performance comparison & automated winner selection",
      "Optional real-time Slack winner alert dispatch",
    ],
    files: [
      "app/ab_testing/ab_coach.py",
      "app/integrations/slack_notifier.py",
    ],
  },
  ml: {
    title: "Model Training, Auto-Retrainer & Metrics Hub",
    summary:
      "Logs campaign impressions, clicks, CTR, and conversions to Google Sheets / local CSV, then trains and versions RandomForest models with SMOTE balancing.",
    features: [
      "Push daily campaign metrics & inspect recent campaigns in the dashboard",
      "RandomForestClassifier + GridSearchCV hyperparameter tuning + SMOTE class balancing",
      "AutoRetrainer saves versioned models (models/predictor.joblib & timestamped snapshots)",
    ],
    files: [
      "app/metrics_engine/metrics_hub.py",
      "app/metrics_engine/metrics_tracker.py",
      "app/ml_engine/train_model.py",
      "app/ml_engine/auto_retrainer.py",
    ],
  },
  slack: {
    title: "Real-Time Slack Notifications",
    summary:
      "Connects via Slack Webhooks to broadcast A/B test winner summaries, automated model retraining updates, and custom campaign notifications.",
    features: [
      "Automated alerts when AutoRetrainer publishes a new model version",
      "A/B test winner summary notifications for marketing teams",
      "Custom message trigger directly from the Streamlit dashboard tab",
    ],
    files: [
      "app/integrations/slack_notifier.py",
      "run.py (7-stage pipeline orchestrator)",
    ],
  },
};

const streamlitModal = document.getElementById("streamlitModal");
const stModalCloseBtn = document.getElementById("stModalCloseBtn");
const stTabStage = document.getElementById("stTabStage");
const stTabButtons = document.querySelectorAll("[data-st-tab]");
const copyRunCmdBtn = document.getElementById("copyRunCmdBtn");
const stRunCommands = document.getElementById("stRunCommands");

function renderStreamlitTab(tabKey) {
  const data = STREAMLIT_TABS[tabKey] || STREAMLIT_TABS.generator;
  stTabButtons.forEach((btn) => btn.classList.toggle("active", btn.getAttribute("data-st-tab") === tabKey));
  stTabStage.innerHTML = `
    <div class="st-stage-copy">
      <h4>${data.title}</h4>
      <p>${data.summary}</p>
      <ul class="st-feature-list">
        ${data.features.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
    <div class="st-module-box">
      <span class="st-module-title">Repository Modules Used</span>
      <div class="st-file-list">
        ${data.files.map((file) => `<span class="st-file-pill">${file}</span>`).join("")}
      </div>
    </div>
  `;
}

function openStreamlitModal() {
  if (!streamlitModal) return;
  renderStreamlitTab("generator");
  streamlitModal.hidden = false;
  streamlitModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  stModalCloseBtn.focus();
}

function closeStreamlitModal() {
  if (!streamlitModal || streamlitModal.hidden) return;
  streamlitModal.hidden = true;
  streamlitModal.setAttribute("aria-hidden", "true");
  if (docModal.hidden) {
    document.body.style.overflow = "";
  }
}

stTabButtons.forEach((btn) => {
  btn.addEventListener("click", () => renderStreamlitTab(btn.getAttribute("data-st-tab")));
});

if (stModalCloseBtn && streamlitModal) {
  stModalCloseBtn.addEventListener("click", closeStreamlitModal);
  streamlitModal.addEventListener("click", (event) => {
    if (event.target === streamlitModal) closeStreamlitModal();
  });
}

if (copyRunCmdBtn && stRunCommands) {
  copyRunCmdBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(stRunCommands.textContent.trim());
      copyRunCmdBtn.textContent = "Copied!";
      setTimeout(() => {
        copyRunCmdBtn.textContent = "Copy Commands";
      }, 2000);
    } catch {
      copyRunCmdBtn.textContent = "Select & Copy";
    }
  });
}

// Event delegation for "View Certificate", "Preview Resume", and "Preview Streamlit UI"
document.addEventListener("click", (event) => {
  const stBtn = event.target.closest("[data-open-streamlit]");
  if (stBtn) {
    openStreamlitModal();
    return;
  }

  const certBtn = event.target.closest("[data-cert-id]");
  if (certBtn) {
    closeStreamlitModal();
    openCertById(certBtn.getAttribute("data-cert-id"));
    return;
  }

  const resumeBtn = event.target.closest("[data-open-resume]");
  if (resumeBtn) {
    closeStreamlitModal();
    openDocumentModal(RESUME_DOC, [], -1);
  }
});

// Filter tabs
filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    activeFilter = pill.getAttribute("data-filter");
    filterPills.forEach((btn) => btn.classList.toggle("active", btn === pill));
    renderCertificates(activeFilter);
  });
});

// Modal navigation & close controls
modalPrevBtn.addEventListener("click", () => {
  if (activeModalList.length < 2) return;
  const prevIdx = (activeModalIndex - 1 + activeModalList.length) % activeModalList.length;
  openDocumentModal(activeModalList[prevIdx], activeModalList, prevIdx);
});

modalNextBtn.addEventListener("click", () => {
  if (activeModalList.length < 2) return;
  const nextIdx = (activeModalIndex + 1) % activeModalList.length;
  openDocumentModal(activeModalList[nextIdx], activeModalList, nextIdx);
});

modalCloseBtn.addEventListener("click", closeDocumentModal);

docModal.addEventListener("click", (event) => {
  if (event.target === docModal) {
    closeDocumentModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (streamlitModal && !streamlitModal.hidden && event.key === "Escape") {
    closeStreamlitModal();
    return;
  }
  if (docModal.hidden) return;
  if (event.key === "Escape") {
    closeDocumentModal();
  } else if (event.key === "ArrowLeft" && !modalPrevBtn.hidden) {
    modalPrevBtn.click();
  } else if (event.key === "ArrowRight" && !modalNextBtn.hidden) {
    modalNextBtn.click();
  }
});

// Copy email helper
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyPill = document.getElementById("copyPill");

if (copyEmailBtn && copyPill) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.getAttribute("data-email");
    try {
      await navigator.clipboard.writeText(email);
      copyPill.textContent = "Copied!";
      copyPill.classList.add("copied");
      setTimeout(() => {
        copyPill.textContent = "Copy";
        copyPill.classList.remove("copied");
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
  });

  mobileNav.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

renderCertificates(activeFilter);
