(() => {
  const menuToggle = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#primary-nav");

  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    menuToggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    nav.classList.toggle("nav-open", !open);
  });
  nav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("nav-open");
  });

  const slides = [...document.querySelectorAll("[data-slide]")];
  const dots = [...document.querySelectorAll("[data-slide-to]")];
  const caption = document.querySelector("#slide-caption");
  const pauseButton = document.querySelector("#carousel-pause");
  const captions = [
    "College entrance · Government P.G. College, Jind",
    "Campus events · Student community",
    "Sports and activities · Beyond the classroom",
    "College office · Here to help",
  ];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeSlide = 0;
  let timer = 0;
  let paused = reduceMotion;

  function showSlide(index) {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === activeSlide;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      slide.inert = !active;
    });
    dots.forEach((dot, i) => {
      const active = i === activeSlide;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-current", String(active));
    });
    caption.textContent = captions[activeSlide];
  }

  function stopRotation() {
    if (timer) window.clearInterval(timer);
    timer = 0;
  }
  function startRotation() {
    stopRotation();
    if (paused || reduceMotion || document.hidden) return;
    timer = window.setInterval(() => showSlide(activeSlide + 1), 6500);
  }
  function setPaused(value) {
    paused = value;
    pauseButton.textContent = paused ? "▶" : "Ⅱ";
    pauseButton.setAttribute("aria-label", paused ? "Resume banner rotation" : "Pause banner rotation");
    pauseButton.title = paused ? "Resume banner rotation" : "Pause banner rotation";
    if (paused) stopRotation(); else startRotation();
  }

  document.querySelector("[data-carousel='previous']").addEventListener("click", () => {
    showSlide(activeSlide - 1);
    startRotation();
  });
  document.querySelector("[data-carousel='next']").addEventListener("click", () => {
    showSlide(activeSlide + 1);
    startRotation();
  });
  dots.forEach((dot) => dot.addEventListener("click", () => {
    showSlide(Number(dot.dataset.slideTo));
    startRotation();
  }));
  pauseButton.addEventListener("click", () => setPaused(!paused));
  const carousel = document.querySelector(".hero-carousel");
  carousel.addEventListener("mouseenter", stopRotation);
  carousel.addEventListener("mouseleave", startRotation);
  carousel.addEventListener("focusin", stopRotation);
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) startRotation();
  });
  document.addEventListener("visibilitychange", startRotation);
  startRotation();

  const quickSuggestions = [
    "How do I apply for admission?",
    "Which courses are available?",
    "How can I contact the college?",
  ];
  const localFaqs = [
    {
      label: "Admissions & registration",
      keywords: ["admission", "admissions", "apply", "application", "eligibility", "deadline", "registration", "enrol", "enroll", "intake"],
      answer: "Admission dates, eligibility, and required documents can change by programme and session. Check the latest notice on the official college website or contact Government P.G. College, Jind at 01681-249580 or gc_jind@yahoo.co.in.",
      suggestions: ["Which courses are available?", "How do I ask about scholarships?", "How can I contact the college?"],
    },
    {
      label: "Courses & departments",
      keywords: ["course", "courses", "programme", "programmes", "program", "programs", "subject", "subjects", "degree", "department", "departments", "faculty", "study"],
      answer: "For the current course and subject list, please check the college prospectus or contact the college office. Programme availability may change by academic session. College email: gc_jind@yahoo.co.in · Phone: 01681-249580.",
      suggestions: ["How do I apply for admission?", "Where do I ask about exams?", "How can I contact the college?"],
    },
    {
      label: "Fees & scholarships",
      keywords: ["fee", "fees", "tuition", "cost", "costs", "payment", "scholarship", "scholarships", "financial aid", "grant", "scheme", "waiver"],
      answer: "Fee amounts and scholarship eligibility depend on the current course and government scheme. Ask the college office for the latest fee notice and scholarship deadlines: 01681-249580 · gc_jind@yahoo.co.in. This helpdesk does not quote unverified amounts.",
      suggestions: ["How do I apply for admission?", "Which courses are available?", "How can I contact the college?"],
    },
    {
      label: "Examinations & results",
      keywords: ["exam", "exams", "examination", "examinations", "result", "results", "recheck", "revaluation", "admit card", "date sheet", "timetable"],
      answer: "For examination forms, date sheets, admit cards, and results, contact the college examination office. Government P.G. College, Jind is listed as affiliated with Chaudhary Ranbir Singh University, Jind. Confirm current notices with the college at 01681-249580.",
      suggestions: ["How do I ask for a certificate?", "How can I contact the college?", "Which courses are available?"],
    },
    {
      label: "Certificates & documents",
      keywords: ["certificate", "certificates", "document", "documents", "transcript", "migration", "character", "bonafide", "noc", "marksheet", "marksheets"],
      answer: "For transcripts, migration, character, bonafide, or other certificates, ask the college office which application form, identification, and fee are currently required. Phone: 01681-249580 · Email: gc_jind@yahoo.co.in.",
      suggestions: ["Where do I ask about exams?", "How do I apply for admission?", "How can I contact the college?"],
    },
    {
      label: "Faculty & departments",
      keywords: ["faculty", "professor", "teacher", "lecturer", "staff", "hod", "academic guidance"],
      answer: "For a current faculty directory, department contact, or academic guidance, please contact the college office. Staff information can change, so this demo does not display an unverified directory. Phone: 01681-249580 · Email: gc_jind@yahoo.co.in.",
      suggestions: ["Which courses are available?", "How do I apply for admission?", "How can I contact the college?"],
    },
    {
      label: "Campus facilities & student life",
      keywords: ["campus", "facility", "facilities", "library", "lab", "laboratory", "sports", "event", "activities", "student life", "visit", "tour", "hostel", "transport"],
      answer: "The photos on this page show the college entrance, campus activities, and sports. For current facility access, campus visits, hostel, or transport information, please confirm with the college office at 01681-249580.",
      suggestions: ["How do I apply for admission?", "How can I contact the college?", "Where do I ask about exams?"],
    },
    {
      label: "Contact the college office",
      keywords: ["contact", "phone", "telephone", "email", "address", "location", "directions", "office", "reach", "call", "where is the college", "where is college", "where are you located", "located", "map"],
      answer: "Government P.G. College, Jind\nPhone: 01681-249580\nEmail: gc_jind@yahoo.co.in\nAddress: Gohana Road, Housing Board Colony, Shiv Colony, Jind, Haryana 126102.",
      suggestions: ["How do I apply for admission?", "Where do I ask about exams?", "How do I ask for a certificate?"],
    },
    {
      label: "Office hours & working days",
      keywords: ["hours", "timings", "timing", "opening hours", "working days", "open today", "office hours"],
      answer: "Current office hours and working days are not verified in this guide. Please call Government P.G. College, Jind at 01681-249580 or email gc_jind@yahoo.co.in before visiting.",
      suggestions: ["How can I contact the college?", "Where is the college?", "How do I apply for admission?"],
    },
    {
      label: "College profile & affiliation",
      keywords: ["about", "history", "established", "founded", "affiliation", "affiliated", "university", "crsu", "institution"],
      answer: "Government P.G. College, Jind was established in 1960 and is affiliated with Chaudhary Ranbir Singh University (CRSU), Jind. For current academic notices, please confirm with the college office.",
      suggestions: ["How do I apply for admission?", "Where is the college?", "How can I contact the college?"],
    },
  ];

  const chatForm = document.querySelector("#chat-form");
  const chatInput = document.querySelector("#chat-input");
  const messages = document.querySelector("#chat-messages");
  const chatStatus = document.querySelector("#chat-status");
  function setAssistantMode(mode) {
    if (!chatStatus) return;
    chatStatus.dataset.mode = mode;
    chatStatus.textContent = mode === "ai"
      ? "AI brain · verified college context"
      : "College knowledge guide";
  }
  if (chatStatus && window.location.protocol !== "file:") {
    fetch("/health").then((response) => response.json()).then((data) => {
      setAssistantMode(data.assistant_mode === "ai" ? "ai" : "knowledge");
    }).catch(() => setAssistantMode("knowledge"));
  }


  const suggestions = document.querySelector("#suggestions");
  const sendButton = chatForm.querySelector("button[type='submit']");
  let waitingForReply = false;

  function answerLocally(question) {
    const raw = question.toLowerCase().trim();
    if (/^(hi|hello|hey|namaste|greetings|good morning|good afternoon|good evening)\b/.test(raw)) {
      return { answer: "Hello! I’m College Brain for Government P.G. College, Jind. Ask about admissions, courses, fees, exams, facilities, or college contacts.", suggestions: quickSuggestions };
    }
    const normalized = " " + raw.replace(/[^a-z0-9]+/g, " ").trim() + " ";
    const ranked = localFaqs
      .map((faq) => ({ faq, score: faq.keywords.filter((word) => normalized.includes(" " + word + " ")).length }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);
    if (!ranked.length) {
      return { answer: "I can help route questions about admissions, courses, fees, scholarships, exams, certificates, faculty, campus facilities, and college contacts. Choose a helpdesk type or contact the college office directly.", suggestions: quickSuggestions };
    }
    const best = ranked.filter((item) => item.score === ranked[0].score);
    if (best.length > 1) {
      return { answer: "Your question could fit more than one helpdesk. Which topic should I start with?", suggestions: best.slice(0, 3).map((item) => item.faq.label) };
    }
    return { answer: best[0].faq.answer, suggestions: best[0].faq.suggestions };
  }

  function addMessage(text, role) {
    const row = document.createElement("div");
    row.className = "message-row " + (role === "user" ? "user-row" : "assistant-row");
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = role === "user" ? "You" : "GC";
    const stack = document.createElement("div");
    stack.className = "message-stack";
    const sender = document.createElement("span");
    sender.className = "message-sender";
    sender.textContent = role === "user" ? "You" : "College Helpdesk";
    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.textContent = text;
    stack.append(sender, bubble);
    if (role === "user") row.append(stack, avatar); else row.append(avatar, stack);
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;
    return row;
  }

  function setSuggestions(items) {
    suggestions.replaceChildren();
    items.forEach((text) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "suggestion-chip";
      chip.textContent = text;
      suggestions.append(chip);
    });
  }

  function showTyping() {
    const row = document.createElement("div");
    row.className = "message-row assistant-row typing-row";
    row.setAttribute("aria-label", "Helpdesk is typing");
    row.innerHTML = '<span class="message-avatar" aria-hidden="true">GC</span><div class="message-stack"><div class="message-bubble typing-bubble" aria-hidden="true"><span></span><span></span><span></span></div></div>';
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;
    return row;
  }

  function setBusy(busy) {
    waitingForReply = busy;
    chatInput.disabled = busy;
    sendButton.disabled = busy;
    chatInput.placeholder = busy ? "One moment..." : "Type your question...";
  }

  async function sendQuestion(rawQuestion) {
    const question = rawQuestion.trim();
    if (!question || waitingForReply) return;
    chatInput.value = "";
    addMessage(question, "user");
    setSuggestions([]);
    setBusy(true);
    const typing = showTyping();
    try {
      let result;
      if (window.location.protocol !== "file:") {
        try {
          const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: question }) });
          const data = await response.json();
          if (response.ok) result = data;
        } catch (error) {
          result = null;
        }
      }
      if (!result) result = answerLocally(question);
      if (result.mode) setAssistantMode(result.mode);
      typing.remove();
      addMessage(result.answer, "assistant");
      setSuggestions(Array.isArray(result.suggestions) && result.suggestions.length ? result.suggestions : quickSuggestions);
    } finally {
      typing.remove();
      setBusy(false);
      chatInput.focus();
    }
  }

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = chatInput.value;
    chatInput.value = "";
    sendQuestion(question);
  });
  suggestions.addEventListener("click", (event) => {
    const chip = event.target.closest(".suggestion-chip");
    if (chip && !waitingForReply) sendQuestion(chip.textContent);
  });
  const helpTopicPrompts = {
    "Admissions & registration": "How do I apply for admission?",
    "Courses & departments": "Which courses are available?",
    "Fees & scholarships": "How do I ask about fees and scholarships?",
    "Examinations & results": "Where do I ask about examinations and results?",
    "Certificates & documents": "How do I ask for certificates and documents?",
    "Faculty & departments": "How can I contact a faculty department?",
    "Campus facilities & student life": "What campus facilities and student activities are available?",
    "Contact the college office": "How can I contact the college?",
  };
  document.querySelectorAll("[data-help-topic]").forEach((item) => {
    item.addEventListener("click", (event) => {
      if (item.tagName === "BUTTON") event.preventDefault();
      const topic = item.dataset.helpTopic;
      const question = helpTopicPrompts[topic] || topic;
      document.querySelector("#chat").scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => sendQuestion(question), 120);
    });
  });
  document.querySelector("#chat-reset").addEventListener("click", () => {
    if (waitingForReply) return;
    messages.replaceChildren();
    addMessage("Namaste! Welcome to Government P.G. College, Jind. Which helpdesk can I guide you to?", "assistant");
    setSuggestions(quickSuggestions);
    chatInput.value = "";
    chatInput.focus();
  });

  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  const fields = {
    topic: { input: document.querySelector("#contact-topic"), error: document.querySelector("#topic-error") },
    name: { input: document.querySelector("#contact-name"), error: document.querySelector("#name-error") },
    email: { input: document.querySelector("#contact-email"), error: document.querySelector("#email-error") },
    message: { input: document.querySelector("#contact-message"), error: document.querySelector("#message-error") },
  };
  function setFieldError(field, message) {
    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
    if (message) field.input.setAttribute("aria-describedby", field.error.id); else field.input.removeAttribute("aria-describedby");
  }
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    const values = {
      topic: fields.topic.input.value.trim(),
      name: fields.name.input.value.trim(),
      email: fields.email.input.value.trim(),
      message: fields.message.input.value.trim(),
    };
    setFieldError(fields.topic, values.topic ? "" : "Choose a helpdesk topic.");
    setFieldError(fields.name, !values.name ? "Enter your name." : values.name.length > 80 ? "Use 80 characters or fewer." : "");
    setFieldError(fields.email, !values.email ? "Enter your email address." : !fields.email.input.validity.valid ? "Enter a valid email address." : "");
    setFieldError(fields.message, !values.message ? "Enter your question." : values.message.length > 400 ? "Use 400 characters or fewer." : "");
    const invalid = Object.values(fields).find((field) => field.input.getAttribute("aria-invalid") === "true");
    if (invalid) {
      invalid.input.focus();
      formStatus.textContent = "Please check the highlighted fields.";
      return;
    }
    const submit = contactForm.querySelector("button[type='submit']");
    submit.disabled = true;
    submit.textContent = "Checking...";
    const localSuccess = "Your " + values.topic + " enquiry is valid. It was not forwarded or saved; please contact the college office at 01681-249580 or gc_jind@yahoo.co.in.";
    try {
      if (window.location.protocol === "file:") {
        formStatus.textContent = localSuccess;
        contactForm.reset();
        return;
      }
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Please check the information above.");
      formStatus.textContent = data.message;
      contactForm.reset();
    } catch (error) {
      formStatus.textContent = localSuccess;
      contactForm.reset();
    } finally {
      submit.disabled = false;
      submit.innerHTML = 'Check enquiry <span aria-hidden="true">→</span>';
      Object.values(fields).forEach((field) => setFieldError(field, ""));
    }
  });
  Object.values(fields).forEach(({ input, error }) => input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") {
      error.textContent = "";
      input.setAttribute("aria-invalid", "false");
      input.removeAttribute("aria-describedby");
    }
  }));
})();
