(() => {
  const STORAGE_KEY = "hpgd3203_exam_state_v1";
  const THEME_KEY = "hpgd3203_theme";
  const LETTERS = ["A", "B", "C", "D"];

  const MODE_CAPTIONS = {
    exam: "Timed exam conditions. Answers and explanations appear after submission.",
    practice: "Instant feedback and explanations shown right after each selection.",
  };

  // DOM References
  const el = {
    startView: document.getElementById("startView"),
    examView: document.getElementById("examView"),
    resultsView: document.getElementById("resultsView"),

    examHud: document.getElementById("examHud"),
    topProgressTrack: document.getElementById("topProgressTrack"),
    topProgressFill: document.getElementById("topProgressFill"),
    timerPill: document.getElementById("timerPill"),
    timerDisplay: document.getElementById("timerDisplay"),
    btnToggleCaseStudy: document.getElementById("btnToggleCaseStudy"),
    btnOpenSubmitModal: document.getElementById("btnOpenSubmitModal"),
    btnThemeToggle: document.getElementById("btnThemeToggle"),

    resumeBanner: document.getElementById("resumeBanner"),
    resumeSummary: document.getElementById("resumeSummary"),
    btnResumeExam: document.getElementById("btnResumeExam"),
    btnDiscardSaved: document.getElementById("btnDiscardSaved"),
    segments: document.querySelectorAll(".segment"),
    modeCaption: document.getElementById("modeCaption"),
    durationSelect: document.getElementById("durationSelect"),
    chkShuffleQuestions: document.getElementById("chkShuffleQuestions"),
    chkShuffleOptions: document.getElementById("chkShuffleOptions"),
    startCaseStudyBody: document.getElementById("startCaseStudyBody"),
    btnStartExam: document.getElementById("btnStartExam"),

    caseStudyDrawer: document.getElementById("caseStudyDrawer"),
    examCaseStudyBody: document.getElementById("examCaseStudyBody"),
    btnCloseCaseStudy: document.getElementById("btnCloseCaseStudy"),
    qCounter: document.getElementById("qCounter"),
    qModePill: document.getElementById("qModePill"),
    btnFlagQuestion: document.getElementById("btnFlagQuestion"),
    flagBtnText: document.getElementById("flagBtnText"),
    questionText: document.getElementById("questionText"),
    optionsList: document.getElementById("optionsList"),
    practiceFeedback: document.getElementById("practiceFeedback"),
    feedbackHeader: document.getElementById("feedbackHeader"),
    feedbackExplanation: document.getElementById("feedbackExplanation"),
    btnClearSelection: document.getElementById("btnClearSelection"),
    btnPrev: document.getElementById("btnPrev"),
    btnNext: document.getElementById("btnNext"),

    btnMobilePrev: document.getElementById("btnMobilePrev"),
    btnMobileNext: document.getElementById("btnMobileNext"),
    mobileNextLabel: document.getElementById("mobileNextLabel"),
    btnMobileNavToggle: document.getElementById("btnMobileNavToggle"),
    mobileAnsweredCount: document.getElementById("mobileAnsweredCount"),
    navSheetBackdrop: document.getElementById("navSheetBackdrop"),
    btnCloseNavSheet: document.getElementById("btnCloseNavSheet"),
    navigatorPanel: document.getElementById("navigatorPanel"),
    navAnsweredSummary: document.getElementById("navAnsweredSummary"),
    navigatorGrid: document.getElementById("navigatorGrid"),
    btnSidebarSubmit: document.getElementById("btnSidebarSubmit"),
    btnBackToStart: document.getElementById("btnBackToStart"),

    resultsStatusBadge: document.getElementById("resultsStatusBadge"),
    resultsSubtitle: document.getElementById("resultsSubtitle"),
    scoreRingFill: document.getElementById("scoreRingFill"),
    resPercent: document.getElementById("resPercent"),
    resGrade: document.getElementById("resGrade"),
    resMarks: document.getElementById("resMarks"),
    resCorrect: document.getElementById("resCorrect"),
    resIncorrect: document.getElementById("resIncorrect"),
    resUnanswered: document.getElementById("resUnanswered"),
    resTime: document.getElementById("resTime"),
    btnPrintResults: document.getElementById("btnPrintResults"),
    btnRetryIncorrect: document.getElementById("btnRetryIncorrect"),
    btnRetakeFull: document.getElementById("btnRetakeFull"),
    reviewFilterTabs: document.getElementById("reviewFilterTabs"),
    countAll: document.getElementById("countAll"),
    countIncorrect: document.getElementById("countIncorrect"),
    countCorrect: document.getElementById("countCorrect"),
    countFlagged: document.getElementById("countFlagged"),
    reviewList: document.getElementById("reviewList"),

    submitModal: document.getElementById("submitModal"),
    submitModalBody: document.getElementById("submitModalBody"),
    submitModalStats: document.getElementById("submitModalStats"),
    btnCancelSubmit: document.getElementById("btnCancelSubmit"),
    btnConfirmSubmit: document.getElementById("btnConfirmSubmit"),
  };

  let state = null;
  let timerInterval = null;
  let activeReviewFilter = "all";

  // ==================== Utilities ====================
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const mm = String(mins).padStart(2, "0");
    const ss = String(secs).padStart(2, "0");
    return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function getGrade(pct) {
    if (pct >= 80) return "A";
    if (pct >= 75) return "A-";
    if (pct >= 70) return "B+";
    if (pct >= 65) return "B";
    if (pct >= 60) return "B-";
    if (pct >= 55) return "C+";
    if (pct >= 50) return "C";
    if (pct >= 40) return "D";
    return "F";
  }

  function saveState() {
    if (!state || state.submitted) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function clearSavedState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0 && !parsed.submitted) {
        return parsed;
      }
    } catch (_) {}
    return null;
  }

  // ==================== Theme ====================
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
  }

  // ==================== Mobile Navigator Sheet ====================
  function openNavSheet() {
    el.navigatorPanel.classList.add("mobile-open");
    el.navSheetBackdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeNavSheet() {
    el.navigatorPanel.classList.remove("mobile-open");
    el.navSheetBackdrop.classList.add("hidden");
    document.body.style.overflow = "";
  }

  // ==================== View Management ====================
  function showView(viewName) {
    closeNavSheet();
    el.startView.classList.toggle("hidden", viewName !== "start");
    el.examView.classList.toggle("hidden", viewName !== "exam");
    el.resultsView.classList.toggle("hidden", viewName !== "results");

    const inExam = viewName === "exam";
    el.examHud.classList.toggle("hidden", !inExam);
    el.topProgressTrack.classList.toggle("hidden", !inExam);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderCaseStudyContent() {
    const html = EXAM_DATA.caseStudy.paragraphs.map((p) => `<p>${p}</p>`).join("");
    el.startCaseStudyBody.innerHTML = html;
    el.examCaseStudyBody.innerHTML = html;
  }

  // ==================== Session Creation ====================
  function buildSession({ mode, durationMinutes, shuffleQuestions, shuffleOptions, subsetIds = null }) {
    let source = EXAM_DATA.questions;
    if (subsetIds && subsetIds.length > 0) {
      const idSet = new Set(subsetIds);
      source = source.filter((q) => idSet.has(q.id));
    }
    if (shuffleQuestions) {
      source = shuffleArray(source);
    }

    const items = source.map((q) => {
      const indexedOptions = q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.answerIndex,
      }));
      const finalOptions = shuffleOptions ? shuffleArray(indexedOptions) : indexedOptions;
      const correctPos = finalOptions.findIndex((o) => o.isCorrect);

      return {
        id: q.id,
        question: q.question,
        options: finalOptions.map((o) => o.text),
        correctIndex: correctPos,
        explanation: q.explanation,
        selectedIndex: null,
        flagged: false,
      };
    });

    const durationSec = durationMinutes > 0 ? durationMinutes * 60 : 0;

    return {
      mode,
      durationSec,
      remainingSec: durationSec,
      elapsedSec: 0,
      currentIndex: 0,
      items,
      submitted: false,
      isRetrySubset: Boolean(subsetIds),
    };
  }

  // ==================== Timer ====================
  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerUI() {
    if (!state) return;
    el.timerPill.classList.remove("timer-warning", "timer-danger");

    if (state.durationSec > 0) {
      el.timerDisplay.textContent = formatTime(state.remainingSec);
      if (state.remainingSec <= 60) {
        el.timerPill.classList.add("timer-danger");
      } else if (state.remainingSec <= 300) {
        el.timerPill.classList.add("timer-warning");
      }
    } else {
      el.timerDisplay.textContent = formatTime(state.elapsedSec);
    }
  }

  function startTimer() {
    stopTimer();
    updateTimerUI();
    timerInterval = setInterval(() => {
      if (!state || state.submitted) {
        stopTimer();
        return;
      }
      state.elapsedSec += 1;
      if (state.durationSec > 0) {
        state.remainingSec = Math.max(0, state.remainingSec - 1);
        updateTimerUI();
        if (state.remainingSec === 0) {
          stopTimer();
          submitExam(true);
          return;
        }
      } else {
        updateTimerUI();
      }
      if (state.elapsedSec % 5 === 0) {
        saveState();
      }
    }, 1000);
  }

  // ==================== Exam Rendering ====================
  function renderExamQuestion() {
    if (!state) return;
    const total = state.items.length;
    const item = state.items[state.currentIndex];
    const isPractice = state.mode === "practice";
    const answeredCount = state.items.filter((i) => i.selectedIndex !== null).length;
    const isFirst = state.currentIndex === 0;
    const isLast = state.currentIndex === total - 1;

    el.topProgressFill.style.width = `${(answeredCount / total) * 100}%`;
    el.qCounter.textContent = `Question ${state.currentIndex + 1} of ${total}`;
    el.qModePill.textContent = isPractice ? "Practice" : "Exam";
    el.questionText.textContent = item.question;

    el.btnFlagQuestion.classList.toggle("flagged", item.flagged);
    el.flagBtnText.textContent = item.flagged ? "Flagged" : "Flag";

    // Options
    el.optionsList.innerHTML = "";
    item.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", item.selectedIndex === idx ? "true" : "false");

      if (isPractice && item.selectedIndex !== null) {
        if (idx === item.correctIndex) {
          btn.classList.add("is-correct");
        } else if (idx === item.selectedIndex && idx !== item.correctIndex) {
          btn.classList.add("is-wrong");
        }
      } else if (item.selectedIndex === idx) {
        btn.classList.add("selected");
      }

      btn.innerHTML = `
        <span class="option-letter">${LETTERS[idx]}</span>
        <span class="option-content"></span>
      `;
      btn.querySelector(".option-content").textContent = optText;
      btn.addEventListener("click", () => selectOption(idx));
      el.optionsList.appendChild(btn);
    });

    // Practice Mode instant feedback
    if (isPractice && item.selectedIndex !== null) {
      const isCorrect = item.selectedIndex === item.correctIndex;
      el.practiceFeedback.classList.remove("hidden", "feedback-correct", "feedback-incorrect");
      el.practiceFeedback.classList.add(isCorrect ? "feedback-correct" : "feedback-incorrect");
      el.feedbackHeader.textContent = isCorrect
        ? `Correct · ${LETTERS[item.correctIndex]}`
        : `Incorrect · Answer is ${LETTERS[item.correctIndex]}`;
      el.feedbackExplanation.textContent = item.explanation;
    } else {
      el.practiceFeedback.classList.add("hidden");
    }

    // Desktop & Mobile Navigation Controls
    el.btnClearSelection.disabled = item.selectedIndex === null;
    el.btnPrev.disabled = isFirst;
    el.btnMobilePrev.disabled = isFirst;

    if (isLast) {
      el.btnNext.innerHTML = `Submit <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
      el.mobileNextLabel.textContent = "Submit";
    } else {
      el.btnNext.innerHTML = `Next <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
      el.mobileNextLabel.textContent = "Next";
    }

    renderNavigator();
  }

  function renderNavigator() {
    if (!state) return;
    const total = state.items.length;
    const answeredCount = state.items.filter((i) => i.selectedIndex !== null).length;
    const isPractice = state.mode === "practice";

    el.navAnsweredSummary.textContent = `${answeredCount} of ${total} answered`;
    el.mobileAnsweredCount.textContent = `${answeredCount} / ${total}`;

    el.navigatorGrid.innerHTML = "";
    state.items.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-num";
      btn.textContent = idx + 1;
      btn.title = `Question ${idx + 1}`;

      if (idx === state.currentIndex) {
        btn.classList.add("current");
      } else if (item.selectedIndex !== null) {
        if (isPractice) {
          btn.classList.add(item.selectedIndex === item.correctIndex ? "practice-correct" : "practice-wrong");
        } else {
          btn.classList.add("answered");
        }
      }
      if (item.flagged) {
        btn.classList.add("flagged");
      }

      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        saveState();
        renderExamQuestion();
        closeNavSheet();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      el.navigatorGrid.appendChild(btn);
    });
  }

  function goPrev() {
    if (state && state.currentIndex > 0) {
      state.currentIndex -= 1;
      saveState();
      renderExamQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goNextOrSubmit() {
    if (!state) return;
    if (state.currentIndex < state.items.length - 1) {
      state.currentIndex += 1;
      saveState();
      renderExamQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      openSubmitModal();
    }
  }

  function selectOption(optionIdx) {
    if (!state || state.submitted) return;
    state.items[state.currentIndex].selectedIndex = optionIdx;
    saveState();
    renderExamQuestion();
  }

  function clearSelection() {
    if (!state || state.submitted) return;
    state.items[state.currentIndex].selectedIndex = null;
    saveState();
    renderExamQuestion();
  }

  function toggleFlag() {
    if (!state || state.submitted) return;
    const item = state.items[state.currentIndex];
    item.flagged = !item.flagged;
    saveState();
    renderExamQuestion();
  }

  // ==================== Submit & Results ====================
  function openSubmitModal() {
    if (!state) return;
    closeNavSheet();
    const total = state.items.length;
    const answered = state.items.filter((i) => i.selectedIndex !== null).length;
    const unanswered = total - answered;
    const flagged = state.items.filter((i) => i.flagged).length;

    el.submitModalBody.textContent =
      unanswered > 0
        ? `You have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}. Submit anyway?`
        : "All questions answered. Ready to view your score and explanations?";

    el.submitModalStats.innerHTML = `
      <div class="modal-stat"><strong>${answered}</strong><span>Answered</span></div>
      <div class="modal-stat"><strong>${unanswered}</strong><span>Skipped</span></div>
      <div class="modal-stat"><strong>${flagged}</strong><span>Flagged</span></div>
    `;

    el.submitModal.classList.remove("hidden");
  }

  function closeSubmitModal() {
    el.submitModal.classList.add("hidden");
  }

  function submitExam(autoTimeout = false) {
    if (!state) return;
    stopTimer();
    closeSubmitModal();
    state.submitted = true;
    clearSavedState();

    const total = state.items.length;
    const maxMarks = total * EXAM_DATA.marksPerQuestion;
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    let flagged = 0;

    state.items.forEach((item) => {
      if (item.flagged) flagged += 1;
      if (item.selectedIndex === null) {
        unanswered += 1;
      } else if (item.selectedIndex === item.correctIndex) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    });

    const marks = correct * EXAM_DATA.marksPerQuestion;
    const pct = Math.round((correct / total) * 100);
    const grade = getGrade(pct);
    const passed = pct >= 50;

    el.resultsStatusBadge.textContent = autoTimeout
      ? "Time Up · Submitted"
      : passed
        ? "Passed"
        : "Needs Review";
    el.resultsStatusBadge.className = `results-badge ${passed ? "pass" : "fail"}`;
    el.resultsSubtitle.textContent = state.isRetrySubset
      ? `Focused Retry (${total} Question${total === 1 ? "" : "s"}) · ${EXAM_DATA.code}`
      : `${EXAM_DATA.code} · Emerging Technologies in Teaching & Learning`;

    const circumference = 2 * Math.PI * 52;
    el.scoreRingFill.className = `score-ring-fill ${passed ? "pass" : "fail"}`;
    el.scoreRingFill.style.strokeDashoffset = circumference;
    requestAnimationFrame(() => {
      el.scoreRingFill.style.strokeDashoffset = circumference * (1 - pct / 100);
    });

    el.resPercent.textContent = `${pct}%`;
    el.resGrade.textContent = `Grade ${grade}`;
    el.resMarks.textContent = `${marks} / ${maxMarks}`;
    el.resCorrect.textContent = correct;
    el.resIncorrect.textContent = incorrect;
    el.resUnanswered.textContent = unanswered;
    el.resTime.textContent = formatTime(state.elapsedSec);

    const missedCount = incorrect + unanswered;
    el.btnRetryIncorrect.classList.toggle("hidden", missedCount === 0);
    if (missedCount > 0) {
      el.btnRetryIncorrect.textContent = `Retry Missed (${missedCount})`;
    }

    el.countAll.textContent = total;
    el.countIncorrect.textContent = missedCount;
    el.countCorrect.textContent = correct;
    el.countFlagged.textContent = flagged;

    activeReviewFilter = "all";
    updateFilterTabUI();
    renderReviewList();
    showView("results");
  }

  function updateFilterTabUI() {
    el.reviewFilterTabs.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.filter === activeReviewFilter);
    });
  }

  function renderReviewList() {
    if (!state) return;
    const filtered = state.items
      .map((item, idx) => ({ item, num: idx + 1 }))
      .filter(({ item }) => {
        const isCorrect = item.selectedIndex === item.correctIndex;
        if (activeReviewFilter === "correct") return isCorrect;
        if (activeReviewFilter === "incorrect") return !isCorrect;
        if (activeReviewFilter === "flagged") return item.flagged;
        return true;
      });

    if (filtered.length === 0) {
      el.reviewList.innerHTML = `<div class="empty-review">No questions in this category.</div>`;
      return;
    }

    el.reviewList.innerHTML = "";
    filtered.forEach(({ item, num }) => {
      const isUnanswered = item.selectedIndex === null;
      const isCorrect = item.selectedIndex === item.correctIndex;

      const card = document.createElement("article");
      card.className = "review-item";

      const statusClass = isUnanswered ? "status-unanswered" : isCorrect ? "status-correct" : "status-incorrect";
      const statusText = isUnanswered ? "Skipped · 0/2" : isCorrect ? "Correct · +2" : "Incorrect · 0/2";

      const optionsHtml = item.options
        .map((opt, idx) => {
          let cls = "review-opt";
          let tag = "";
          if (idx === item.correctIndex) {
            cls += " opt-correct";
            tag = " ✓";
          } else if (idx === item.selectedIndex && idx !== item.correctIndex) {
            cls += " opt-wrong";
            tag = " ✕";
          }
          return `<div class="${cls}"><strong>${LETTERS[idx]}.</strong> <span>${escapeHtml(opt)}${tag}</span></div>`;
        })
        .join("");

      card.innerHTML = `
        <div class="review-item-head">
          <span class="review-qnum">Question ${num}${item.flagged ? " · Flagged" : ""}</span>
          <span class="review-status ${statusClass}">${statusText}</span>
        </div>
        <p class="review-qtext">${escapeHtml(item.question)}</p>
        <div class="review-options">${optionsHtml}</div>
        <div class="review-explanation"><strong>Explanation:</strong> ${escapeHtml(item.explanation)}</div>
      `;

      el.reviewList.appendChild(card);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ==================== Start Screen ====================
  function refreshResumeBanner() {
    const saved = loadSavedState();
    if (saved) {
      const answered = saved.items.filter((i) => i.selectedIndex !== null).length;
      const modeName = saved.mode === "practice" ? "Study Practice" : "Exam Simulation";
      el.resumeSummary.textContent = `${modeName} · ${answered} of ${saved.items.length} answered`;
      el.resumeBanner.classList.remove("hidden");
    } else {
      el.resumeBanner.classList.add("hidden");
    }
  }

  function beginSession(newState) {
    state = newState;
    saveState();
    el.caseStudyDrawer.classList.add("hidden");
    showView("exam");
    renderExamQuestion();
    startTimer();
  }

  // ==================== Event Listeners ====================
  function bindEvents() {
    el.btnThemeToggle.addEventListener("click", toggleTheme);

    // Segmented mode selector
    el.segments.forEach((seg) => {
      seg.addEventListener("click", () => {
        el.segments.forEach((s) => s.classList.remove("selected"));
        seg.classList.add("selected");
        const mode = seg.dataset.mode;
        el.modeCaption.textContent = MODE_CAPTIONS[mode];
        if (mode === "practice") {
          el.durationSelect.value = "0";
        } else if (el.durationSelect.value === "0") {
          el.durationSelect.value = "60";
        }
      });
    });

    el.btnStartExam.addEventListener("click", () => {
      const mode = document.querySelector('input[name="examMode"]:checked').value;
      const durationMinutes = parseInt(el.durationSelect.value, 10) || 0;
      const shuffleQuestions = el.chkShuffleQuestions.checked;
      const shuffleOptions = el.chkShuffleOptions.checked;

      clearSavedState();
      beginSession(buildSession({ mode, durationMinutes, shuffleQuestions, shuffleOptions }));
    });

    el.btnResumeExam.addEventListener("click", () => {
      const saved = loadSavedState();
      if (saved) beginSession(saved);
    });

    el.btnDiscardSaved.addEventListener("click", () => {
      clearSavedState();
      refreshResumeBanner();
    });

    el.btnToggleCaseStudy.addEventListener("click", () => {
      el.caseStudyDrawer.classList.toggle("hidden");
      if (!el.caseStudyDrawer.classList.contains("hidden")) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    el.btnCloseCaseStudy.addEventListener("click", () => {
      el.caseStudyDrawer.classList.add("hidden");
    });

    el.btnFlagQuestion.addEventListener("click", toggleFlag);
    el.btnClearSelection.addEventListener("click", clearSelection);

    el.btnPrev.addEventListener("click", goPrev);
    el.btnNext.addEventListener("click", goNextOrSubmit);
    el.btnMobilePrev.addEventListener("click", goPrev);
    el.btnMobileNext.addEventListener("click", goNextOrSubmit);

    el.btnMobileNavToggle.addEventListener("click", openNavSheet);
    el.btnCloseNavSheet.addEventListener("click", closeNavSheet);
    el.navSheetBackdrop.addEventListener("click", closeNavSheet);

    el.btnOpenSubmitModal.addEventListener("click", openSubmitModal);
    el.btnSidebarSubmit.addEventListener("click", openSubmitModal);
    el.btnCancelSubmit.addEventListener("click", closeSubmitModal);
    el.btnConfirmSubmit.addEventListener("click", () => submitExam(false));

    el.submitModal.addEventListener("click", (e) => {
      if (e.target === el.submitModal) closeSubmitModal();
    });

    el.btnBackToStart.addEventListener("click", () => {
      stopTimer();
      saveState();
      refreshResumeBanner();
      showView("start");
    });

    el.btnPrintResults.addEventListener("click", () => window.print());

    el.btnRetakeFull.addEventListener("click", () => {
      refreshResumeBanner();
      showView("start");
    });

    el.btnRetryIncorrect.addEventListener("click", () => {
      if (!state) return;
      const missedIds = state.items
        .filter((i) => i.selectedIndex !== i.correctIndex)
        .map((i) => i.id);
      if (missedIds.length === 0) return;

      beginSession(
        buildSession({
          mode: "practice",
          durationMinutes: 0,
          shuffleQuestions: false,
          shuffleOptions: false,
          subsetIds: missedIds,
        })
      );
    });

    el.reviewFilterTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".filter-tab");
      if (!tab) return;
      activeReviewFilter = tab.dataset.filter;
      updateFilterTabUI();
      renderReviewList();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.submitModal.classList.contains("hidden")) closeSubmitModal();
        if (el.navigatorPanel.classList.contains("mobile-open")) closeNavSheet();
        return;
      }
      if (!state || state.submitted || el.examView.classList.contains("hidden")) return;
      if (!el.submitModal.classList.contains("hidden")) return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;

      const key = e.key.toLowerCase();
      if (key === "a" || key === "1") selectOption(0);
      else if (key === "b" || key === "2") selectOption(1);
      else if (key === "c" || key === "3") selectOption(2);
      else if (key === "d" || key === "4") selectOption(3);
      else if (e.key === "ArrowRight") {
        if (state.currentIndex < state.items.length - 1) goNextOrSubmit();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (key === "f") {
        toggleFlag();
      } else if (key === "s") {
        el.caseStudyDrawer.classList.toggle("hidden");
      }
    });
  }

  // ==================== Init ====================
  initTheme();
  renderCaseStudyContent();
  refreshResumeBanner();
  bindEvents();
  showView("start");
})();
