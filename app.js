// Art Appreciation – 75-Item Practice Examination Interactive Engine

(function () {
  "use strict";

  const STORAGE_KEY = "art_appreciation_exam_state_v1";
  const THEME_KEY = "art_appreciation_exam_theme_v1";
  const DATA = window.EXAM_DATA;

  // =========================================================================
  // Application State
  // =========================================================================
  const defaultState = () => ({
    mode: "exam", // "exam" | "study"
    activeView: "exam", // "exam" | "key" | "assessment"
    partFilter: "all", // "all" | "part1" | "part2" | "part3"
    statusFilter: "all", // "all" | "unanswered" | "flagged" | "incorrect"
    answers: {}, // { [qId]: "A" | "TRUE" | ["ans1", ...] }
    checkedStudy: {}, // { [qId]: true } for Study Mode reveal
    flagged: {}, // { [qId]: true }
    overrides: {}, // { [qId]: true | false } manual override for fill-in-the-blank
    submitted: false,
    keyRevealed: false,
    keyBlurred: false,
    elapsedSeconds: 0,
    timerPaused: false,
    manualScores: { part1: 0, part2: 0, part3: 0 }
  });

  let state = loadState();
  let timerInterval = null;
  let pendingModalConfirm = null;

  // =========================================================================
  // DOM Elements
  // =========================================================================
  const els = {
    progressText: document.getElementById("progressText"),
    progressBarFill: document.getElementById("progressBarFill"),
    timerDisplay: document.getElementById("timerDisplay"),
    timerStateLabel: document.getElementById("timerStateLabel"),
    timerToggleBtn: document.getElementById("timerToggleBtn"),

    modeExamBtn: document.getElementById("modeExamBtn"),
    modeStudyBtn: document.getElementById("modeStudyBtn"),
    studyModeNotice: document.getElementById("studyModeNotice"),

    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon"),

    startExamBtn: document.getElementById("startExamBtn"),
    printExamBtn: document.getElementById("printExamBtn"),

    tabBtns: Array.from(document.querySelectorAll(".tab-btn")),
    examSubbar: document.getElementById("examSubbar"),
    partBtns: Array.from(document.querySelectorAll("[data-part]")),
    statusBtns: Array.from(document.querySelectorAll("[data-status]")),
    flaggedCount: document.getElementById("flaggedCount"),
    missedCount: document.getElementById("missedCount"),
    incorrectFilterBtn: document.getElementById("incorrectFilterBtn"),

    views: {
      exam: document.getElementById("view-exam"),
      key: document.getElementById("view-key"),
      assessment: document.getElementById("view-assessment")
    },

    questionsContainer: document.getElementById("questionsContainer"),
    emptyFilterState: document.getElementById("emptyFilterState"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),

    resultBanner: document.getElementById("resultBanner"),
    bannerScore: document.getElementById("bannerScore"),
    bannerPct: document.getElementById("bannerPct"),
    bannerVerdict: document.getElementById("bannerVerdict"),
    bdPart1: document.getElementById("bdPart1"),
    bdPart2: document.getElementById("bdPart2"),
    bdPart3: document.getElementById("bdPart3"),
    reviewMissedBtn: document.getElementById("reviewMissedBtn"),
    openAssessmentBtn: document.getElementById("openAssessmentBtn"),
    retakeFromBannerBtn: document.getElementById("retakeFromBannerBtn"),

    footerAnsweredText: document.getElementById("footerAnsweredText"),
    footerHint: document.getElementById("footerHint"),
    resetExamBtn: document.getElementById("resetExamBtn"),
    submitExamBtn: document.getElementById("submitExamBtn"),
    sidebarSubmitBtn: document.getElementById("sidebarSubmitBtn"),

    sidebarMap: document.getElementById("sidebarMap"),
    navDrawerBtn: document.getElementById("navDrawerBtn"),
    closeSidebarBtn: document.getElementById("closeSidebarBtn"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    mapPart1: document.getElementById("mapPart1"),
    mapPart2: document.getElementById("mapPart2"),
    mapPart3: document.getElementById("mapPart3"),

    keySpoilerGuard: document.getElementById("keySpoilerGuard"),
    revealKeyBtn: document.getElementById("revealKeyBtn"),
    returnToExamBtn: document.getElementById("returnToExamBtn"),
    keyContent: document.getElementById("keyContent"),
    keySearchInput: document.getElementById("keySearchInput"),
    toggleKeyBlurBtn: document.getElementById("toggleKeyBlurBtn"),

    scorePart1: document.getElementById("scorePart1"),
    scorePart2: document.getElementById("scorePart2"),
    scorePart3: document.getElementById("scorePart3"),
    barPart1: document.getElementById("barPart1"),
    barPart2: document.getElementById("barPart2"),
    barPart3: document.getElementById("barPart3"),
    totalScoreDisplay: document.getElementById("totalScoreDisplay"),
    totalPctDisplay: document.getElementById("totalPctDisplay"),
    totalFeedbackDisplay: document.getElementById("totalFeedbackDisplay"),
    syncExamScoresBtn: document.getElementById("syncExamScoresBtn"),
    resetScoresBtn: document.getElementById("resetScoresBtn"),

    confirmModal: document.getElementById("confirmModal"),
    modalTitle: document.getElementById("modalTitle"),
    modalBody: document.getElementById("modalBody"),
    modalCancelBtn: document.getElementById("modalCancelBtn"),
    modalConfirmBtn: document.getElementById("modalConfirmBtn")
  };

  // =========================================================================
  // Persistence & Theme
  // =========================================================================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const isDark = theme === "dark";
    els.themeIconSun.classList.toggle("hidden", !isDark);
    els.themeIconMoon.classList.toggle("hidden", isDark);
  }

  // =========================================================================
  // Grading Helpers
  // =========================================================================
  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’"“”.,;!?]/g, "")
      .replace(/[-–—]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isQuestionAnswered(q) {
    const val = state.answers[q.id];
    if (q.type === "fill") {
      if (!Array.isArray(val)) return false;
      return val.some((entry) => String(entry || "").trim().length > 0);
    }
    return Boolean(val);
  }

  function isQuestionCorrect(q) {
    if (!isQuestionAnswered(q)) return false;

    if (q.type === "mcq" || q.type === "tf") {
      return state.answers[q.id] === q.answer;
    }

    if (q.type === "fill") {
      if (typeof state.overrides[q.id] === "boolean") {
        return state.overrides[q.id];
      }
      const vals = Array.isArray(state.answers[q.id]) ? state.answers[q.id] : [];
      return q.blanks.every((blank, idx) => {
        const userNorm = normalizeText(vals[idx]);
        if (!userNorm) return false;
        return blank.accepted.some((acc) => normalizeText(acc) === userNorm);
      });
    }

    return false;
  }

  function isQuestionRevealed(q) {
    return state.submitted || (state.mode === "study" && Boolean(state.checkedStudy[q.id]));
  }

  function computeScores() {
    const res = { part1: 0, part2: 0, part3: 0, total: 0, answered: 0, flagged: 0 };
    DATA.questions.forEach((q) => {
      if (isQuestionAnswered(q)) res.answered += 1;
      if (state.flagged[q.id]) res.flagged += 1;
      if (isQuestionCorrect(q)) {
        res[q.part] += 1;
        res.total += 1;
      }
    });
    return res;
  }

  function getVerdictText(pct) {
    if (pct >= 90) {
      return "Excellent mastery! You have a strong command of Art History, media, architecture, and research concepts.";
    }
    if (pct >= 75) {
      return "Solid performance! Review the items you missed and double-check closely related concepts to lock in an A.";
    }
    if (pct >= 60) {
      return "Fair progress. Revisit the explanations for missed items, especially comparative styles and techniques.";
    }
    return "More review is recommended. Revisit the major topics before retaking the quiz.";
  }

  // =========================================================================
  // Timer
  // =========================================================================
  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function updateTimerUI() {
    els.timerDisplay.textContent = formatTime(state.elapsedSeconds);
    els.timerToggleBtn.classList.toggle("is-paused", state.timerPaused);
    els.timerStateLabel.textContent = state.timerPaused ? "Paused" : "Time";
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (!state.timerPaused && !state.submitted && state.activeView === "exam") {
        state.elapsedSeconds += 1;
        updateTimerUI();
        if (state.elapsedSeconds % 5 === 0) saveState();
      }
    }, 1000);
  }

  // =========================================================================
  // Render: Questions
  // =========================================================================
  function getFilteredQuestions() {
    return DATA.questions.filter((q) => {
      if (state.partFilter !== "all" && q.part !== state.partFilter) return false;
      if (state.statusFilter === "unanswered" && isQuestionAnswered(q)) return false;
      if (state.statusFilter === "flagged" && !state.flagged[q.id]) return false;
      if (state.statusFilter === "incorrect") {
        if (!state.submitted) return false;
        if (isQuestionCorrect(q)) return false;
      }
      return true;
    });
  }

  function renderQuestions() {
    const filtered = getFilteredQuestions();
    els.questionsContainer.innerHTML = "";

    if (filtered.length === 0) {
      els.emptyFilterState.classList.remove("hidden");
      return;
    }
    els.emptyFilterState.classList.add("hidden");

    const frag = document.createDocumentFragment();
    let currentPart = null;

    filtered.forEach((q) => {
      if (q.part !== currentPart) {
        currentPart = q.part;
        const partInfo = DATA.parts.find((p) => p.id === q.part);
        const banner = document.createElement("div");
        banner.className = "part-banner";
        banner.innerHTML = `
          <h2>${partInfo.title}</h2>
          <span class="part-banner-meta mono">${partInfo.range} · ${partInfo.count} items</span>
        `;
        frag.appendChild(banner);

        const instr = document.createElement("p");
        instr.className = "part-instructions";
        instr.textContent = partInfo.instructions;
        frag.appendChild(instr);
      }

      frag.appendChild(buildQuestionCard(q));
    });

    els.questionsContainer.appendChild(frag);
  }

  function buildQuestionCard(q) {
    const revealed = isQuestionRevealed(q);
    const correct = revealed ? isQuestionCorrect(q) : false;
    const isFlagged = Boolean(state.flagged[q.id]);

    const card = document.createElement("article");
    card.className = "q-card";
    card.id = `q-${q.id}`;
    if (revealed) {
      card.classList.add(correct ? "is-correct" : "is-wrong");
    }

    // Card header
    const head = document.createElement("div");
    head.className = "q-head";

    const meta = document.createElement("div");
    meta.className = "q-meta";
    meta.innerHTML = `<span class="q-num mono">Item ${String(q.id).padStart(2, "0")}</span>`;

    if (revealed) {
      const badge = document.createElement("span");
      badge.className = `q-badge ${correct ? "badge-ok" : "badge-err"}`;
      badge.textContent = correct ? "Correct" : isQuestionAnswered(q) ? "Incorrect" : "Unanswered";
      meta.appendChild(badge);
    }

    const flagBtn = document.createElement("button");
    flagBtn.type = "button";
    flagBtn.className = `flag-btn ${isFlagged ? "is-flagged" : ""}`;
    flagBtn.setAttribute("aria-pressed", String(isFlagged));
    flagBtn.innerHTML = `
      <svg width="13" height="13" viewBox="0 0 24 24" fill="${isFlagged ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
        <line x1="4" y1="22" x2="4" y2="15"></line>
      </svg>
      <span>${isFlagged ? "Flagged" : "Flag"}</span>
    `;
    flagBtn.addEventListener("click", () => {
      state.flagged[q.id] = !state.flagged[q.id];
      if (!state.flagged[q.id]) delete state.flagged[q.id];
      saveState();
      refreshQuestionCard(q);
      updateMetricsAndMap();
    });

    head.appendChild(meta);
    head.appendChild(flagBtn);
    card.appendChild(head);

    // Body by type
    if (q.type === "mcq") {
      const prompt = document.createElement("div");
      prompt.className = "q-prompt";
      prompt.innerHTML = q.promptHtml;
      card.appendChild(prompt);

      const list = document.createElement("div");
      list.className = "options-list";

      Object.entries(q.options).forEach(([letter, text]) => {
        const selected = state.answers[q.id] === letter;
        const isAns = q.answer === letter;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        if (selected) btn.classList.add("is-selected");
        if (revealed) {
          if (isAns) btn.classList.add("is-correct-choice");
          else if (selected && !isAns) btn.classList.add("is-wrong-choice");
          btn.disabled = true;
        }

        let tagHtml = "";
        if (revealed && isAns) {
          tagHtml = `<span class="opt-tag tag-ok">Correct</span>`;
        } else if (revealed && selected && !isAns) {
          tagHtml = `<span class="opt-tag tag-err">Your pick</span>`;
        }

        btn.innerHTML = `
          <span class="opt-letter">${letter}</span>
          <span>${text}</span>
          ${tagHtml}
        `;

        btn.addEventListener("click", () => {
          if (state.submitted) return;
          state.answers[q.id] = letter;
          if (state.mode === "study") {
            state.checkedStudy[q.id] = true;
          }
          saveState();
          refreshQuestionCard(q);
          updateMetricsAndMap();
        });

        list.appendChild(btn);
      });

      card.appendChild(list);
    } else if (q.type === "tf") {
      const prompt = document.createElement("div");
      prompt.className = "q-prompt";
      prompt.innerHTML = q.promptHtml;
      card.appendChild(prompt);

      const grid = document.createElement("div");
      grid.className = "tf-grid";

      ["TRUE", "FALSE"].forEach((choice) => {
        const selected = state.answers[q.id] === choice;
        const isAns = q.answer === choice;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tf-btn";
        if (selected) btn.classList.add("is-selected");
        if (revealed) {
          if (isAns) btn.classList.add("is-correct-choice");
          else if (selected && !isAns) btn.classList.add("is-wrong-choice");
          btn.disabled = true;
        }
        btn.textContent = choice;
        btn.addEventListener("click", () => {
          if (state.submitted) return;
          state.answers[q.id] = choice;
          if (state.mode === "study") {
            state.checkedStudy[q.id] = true;
          }
          saveState();
          refreshQuestionCard(q);
          updateMetricsAndMap();
        });
        grid.appendChild(btn);
      });

      card.appendChild(grid);
    } else if (q.type === "fill") {
      const savedVals = Array.isArray(state.answers[q.id])
        ? state.answers[q.id]
        : q.blanks.map(() => "");

      // Render prompt with live inline blank preview
      const prompt = document.createElement("div");
      prompt.className = "fill-prompt";
      const previewSpans = [];

      q.promptParts.forEach((segment, idx) => {
        prompt.appendChild(document.createTextNode(segment));
        if (idx < q.blanks.length) {
          const span = document.createElement("span");
          span.className = "inline-blank";
          span.textContent = savedVals[idx] && savedVals[idx].trim() ? savedVals[idx].trim() : "________";
          previewSpans.push(span);
          prompt.appendChild(span);
        }
      });
      card.appendChild(prompt);

      const inputsWrap = document.createElement("div");
      inputsWrap.className = `fill-inputs-wrap ${q.blanks.length > 1 ? "has-two" : ""}`;

      q.blanks.forEach((blank, idx) => {
        const field = document.createElement("div");
        field.className = "fill-field";

        const label = document.createElement("label");
        label.className = "fill-label";
        label.htmlFor = `fill-${q.id}-${idx}`;
        label.textContent = q.blanks.length > 1 ? `Blank ${idx + 1}` : "Your answer";

        const input = document.createElement("input");
        input.type = "text";
        input.id = `fill-${q.id}-${idx}`;
        input.className = "fill-input";
        input.autocomplete = "off";
        input.spellcheck = false;
        input.placeholder = q.blanks.length > 1 ? `Type term ${idx + 1}...` : "Type the missing term...";
        input.value = savedVals[idx] || "";

        if (revealed) {
          const blankOk =
            typeof state.overrides[q.id] === "boolean"
              ? state.overrides[q.id]
              : blank.accepted.some((acc) => normalizeText(acc) === normalizeText(input.value));
          input.classList.add(blankOk ? "is-correct-input" : "is-wrong-input");
          input.disabled = state.submitted;
        }

        input.addEventListener("input", (e) => {
          const current = Array.isArray(state.answers[q.id])
            ? [...state.answers[q.id]]
            : q.blanks.map(() => "");
          current[idx] = e.target.value;
          state.answers[q.id] = current;
          previewSpans[idx].textContent = e.target.value.trim() || "________";
          saveState();
          updateMetricsAndMap();
        });

        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && state.mode === "study" && !state.submitted) {
            e.preventDefault();
            state.checkedStudy[q.id] = true;
            saveState();
            refreshQuestionCard(q);
            updateMetricsAndMap();
          }
        });

        field.appendChild(label);
        field.appendChild(input);
        inputsWrap.appendChild(field);
      });

      card.appendChild(inputsWrap);

      // Study Mode "Check Answer" or Graded "Manual Override"
      if (state.mode === "study" && !revealed && !state.submitted) {
        const row = document.createElement("div");
        row.className = "fill-actions-row";
        const checkBtn = document.createElement("button");
        checkBtn.type = "button";
        checkBtn.className = "btn btn-secondary btn-sm";
        checkBtn.textContent = "Check Answer";
        checkBtn.addEventListener("click", () => {
          state.checkedStudy[q.id] = true;
          saveState();
          refreshQuestionCard(q);
          updateMetricsAndMap();
        });
        row.appendChild(checkBtn);
        card.appendChild(row);
      } else if (revealed) {
        const row = document.createElement("div");
        row.className = "fill-actions-row";
        const overrideBtn = document.createElement("button");
        overrideBtn.type = "button";
        overrideBtn.className = "override-btn";
        overrideBtn.textContent = correct ? "Override: Mark Incorrect" : "Override: Mark Correct";
        overrideBtn.title = "Use if you had a minor spelling variation and want to adjust self-grading";
        overrideBtn.addEventListener("click", () => {
          state.overrides[q.id] = !correct;
          saveState();
          refreshQuestionCard(q);
          updateMetricsAndMap();
          if (state.submitted) {
            updateResultBanner();
            syncScoresFromExam();
          }
        });
        row.appendChild(overrideBtn);
        card.appendChild(row);
      }
    }

    // Explanation block if revealed
    if (revealed) {
      const fb = document.createElement("div");
      fb.className = `q-feedback ${correct ? "fb-ok" : "fb-err"}`;
      const expectedLabel =
        q.type === "fill"
          ? q.displayAnswer
          : q.type === "mcq"
          ? `${q.answer} — ${q.options[q.answer]}`
          : q.answer;
      fb.innerHTML = `
        <div class="q-feedback-answer">Expected Answer: ${expectedLabel}</div>
        <div>${q.explanationHtml}</div>
      `;
      card.appendChild(fb);
    }

    return card;
  }

  function refreshQuestionCard(q) {
    const existing = document.getElementById(`q-${q.id}`);
    if (!existing) return;
    const replacement = buildQuestionCard(q);
    existing.replaceWith(replacement);
  }

  // =========================================================================
  // Render: Metrics & Question Map
  // =========================================================================
  function updateMetricsAndMap() {
    const stats = computeScores();
    els.progressText.textContent = `${stats.answered} / 75`;
    els.progressBarFill.style.width = `${(stats.answered / 75) * 100}%`;
    els.flaggedCount.textContent = String(stats.flagged);
    els.footerAnsweredText.textContent = `${stats.answered} of 75 answered`;

    if (state.submitted) {
      const missed = 75 - stats.total;
      els.missedCount.textContent = String(missed);
      els.incorrectFilterBtn.classList.remove("hidden");
      els.submitExamBtn.textContent = "Exam Graded";
      els.submitExamBtn.disabled = true;
      els.sidebarSubmitBtn.textContent = "Exam Graded";
      els.sidebarSubmitBtn.disabled = true;
      els.footerHint.textContent = `Final score: ${stats.total} / 75 (${((stats.total / 75) * 100).toFixed(2)}%)`;
    } else {
      els.incorrectFilterBtn.classList.add("hidden");
      els.submitExamBtn.textContent = "Submit & Grade Exam";
      els.submitExamBtn.disabled = false;
      els.sidebarSubmitBtn.textContent = "Submit & Grade";
      els.sidebarSubmitBtn.disabled = false;
      els.footerHint.textContent = "You can submit anytime, even with unanswered items.";
    }

    renderMapGroup("part1", els.mapPart1);
    renderMapGroup("part2", els.mapPart2);
    renderMapGroup("part3", els.mapPart3);
  }

  function renderMapGroup(partId, container) {
    container.innerHTML = "";
    const qs = DATA.questions.filter((q) => q.part === partId);
    const frag = document.createDocumentFragment();

    qs.forEach((q) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "map-cell";
      btn.textContent = String(q.id);
      btn.title = `Jump to Item ${q.id}`;

      const revealed = isQuestionRevealed(q);
      if (revealed) {
        btn.classList.add(isQuestionCorrect(q) ? "is-correct" : "is-wrong");
      } else if (isQuestionAnswered(q)) {
        btn.classList.add("is-answered");
      }
      if (state.flagged[q.id]) {
        btn.classList.add("is-flagged");
      }

      btn.addEventListener("click", () => {
        jumpToQuestion(q);
      });

      frag.appendChild(btn);
    });

    container.appendChild(frag);
  }

  function jumpToQuestion(q) {
    closeDrawer();
    if (state.activeView !== "exam") {
      switchView("exam");
    }
    let needsRerender = false;
    if (state.partFilter !== "all" && state.partFilter !== q.part) {
      state.partFilter = "all";
      needsRerender = true;
    }
    if (state.statusFilter !== "all") {
      state.statusFilter = "all";
      needsRerender = true;
    }
    if (needsRerender) {
      updateFilterPills();
      renderQuestions();
    }
    const target = document.getElementById(`q-${q.id}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // =========================================================================
  // Graded Result Banner
  // =========================================================================
  function updateResultBanner() {
    if (!state.submitted) {
      els.resultBanner.classList.add("hidden");
      return;
    }
    const stats = computeScores();
    const pct = (stats.total / 75) * 100;

    els.resultBanner.classList.remove("hidden");
    els.bannerScore.textContent = `${stats.total} / 75`;
    els.bannerPct.textContent = `${pct.toFixed(2)}%`;
    els.bannerVerdict.textContent = getVerdictText(pct);
    els.bdPart1.textContent = `${stats.part1} / 25`;
    els.bdPart2.textContent = `${stats.part2} / 25`;
    els.bdPart3.textContent = `${stats.part3} / 25`;
  }

  // =========================================================================
  // View 2: Answer Key & Explanations
  // =========================================================================
  function renderAnswerKey(searchTerm = "") {
    const query = normalizeText(searchTerm);

    const hasProgress = Object.keys(state.answers).length > 0;
    const showGuard = !state.submitted && !state.keyRevealed && hasProgress;
    els.keySpoilerGuard.classList.toggle("hidden", !showGuard);
    els.keyContent.classList.toggle("hidden", showGuard);
    els.keyContent.classList.toggle("is-blurred", state.keyBlurred);
    els.toggleKeyBlurBtn.textContent = state.keyBlurred ? "Show Answers" : "Hide Answers";

    if (showGuard) return;

    const matchQuestion = (q) => {
      if (!query) return true;
      const haystack = normalizeText(
        [
          q.id,
          q.promptHtml || (q.promptParts ? q.promptParts.join(" ") : ""),
          q.answer || q.displayAnswer,
          q.keySummary || "",
          q.explanationHtml
        ].join(" ")
      );
      return haystack.includes(query);
    };

    const p1 = DATA.questions.filter((q) => q.part === "part1" && matchQuestion(q));
    const p2 = DATA.questions.filter((q) => q.part === "part2" && matchQuestion(q));
    const p3 = DATA.questions.filter((q) => q.part === "part3" && matchQuestion(q));

    let html = "";

    // Part I Table + Explanations
    if (p1.length > 0) {
      html += `
        <section class="key-section">
          <h3>Part I – Multiple Choice Answers</h3>
          <div class="key-table-wrap">
            <table class="key-table">
              <thead>
                <tr>
                  <th style="width:68px;">No.</th>
                  <th style="width:92px;">Answer</th>
                  <th>Correct Answer</th>
                </tr>
              </thead>
              <tbody>
                ${p1
                  .map(
                    (q) => `
                  <tr>
                    <td class="mono">${q.id}</td>
                    <td><span class="key-ans-pill key-blur-target">${q.answer}</span></td>
                    <td class="key-blur-target">${q.keySummary}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          <h4 class="explanations-heading">Explanations</h4>
          <div class="exp-list">
            ${p1
              .map(
                (q) => `
              <div class="exp-item">
                <div class="exp-item-key key-blur-target">${q.id}. ${q.answer}</div>
                <div class="key-blur-target">${q.explanationHtml}</div>
              </div>`
              )
              .join("")}
          </div>
        </section>
      `;
    }

    // Part II Table + Explanations
    if (p2.length > 0) {
      const half = Math.ceil(p2.length / 2);
      const rows = [];
      for (let i = 0; i < half; i++) {
        const left = p2[i];
        const right = p2[i + half];
        rows.push(`
          <tr>
            <td class="mono">${left.id}</td>
            <td><span class="key-ans-pill key-blur-target ${left.answer === "TRUE" ? "ans-true" : "ans-false"}">${left.answer}</span></td>
            <td class="mono">${right ? right.id : ""}</td>
            <td>${
              right
                ? `<span class="key-ans-pill key-blur-target ${right.answer === "TRUE" ? "ans-true" : "ans-false"}">${right.answer}</span>`
                : ""
            }</td>
          </tr>
        `);
      }

      html += `
        <section class="key-section">
          <h3>Part II – True or False Answers</h3>
          <div class="key-table-wrap">
            <table class="key-table">
              <thead>
                <tr>
                  <th style="width:80px;">No.</th>
                  <th>Answer</th>
                  <th style="width:80px;">No.</th>
                  <th>Answer</th>
                </tr>
              </thead>
              <tbody>${rows.join("")}</tbody>
            </table>
          </div>
          <h4 class="explanations-heading">Explanations</h4>
          <div class="exp-list">
            ${p2
              .map(
                (q) => `
              <div class="exp-item">
                <div class="exp-item-key key-blur-target">${q.id}. ${q.answer}</div>
                <div class="key-blur-target">${q.explanationHtml}</div>
              </div>`
              )
              .join("")}
          </div>
        </section>
      `;
    }

    // Part III Table + Explanations
    if (p3.length > 0) {
      html += `
        <section class="key-section">
          <h3>Part III – Fill in the Blanks Answers</h3>
          <div class="key-table-wrap">
            <table class="key-table">
              <thead>
                <tr>
                  <th style="width:80px;">No.</th>
                  <th>Expected Answer</th>
                </tr>
              </thead>
              <tbody>
                ${p3
                  .map(
                    (q) => `
                  <tr>
                    <td class="mono">${q.id}</td>
                    <td><span class="key-ans-pill key-blur-target">${q.displayAnswer}</span></td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          <h4 class="explanations-heading">Explanations</h4>
          <div class="exp-list">
            ${p3
              .map(
                (q) => `
              <div class="exp-item">
                <div class="exp-item-key key-blur-target">${q.id}. ${q.displayAnswer}</div>
                <div class="key-blur-target">${q.explanationHtml}</div>
              </div>`
              )
              .join("")}
          </div>
        </section>
      `;
    }

    if (!html) {
      html = `
        <div class="empty-state">
          <h3>No matching answers found</h3>
          <p>Try searching for another art movement, artist, architectural term, or question number.</p>
        </div>
      `;
    }

    els.keyContent.innerHTML = html;
  }

  // =========================================================================
  // View 3: Self-Assessment Calculator
  // =========================================================================
  function clampScore(val) {
    const n = parseInt(val, 10);
    if (Number.isNaN(n) || n < 0) return 0;
    if (n > 25) return 25;
    return n;
  }

  function renderSelfAssessment() {
    const s1 = clampScore(state.manualScores.part1);
    const s2 = clampScore(state.manualScores.part2);
    const s3 = clampScore(state.manualScores.part3);

    els.scorePart1.value = String(s1);
    els.scorePart2.value = String(s2);
    els.scorePart3.value = String(s3);

    els.barPart1.style.width = `${(s1 / 25) * 100}%`;
    els.barPart2.style.width = `${(s2 / 25) * 100}%`;
    els.barPart3.style.width = `${(s3 / 25) * 100}%`;

    const total = s1 + s2 + s3;
    const pct = (total / 75) * 100;

    els.totalScoreDisplay.textContent = `${total}/75`;
    els.totalPctDisplay.textContent = `${pct.toFixed(2)}%`;
    els.totalFeedbackDisplay.textContent = getVerdictText(pct);
  }

  function syncScoresFromExam() {
    const stats = computeScores();
    state.manualScores = {
      part1: stats.part1,
      part2: stats.part2,
      part3: stats.part3
    };
    saveState();
    renderSelfAssessment();
  }

  // =========================================================================
  // Navigation, Modes & Actions
  // =========================================================================
  function switchView(viewName) {
    state.activeView = viewName;
    saveState();

    els.tabBtns.forEach((btn) => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    Object.entries(els.views).forEach(([k, section]) => {
      section.classList.toggle("is-active", k === viewName);
    });

    els.examSubbar.classList.toggle("hidden", viewName !== "exam");

    if (viewName === "key") {
      renderAnswerKey(els.keySearchInput.value);
    } else if (viewName === "assessment") {
      renderSelfAssessment();
    }
  }

  function setMode(mode) {
    state.mode = mode;
    saveState();
    els.modeExamBtn.classList.toggle("is-active", mode === "exam");
    els.modeStudyBtn.classList.toggle("is-active", mode === "study");
    els.studyModeNotice.classList.toggle("hidden", mode !== "study" || state.submitted);
    renderQuestions();
    updateMetricsAndMap();
  }

  function updateFilterPills() {
    els.partBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.part === state.partFilter));
    els.statusBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.status === state.statusFilter));
  }

  function openModal(title, body, confirmLabel, onConfirm) {
    els.modalTitle.textContent = title;
    els.modalBody.textContent = body;
    els.modalConfirmBtn.textContent = confirmLabel;
    pendingModalConfirm = onConfirm;
    els.confirmModal.classList.remove("hidden");
    els.modalConfirmBtn.focus();
  }

  function closeModal() {
    els.confirmModal.classList.add("hidden");
    pendingModalConfirm = null;
  }

  function submitExam() {
    const stats = computeScores();
    const unanswered = 75 - stats.answered;
    const msg =
      unanswered > 0
        ? `You have answered ${stats.answered} of 75 items (${unanswered} unanswered). Submit and grade your examination now?`
        : "You have answered all 75 items. Ready to submit and grade your examination?";

    openModal("Submit & Grade Examination", msg, "Submit Exam", () => {
      state.submitted = true;
      state.keyRevealed = true;
      state.timerPaused = true;
      syncScoresFromExam();
      saveState();
      updateTimerUI();
      updateResultBanner();
      els.studyModeNotice.classList.add("hidden");
      renderQuestions();
      updateMetricsAndMap();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function resetExam() {
    openModal(
      "Reset Examination",
      "This will clear all 75 answers, flags, overrides, and reset the timer back to 00:00.",
      "Reset Exam",
      () => {
        const preservedTheme = document.documentElement.getAttribute("data-theme");
        const preservedMode = state.mode;
        state = defaultState();
        state.mode = preservedMode;
        saveState();
        applyTheme(preservedTheme || "light");
        updateTimerUI();
        updateFilterPills();
        updateResultBanner();
        setMode(state.mode);
        switchView("exam");
        renderSelfAssessment();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    );
  }

  function openDrawer() {
    els.sidebarMap.classList.add("is-open");
    els.drawerBackdrop.classList.remove("hidden");
  }

  function closeDrawer() {
    els.sidebarMap.classList.remove("is-open");
    els.drawerBackdrop.classList.add("hidden");
  }

  // =========================================================================
  // Event Binding
  // =========================================================================
  function bindEvents() {
    // Theme toggle
    els.themeToggleBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });

    // Timer toggle
    els.timerToggleBtn.addEventListener("click", () => {
      if (state.submitted) return;
      state.timerPaused = !state.timerPaused;
      saveState();
      updateTimerUI();
    });

    // Mode toggle
    els.modeExamBtn.addEventListener("click", () => setMode("exam"));
    els.modeStudyBtn.addEventListener("click", () => setMode("study"));

    // Masthead CTAs
    els.startExamBtn.addEventListener("click", () => {
      switchView("exam");
      const firstQ = document.getElementById("q-1") || els.questionsContainer;
      firstQ.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    els.printExamBtn.addEventListener("click", () => window.print());

    // View tabs
    els.tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Part filter
    els.partBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.partFilter = btn.dataset.part;
        saveState();
        updateFilterPills();
        renderQuestions();
      });
    });

    // Status filter
    els.statusBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.statusFilter = btn.dataset.status;
        saveState();
        updateFilterPills();
        renderQuestions();
      });
    });

    els.clearFiltersBtn.addEventListener("click", () => {
      state.partFilter = "all";
      state.statusFilter = "all";
      saveState();
      updateFilterPills();
      renderQuestions();
    });

    // Submit & Reset
    els.submitExamBtn.addEventListener("click", submitExam);
    els.sidebarSubmitBtn.addEventListener("click", () => {
      closeDrawer();
      submitExam();
    });
    els.resetExamBtn.addEventListener("click", resetExam);

    // Banner actions
    els.reviewMissedBtn.addEventListener("click", () => {
      state.partFilter = "all";
      state.statusFilter = "incorrect";
      saveState();
      updateFilterPills();
      renderQuestions();
      els.questionsContainer.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    els.openAssessmentBtn.addEventListener("click", () => {
      switchView("assessment");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    els.retakeFromBannerBtn.addEventListener("click", resetExam);

    // Drawer
    els.navDrawerBtn.addEventListener("click", openDrawer);
    els.closeSidebarBtn.addEventListener("click", closeDrawer);
    els.drawerBackdrop.addEventListener("click", closeDrawer);

    // Answer key controls
    els.revealKeyBtn.addEventListener("click", () => {
      state.keyRevealed = true;
      saveState();
      renderAnswerKey(els.keySearchInput.value);
    });

    els.returnToExamBtn.addEventListener("click", () => switchView("exam"));

    els.keySearchInput.addEventListener("input", (e) => {
      renderAnswerKey(e.target.value);
    });

    els.toggleKeyBlurBtn.addEventListener("click", () => {
      state.keyBlurred = !state.keyBlurred;
      saveState();
      renderAnswerKey(els.keySearchInput.value);
    });

    // Self-Assessment inputs
    [
      [els.scorePart1, "part1"],
      [els.scorePart2, "part2"],
      [els.scorePart3, "part3"]
    ].forEach(([input, key]) => {
      input.addEventListener("input", () => {
        state.manualScores[key] = clampScore(input.value);
        saveState();
        renderSelfAssessment();
      });
    });

    els.syncExamScoresBtn.addEventListener("click", syncScoresFromExam);

    els.resetScoresBtn.addEventListener("click", () => {
      state.manualScores = { part1: 0, part2: 0, part3: 0 };
      saveState();
      renderSelfAssessment();
    });

    // Modal controls
    els.modalCancelBtn.addEventListener("click", closeModal);
    els.modalConfirmBtn.addEventListener("click", () => {
      const fn = pendingModalConfirm;
      closeModal();
      if (typeof fn === "function") fn();
    });
    els.confirmModal.addEventListener("click", (e) => {
      if (e.target === els.confirmModal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeDrawer();
      }
    });
  }

  // =========================================================================
  // Initialize
  // =========================================================================
  function init() {
    initTheme();
    bindEvents();
    updateTimerUI();
    updateFilterPills();
    updateResultBanner();
    setMode(state.mode);
    switchView(state.activeView);
    renderSelfAssessment();
    startTimer();
  }

  init();
})();
