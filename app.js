(() => {
  const STORAGE_CUSTOM_KEY = "ut_exam_custom_questions_v1";
  const STORAGE_SCORES_KEY = "ut_exam_best_scores_v1";
  const STORAGE_SEEN_KEY = "ut_exam_seen_questions_v1";
  const LETTERS = ["A", "B", "C", "D", "E"];

  const state = {
    mode: "practice", // "practice" | "exam"
    sessionSize: 20, // 10 | 20 | 50
    currentCourse: null,
    currentIndex: 0,
    answers: {},
    checkedEssay: {},
    flagged: {},
    timerSeconds: 0,
    timerId: null,
    mobileNavOpen: false
  };

  const els = {
    homeView: document.getElementById("homeView"),
    examView: document.getElementById("examView"),
    resultView: document.getElementById("resultView"),
    courseGrid: document.getElementById("courseGrid"),
    modeSelector: document.getElementById("modeSelector"),
    sizeSelector: document.getElementById("sizeSelector"),
    btnBackHome: document.getElementById("btnBackHome"),
    brandHome: document.getElementById("brandHome"),
    examCourseCode: document.getElementById("examCourseCode"),
    examCourseTitle: document.getElementById("examCourseTitle"),
    examModeBadge: document.getElementById("examModeBadge"),
    examTimer: document.getElementById("examTimer"),
    btnFinishExam: document.getElementById("btnFinishExam"),
    btnMobileNavToggle: document.getElementById("btnMobileNavToggle"),
    mobileNavSummary: document.getElementById("mobileNavSummary"),
    navSidebar: document.getElementById("navSidebar"),
    sidebarProgress: document.getElementById("sidebarProgress"),
    questionCounter: document.getElementById("questionCounter"),
    btnFlagQuestion: document.getElementById("btnFlagQuestion"),
    questionText: document.getElementById("questionText"),
    pgOptionsContainer: document.getElementById("pgOptionsContainer"),
    essayContainer: document.getElementById("essayContainer"),
    essayInput: document.getElementById("essayInput"),
    essayWordCount: document.getElementById("essayWordCount"),
    btnCheckEssay: document.getElementById("btnCheckEssay"),
    feedbackBox: document.getElementById("feedbackBox"),
    btnPrevQ: document.getElementById("btnPrevQ"),
    btnNextQ: document.getElementById("btnNextQ"),
    questionGrid: document.getElementById("questionGrid"),
    resultCourseCode: document.getElementById("resultCourseCode"),
    resultCourseName: document.getElementById("resultCourseName"),
    resultScore: document.getElementById("resultScore"),
    statCorrect: document.getElementById("statCorrect"),
    statWrong: document.getElementById("statWrong"),
    statUnanswered: document.getElementById("statUnanswered"),
    resultMessage: document.getElementById("resultMessage"),
    reviewList: document.getElementById("reviewList"),
    btnRetryExam: document.getElementById("btnRetryExam"),
    btnResultHome: document.getElementById("btnResultHome"),
    importModal: document.getElementById("importModal"),
    btnImportModal: document.getElementById("btnImportModal"),
    btnCloseModal: document.getElementById("btnCloseModal"),
    importCourseSelect: document.getElementById("importCourseSelect"),
    importJsonInput: document.getElementById("importJsonInput"),
    importStatus: document.getElementById("importStatus"),
    btnSaveImport: document.getElementById("btnSaveImport"),
    btnResetCustom: document.getElementById("btnResetCustom")
  };

  function readJsonStorage(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
    } catch {
      return fallback;
    }
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shufflePgOptions(q) {
    if (!Array.isArray(q.options)) return q;
    const tagged = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex
    }));
    const mixed = shuffleArray(tagged);
    return {
      ...q,
      options: mixed.map((item) => item.text),
      correctIndex: mixed.findIndex((item) => item.isCorrect)
    };
  }

  function getCustomQuestions() {
    return readJsonStorage(STORAGE_CUSTOM_KEY, {});
  }

  function getBestScores() {
    return readJsonStorage(STORAGE_SCORES_KEY, {});
  }

  function getSeenMap() {
    return readJsonStorage(STORAGE_SEEN_KEY, {});
  }

  function markQuestionsSeen(courseId, questionIds) {
    const seenMap = getSeenMap();
    const existing = new Set(seenMap[courseId] || []);
    questionIds.forEach((id) => existing.add(id));
    seenMap[courseId] = Array.from(existing);
    localStorage.setItem(STORAGE_SEEN_KEY, JSON.stringify(seenMap));
  }

  function resetSeenForCourse(courseId) {
    const seenMap = getSeenMap();
    delete seenMap[courseId];
    localStorage.setItem(STORAGE_SEEN_KEY, JSON.stringify(seenMap));
  }

  function saveBestScore(courseId, score) {
    const scores = getBestScores();
    if (scores[courseId] === undefined || score > scores[courseId]) {
      scores[courseId] = score;
      localStorage.setItem(STORAGE_SCORES_KEY, JSON.stringify(scores));
    }
  }

  function getMergedCourses() {
    const custom = getCustomQuestions();
    return window.EXAM_DATA.courses.map((course) => {
      const extra = Array.isArray(custom[course.id]) ? custom[course.id] : [];
      return {
        ...course,
        questions: [...course.questions, ...extra]
      };
    });
  }

  // Memilih soal baru/belum pernah dikerjakan terlebih dahulu secara acak
  function buildSessionQuestions(course, requestedCount) {
    const allPool = course.questions;
    const count = Math.min(requestedCount, allPool.length);
    const seenMap = getSeenMap();
    const seenSet = new Set(seenMap[course.id] || []);

    let unseen = allPool.filter((q) => !seenSet.has(q.id));
    let seen = allPool.filter((q) => seenSet.has(q.id));

    // Jika semua soal sudah pernah dikerjakan, reset siklus agar tetap terasa segar
    if (unseen.length === 0) {
      resetSeenForCourse(course.id);
      unseen = [...allPool];
      seen = [];
    }

    // Prioritaskan soal custom terbaru + soal yang belum dilihat, lalu acak
    const customFresh = shuffleArray(unseen.filter((q) => String(q.id).startsWith("custom-")));
    const bankFresh = shuffleArray(unseen.filter((q) => !String(q.id).startsWith("custom-")));
    const recycled = shuffleArray(seen);

    const ordered = [...customFresh, ...bankFresh, ...recycled].slice(0, count);

    return ordered.map((q) => (course.type === "pg" ? shufflePgOptions(q) : { ...q }));
  }

  function showView(viewName) {
    els.homeView.classList.toggle("hidden", viewName !== "home");
    els.examView.classList.toggle("hidden", viewName !== "exam");
    els.resultView.classList.toggle("hidden", viewName !== "result");
    els.btnBackHome.classList.toggle("hidden", viewName === "home");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (viewName === "home") {
      stopTimer();
      renderCourses();
    }
  }

  function renderCourses() {
    const courses = getMergedCourses();
    const bestScores = getBestScores();
    const seenMap = getSeenMap();
    els.courseGrid.innerHTML = "";

    courses.forEach((course) => {
      const card = document.createElement("div");
      card.className = "course-card";
      const best = bestScores[course.id];
      const seenCount = Math.min(
        (seenMap[course.id] || []).length,
        course.questions.length
      );
      const typeClass = course.type === "essay" ? "pill-essay" : "pill-blue";
      const sessionCount = Math.min(state.sessionSize, course.questions.length);

      card.innerHTML = `
        <div>
          <div class="course-badges">
            <span class="pill">${course.code}</span>
            <span class="pill ${typeClass}">${course.typeLabel}</span>
          </div>
          <h3>${course.name}</h3>
          <p>${course.description}</p>
        </div>
        <div class="course-footer">
          <div class="course-stats">
            <span>Bank: <strong>${course.questions.length} Soal</strong></span>
            <span>Terlihat: <strong>${seenCount}/${course.questions.length}</strong></span>
            <span>Terbaik: <strong>${best !== undefined ? best + "/100" : "-"}</strong></span>
          </div>
          <button type="button" class="btn btn-primary btn-block" data-start="${course.id}">
            Mulai ${state.mode === "practice" ? "Latihan" : "Ujian"} (${sessionCount} Soal Acak)
          </button>
        </div>
      `;
      card.querySelector("[data-start]").addEventListener("click", () => startCourse(course.id));
      els.courseGrid.appendChild(card);
    });
  }

  function startCourse(courseId) {
    const rawCourse = getMergedCourses().find((c) => c.id === courseId);
    if (!rawCourse) return;

    const sessionQuestions = buildSessionQuestions(rawCourse, state.sessionSize);
    const ratio = sessionQuestions.length / Math.max(1, rawCourse.questions.length);
    const scaledMinutes = Math.max(10, Math.round(rawCourse.durationMinutes * ratio));

    state.currentCourse = {
      ...rawCourse,
      questions: sessionQuestions,
      sessionDurationMinutes: scaledMinutes
    };
    state.currentIndex = 0;
    state.answers = {};
    state.checkedEssay = {};
    state.flagged = {};
    state.mobileNavOpen = false;
    els.navSidebar.classList.remove("open");

    els.examCourseCode.textContent = `${rawCourse.code} • ${rawCourse.typeLabel}`;
    els.examCourseTitle.textContent = rawCourse.name;
    els.examModeBadge.textContent =
      state.mode === "practice" ? "Latihan" : "Ujian";

    if (state.mode === "exam") {
      state.timerSeconds = scaledMinutes * 60;
      els.examTimer.classList.remove("hidden");
      startTimer();
    } else {
      els.examTimer.classList.add("hidden");
      stopTimer();
    }

    showView("exam");
    renderCurrentQuestion();
  }

  function startTimer() {
    stopTimer();
    updateTimerDisplay();
    state.timerId = setInterval(() => {
      state.timerSeconds -= 1;
      updateTimerDisplay();
      if (state.timerSeconds <= 0) {
        stopTimer();
        finishExam();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const mins = Math.floor(Math.max(0, state.timerSeconds) / 60);
    const secs = Math.max(0, state.timerSeconds) % 60;
    els.examTimer.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function evaluateEssay(question, answerText) {
    const clean = (answerText || "").toLowerCase().trim();
    const keywords = question.keywords || [];
    const hit = [];
    const miss = [];

    keywords.forEach((kw) => {
      if (clean.includes(kw.toLowerCase())) {
        hit.push(kw);
      } else {
        miss.push(kw);
      }
    });

    if (!clean) {
      return { status: "empty", score: 0, hit, miss };
    }
    const ratio = keywords.length ? hit.length / keywords.length : 1;
    const minReq = question.minKeywords || Math.ceil(keywords.length / 2);
    const score = Math.round(ratio * 100);
    const status = hit.length >= minReq ? "ok" : hit.length > 0 ? "partial" : "bad";
    return { status, score, hit, miss };
  }

  function getAnsweredCount() {
    const course = state.currentCourse;
    if (!course) return 0;
    return course.questions.filter((q) => {
      if (course.type === "pg") return state.answers[q.id] !== undefined;
      return (state.answers[q.id] || "").trim().length > 0;
    }).length;
  }

  function renderCurrentQuestion() {
    const course = state.currentCourse;
    const q = course.questions[state.currentIndex];
    const total = course.questions.length;

    els.questionCounter.textContent = `Soal ${state.currentIndex + 1} dari ${total}`;
    els.questionText.textContent = q.question;

    const answeredCount = getAnsweredCount();
    els.sidebarProgress.textContent = `${answeredCount}/${total} terjawab`;
    els.mobileNavSummary.textContent = `${state.currentIndex + 1} / ${total} (${answeredCount} terjawab) ${state.mobileNavOpen ? "▴" : "▾"}`;

    const isFlagged = !!state.flagged[q.id];
    els.btnFlagQuestion.classList.toggle("flagged", isFlagged);
    els.btnFlagQuestion.textContent = isFlagged ? "Ditandai Ragu" : "Tandai Ragu";

    els.btnPrevQ.disabled = state.currentIndex === 0;
    els.btnNextQ.textContent =
      state.currentIndex === total - 1 ? "Selesai & Nilai" : "Selanjutnya →";

    els.feedbackBox.className = "feedback-box hidden";
    els.feedbackBox.innerHTML = "";

    if (course.type === "pg") {
      els.pgOptionsContainer.classList.remove("hidden");
      els.essayContainer.classList.add("hidden");
      renderPgOptions(q);
    } else {
      els.pgOptionsContainer.classList.add("hidden");
      els.essayContainer.classList.remove("hidden");
      renderEssayInput(q);
    }

    renderQuestionGrid();
  }

  function renderPgOptions(q) {
    const selected = state.answers[q.id];
    const isPracticeAnswered = state.mode === "practice" && selected !== undefined;
    els.pgOptionsContainer.innerHTML = "";

    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      if (isPracticeAnswered) {
        if (idx === q.correctIndex) {
          btn.classList.add("correct");
        } else if (idx === selected) {
          btn.classList.add("wrong");
        }
        btn.disabled = true;
      } else if (selected === idx) {
        btn.classList.add("selected");
      }

      btn.innerHTML = `
        <span class="option-key">${LETTERS[idx]}</span>
        <span>${optText}</span>
      `;

      btn.addEventListener("click", () => {
        state.answers[q.id] = idx;
        renderCurrentQuestion();
      });

      els.pgOptionsContainer.appendChild(btn);
    });

    if (isPracticeAnswered) {
      const isRight = selected === q.correctIndex;
      els.feedbackBox.className = `feedback-box ${isRight ? "ok" : "bad"}`;
      els.feedbackBox.innerHTML = `
        <div class="feedback-title">
          ${isRight ? "✔ Jawaban Anda Benar!" : `✘ Jawaban Kurang Tepat (Kunci: ${LETTERS[q.correctIndex]})`}
        </div>
        <div>${q.explanation || ""}</div>
      `;
    }
  }

  function renderEssayInput(q) {
    const currentText = state.answers[q.id] || "";
    els.essayInput.value = currentText;
    updateEssayWordCount(currentText);

    els.btnCheckEssay.classList.toggle("hidden", state.mode !== "practice");

    if (state.mode === "practice" && state.checkedEssay[q.id]) {
      const evalRes = evaluateEssay(q, currentText);
      const boxClass = evalRes.status === "ok" ? "ok" : evalRes.status === "partial" ? "partial" : "bad";
      const titleMap = {
        ok: `✔ Jawaban Baik (Kecocokan Konsep: ${evalRes.score}%)`,
        partial: `⚠ Jawaban Perlu Dilengkapi (Kecocokan Konsep: ${evalRes.score}%)`,
        bad: `✘ Konsep Kunci Belum Terpenuhi (${evalRes.score}%)`,
        empty: "✘ Anda belum mengisi jawaban."
      };

      const chipsHtml = [
        ...evalRes.hit.map((k) => `<span class="kw-chip kw-hit">✓ ${k}</span>`),
        ...evalRes.miss.map((k) => `<span class="kw-chip kw-miss">✕ ${k}</span>`)
      ].join("");

      els.feedbackBox.className = `feedback-box ${boxClass}`;
      els.feedbackBox.innerHTML = `
        <div class="feedback-title">${titleMap[evalRes.status]}</div>
        <div>${q.explanation || ""}</div>
        <div class="keyword-chips">${chipsHtml}</div>
        <div class="sample-answer">
          <strong>Contoh Jawaban Ideal:</strong><br/>
          ${q.sampleAnswer || "-"}
        </div>
      `;
    }
  }

  function updateEssayWordCount(text) {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    els.essayWordCount.textContent = `${words} kata`;
  }

  function renderQuestionGrid() {
    const course = state.currentCourse;
    els.questionGrid.innerHTML = "";

    course.questions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-num-btn";
      btn.textContent = idx + 1;

      if (idx === state.currentIndex) btn.classList.add("current");

      if (state.flagged[q.id]) {
        btn.classList.add("flagged");
      } else if (course.type === "pg") {
        const ans = state.answers[q.id];
        if (ans !== undefined) {
          if (state.mode === "practice") {
            btn.classList.add(ans === q.correctIndex ? "correct" : "wrong");
          } else {
            btn.classList.add("answered");
          }
        }
      } else {
        const ans = (state.answers[q.id] || "").trim();
        if (state.mode === "practice" && state.checkedEssay[q.id]) {
          const ev = evaluateEssay(q, ans);
          btn.classList.add(ev.status === "ok" ? "correct" : "wrong");
        } else if (ans.length > 0) {
          btn.classList.add("answered");
        }
      }

      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        state.mobileNavOpen = false;
        els.navSidebar.classList.remove("open");
        renderCurrentQuestion();
      });

      els.questionGrid.appendChild(btn);
    });
  }

  function finishExam() {
    stopTimer();
    const course = state.currentCourse;
    const total = course.questions.length;
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;
    let totalScorePoints = 0;

    // Tandai soal sesi ini sebagai sudah dikerjakan agar saat latihan ulang mendapat soal berbeda
    markQuestionsSeen(
      course.id,
      course.questions.map((q) => q.id)
    );

    els.reviewList.innerHTML = "";

    course.questions.forEach((q, idx) => {
      const reviewCard = document.createElement("div");

      if (course.type === "pg") {
        const ans = state.answers[q.id];
        if (ans === undefined) {
          unansweredCount += 1;
          reviewCard.className = "review-item bad";
          reviewCard.innerHTML = `
            <strong>Soal ${idx + 1}:</strong> ${q.question}
            <p><strong>Jawaban Anda:</strong> <em>Tidak dijawab</em><br/>
            <strong>Kunci:</strong> ${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}</p>
            <p>${q.explanation || ""}</p>
          `;
        } else if (ans === q.correctIndex) {
          correctCount += 1;
          totalScorePoints += 100;
          reviewCard.className = "review-item ok";
          reviewCard.innerHTML = `
            <strong>Soal ${idx + 1} (Benar):</strong> ${q.question}
            <p><strong>Jawaban Anda:</strong> ${LETTERS[ans]}. ${q.options[ans]}</p>
            <p>${q.explanation || ""}</p>
          `;
        } else {
          wrongCount += 1;
          reviewCard.className = "review-item bad";
          reviewCard.innerHTML = `
            <strong>Soal ${idx + 1} (Salah):</strong> ${q.question}
            <p><strong>Jawaban Anda:</strong> ${LETTERS[ans]}. ${q.options[ans]}<br/>
            <strong>Kunci Jawaban:</strong> ${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}</p>
            <p>${q.explanation || ""}</p>
          `;
        }
      } else {
        const ans = (state.answers[q.id] || "").trim();
        const ev = evaluateEssay(q, ans);
        totalScorePoints += ev.score;

        if (!ans) {
          unansweredCount += 1;
        } else if (ev.status === "ok") {
          correctCount += 1;
        } else {
          wrongCount += 1;
        }

        const cls = ev.status === "ok" ? "ok" : ev.status === "partial" ? "partial" : "bad";
        reviewCard.className = `review-item ${cls}`;
        reviewCard.innerHTML = `
          <strong>Soal ${idx + 1} (Kecocokan Konsep ${ev.score}%):</strong> ${q.question}
          <p><strong>Jawaban Anda:</strong><br/>${ans ? ans.replace(/\n/g, "<br/>") : "<em>Tidak dijawab</em>"}</p>
          <p><strong>Contoh Jawaban Ideal:</strong><br/>${q.sampleAnswer || "-"}</p>
          <p><em>${q.explanation || ""}</em></p>
        `;
      }

      els.reviewList.appendChild(reviewCard);
    });

    const finalScore = total ? Math.round(totalScorePoints / total) : 0;
    saveBestScore(course.id, finalScore);

    els.resultCourseCode.textContent = `${course.code} • ${course.typeLabel}`;
    els.resultCourseName.textContent = course.name;
    els.resultScore.textContent = finalScore;
    els.statCorrect.textContent = correctCount;
    els.statWrong.textContent = wrongCount;
    els.statUnanswered.textContent = unansweredCount;

    if (finalScore >= 80) {
      els.resultMessage.textContent = "Luar biasa! Pemahaman Anda sangat siap menghadapi ujian UT. Klik Latihan Ulang untuk mencoba paket soal acak berikutnya.";
    } else if (finalScore >= 60) {
      els.resultMessage.textContent = "Cukup baik! Pelajari pembahasan di bawah lalu klik Latihan Ulang untuk berlatih soal-soal baru.";
    } else {
      els.resultMessage.textContent = "Perlu latihan lebih lanjut. Pelajari pembahasan di bawah dan coba sesi soal acak berikutnya.";
    }

    showView("result");
  }

  // Event Listeners
  els.modeSelector.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      els.modeSelector.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.mode = btn.dataset.mode;
      renderCourses();
    });
  });

  els.sizeSelector.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      els.sizeSelector.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.sessionSize = Number(btn.dataset.size) || 20;
      renderCourses();
    });
  });

  els.btnMobileNavToggle.addEventListener("click", () => {
    state.mobileNavOpen = !state.mobileNavOpen;
    els.navSidebar.classList.toggle("open", state.mobileNavOpen);
    renderCurrentQuestion();
  });

  els.btnBackHome.addEventListener("click", () => showView("home"));
  els.brandHome.addEventListener("click", () => showView("home"));
  els.btnResultHome.addEventListener("click", () => showView("home"));
  els.btnRetryExam.addEventListener("click", () => {
    if (state.currentCourse) startCourse(state.currentCourse.id);
  });

  els.btnFlagQuestion.addEventListener("click", () => {
    const q = state.currentCourse.questions[state.currentIndex];
    state.flagged[q.id] = !state.flagged[q.id];
    renderCurrentQuestion();
  });

  els.essayInput.addEventListener("input", (e) => {
    const q = state.currentCourse.questions[state.currentIndex];
    state.answers[q.id] = e.target.value;
    updateEssayWordCount(e.target.value);
    const total = state.currentCourse.questions.length;
    const answeredCount = getAnsweredCount();
    els.sidebarProgress.textContent = `${answeredCount}/${total} terjawab`;
    renderQuestionGrid();
  });

  els.btnCheckEssay.addEventListener("click", () => {
    const q = state.currentCourse.questions[state.currentIndex];
    state.checkedEssay[q.id] = true;
    renderCurrentQuestion();
  });

  els.btnPrevQ.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderCurrentQuestion();
    }
  });

  els.btnNextQ.addEventListener("click", () => {
    const total = state.currentCourse.questions.length;
    if (state.currentIndex < total - 1) {
      state.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      finishExam();
    }
  });

  els.btnFinishExam.addEventListener("click", finishExam);

  // Modal Import Soal
  function openImportModal() {
    els.importCourseSelect.innerHTML = window.EXAM_DATA.courses
      .map((c) => `<option value="${c.id}">${c.code} - ${c.name} (${c.typeLabel})</option>`)
      .join("");
    els.importStatus.textContent = "";
    els.importModal.classList.remove("hidden");
  }

  els.btnImportModal.addEventListener("click", openImportModal);
  els.btnCloseModal.addEventListener("click", () => els.importModal.classList.add("hidden"));

  els.btnSaveImport.addEventListener("click", () => {
    const courseId = els.importCourseSelect.value;
    try {
      const parsed = JSON.parse(els.importJsonInput.value);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error("Format harus berupa array JSON yang tidak kosong.");
      }
      const custom = getCustomQuestions();
      const normalized = parsed.map((item, i) => ({
        id: item.id || `custom-${Date.now()}-${i}`,
        ...item
      }));
      custom[courseId] = [...(custom[courseId] || []), ...normalized];
      localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(custom));
      els.importStatus.style.color = "#15803d";
      els.importStatus.textContent = `Berhasil menambahkan ${normalized.length} soal baru!`;
      els.importJsonInput.value = "";
      renderCourses();
    } catch (err) {
      els.importStatus.style.color = "#b91c1c";
      els.importStatus.textContent = `Gagal: ${err.message}`;
    }
  });

  els.btnResetCustom.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_CUSTOM_KEY);
    els.importStatus.style.color = "#1d4ed8";
    els.importStatus.textContent = "Semua soal tambahan berhasil direset.";
    renderCourses();
  });

  renderCourses();
})();
