(() => {
  const menuToggle = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#primary-nav");

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("nav-open", !isOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("nav-open");
    }
  });

  const chatForm = document.querySelector("#chat-form");
  const chatInput = document.querySelector("#chat-input");
  const messages = document.querySelector("#chat-messages");
  const suggestions = document.querySelector("#suggestions");
  const sendButton = chatForm.querySelector("button[type='submit']");
  const starterSuggestions = ["How do I apply?", "What courses can I study?", "What are the fees?"];
  const localFaqs = [
    {
      keywords: ["admission", "admissions", "apply", "application", "eligibility", "deadline", "documents", "entrance", "registration"],
      answer: "For this demo, choose a course, complete the application form, and prepare your previous marksheets, photo ID, and a recent photograph. Entry requirements and dates vary by course, so confirm the current details with the admissions desk.",
      suggestions: ["What courses are offered?", "What are the fees?", "Can I get a scholarship?"],
    },
    {
      keywords: ["course", "courses", "program", "programs", "programme", "programmes", "degree", "degrees", "subject", "subjects", "bachelor", "undergraduate", "postgraduate", "study"],
      answer: "Sample course areas include Computing (BCA and B.Sc. Computer Science), Business (BBA and B.Com), Arts, and Science. This list is illustrative; check with the college for its current courses, eligibility rules, and duration.",
      suggestions: ["How do I apply?", "What are the fees?", "Tell me about campus facilities."],
    },
    {
      keywords: ["fee", "fees", "tuition", "cost", "costs", "price", "payment", "installment", "charges", "amount"],
      answer: "Fees depend on the course and student category. This demo does not contain verified college fee data, so ask the admissions desk for the current fee sheet. Check tuition, one-time admission charges, exam or lab fees, and hostel or transport costs separately.",
      suggestions: ["Are scholarships available?", "What courses are offered?", "How do I apply?"],
    },
    {
      keywords: ["scholarship", "scholarships", "aid", "grant", "bursary", "waiver", "loan"],
      answer: "Scholarships and fee assistance can depend on academic results, eligibility, and available funding. Ask the admissions team which schemes are open this year, what documents to provide, and when to apply. The demo cannot confirm a specific award.",
      suggestions: ["What are the fees?", "How do I apply?", "Who can I contact?"],
    },
    {
      keywords: ["faculty", "professor", "teacher", "lecturer", "staff", "department", "mentor", "research"],
      answer: "Faculty members guide students through classes, projects, and academic support. This demo has no verified staff directory. For a current faculty list, department contacts, research areas, or office hours, ask the college representative.",
      suggestions: ["What courses are offered?", "Tell me about campus facilities.", "Who can I contact?"],
    },
    {
      keywords: ["facility", "facilities", "campus", "library", "libraries", "lab", "labs", "laboratory", "sports", "hostel", "accommodation", "wifi", "cafeteria", "canteen", "transport"],
      answer: "Common campus facilities may include a library, computer or subject labs, Wi-Fi, sports spaces, a cafeteria, and student support. Facilities vary by college; ask for a campus tour to check what is available, including hostel and transport options.",
      suggestions: ["Are hostels available?", "What courses are offered?", "Who can I contact?"],
    },
    {
      keywords: ["contact", "phone", "telephone", "email", "address", "location", "visit", "hours", "office", "representative"],
      answer: "For an accurate phone number, email address, office hours, or campus location, speak with the college representative at this exhibition. Contact details are not configured in this demo.",
      suggestions: ["How do I apply?", "What are the fees?", "Tell me about campus facilities."],
    },
  ];
  let waitingForReply = false;

  function answerLocally(question) {
    const normalized = " " + question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
    const ranked = localFaqs
      .map((faq) => ({
        faq,
        score: faq.keywords.filter((keyword) => normalized.includes(" " + keyword + " ")).length,
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    if (!ranked.length) {
      return {
        answer: "I can help with admissions, courses, fees, scholarships, faculty, and facilities. Try one of those topics or choose a suggestion below.",
        suggestions: starterSuggestions,
      };
    }

    const best = ranked.filter((item) => item.score === ranked[0].score);
    if (best.length > 1) {
      return {
        answer: "Your question touches on " + best.slice(0, 3).map((item) => item.faq.keywords[0]).join(", ") + ". Which topic should I answer first?",
        suggestions: best.slice(0, 3).map((item) => item.faq.keywords[0]),
      };
    }
    return { answer: best[0].faq.answer, suggestions: best[0].faq.suggestions };
  }

  function addMessage(text, role) {
    const row = document.createElement("div");
    row.className = `message-row ${role === "user" ? "user-row" : "assistant-row"}`;

    const avatar = document.createElement("div");
    avatar.className = `message-avatar${role === "user" ? " user-avatar" : ""}`;
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = role === "user" ? "Y" : "C";

    const stack = document.createElement("div");
    stack.className = "message-stack";
    const sender = document.createElement("span");
    sender.className = "message-sender";
    sender.textContent = role === "user" ? "You · just now" : "CampusGuide · just now";
    const bubble = document.createElement("div");
    bubble.className = `message-bubble ${role === "user" ? "user-bubble" : "assistant-bubble"}`;
    bubble.textContent = text;
    stack.append(sender, bubble);

    if (role === "user") row.append(stack, avatar);
    else row.append(avatar, stack);
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;
    return row;
  }

  function setSuggestions(items = starterSuggestions) {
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
    row.setAttribute("aria-label", "CampusGuide is typing");
    row.innerHTML = '<div class="message-avatar" aria-hidden="true">C</div><div class="message-stack"><div class="message-bubble assistant-bubble typing-bubble" aria-hidden="true"><span></span><span></span><span></span></div></div>';
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;
    return row;
  }

  function setBusy(busy) {
    waitingForReply = busy;
    chatInput.disabled = busy;
    sendButton.disabled = busy;
    chatInput.placeholder = busy ? "One moment..." : "Type a message...";
  }

  async function sendQuestion(rawText) {
    const question = rawText.trim();
    if (!question || waitingForReply) return;

    chatInput.value = "";
    addMessage(question, "user");
    setSuggestions([]);
    setBusy(true);
    const typing = showTyping();

    try {
      if (window.location.protocol === "file:") {
        const localReply = answerLocally(question);
        typing.remove();
        addMessage(localReply.answer, "assistant");
        setSuggestions(localReply.suggestions);
        return;
      }
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });
      const data = await response.json();
      typing.remove();
      if (!response.ok) throw new Error(data.error || "Your question could not be sent.");
      addMessage(data.answer, "assistant");
      setSuggestions(Array.isArray(data.suggestions) && data.suggestions.length ? data.suggestions : starterSuggestions);
    } catch (error) {
      typing.remove();
      const localReply = answerLocally(question);
      addMessage(localReply.answer, "assistant");
      setSuggestions(localReply.suggestions);
    } finally {
      setBusy(false);
      chatInput.focus();
    }
  }

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = chatInput.value;
    chatInput.value = "";
    sendQuestion(value);
  });

  suggestions.addEventListener("click", (event) => {
    const chip = event.target.closest(".suggestion-chip");
    if (!chip || waitingForReply) return;
    sendQuestion(chip.textContent === "Try again" ? "How do I apply?" : chip.textContent);
  });

  document.querySelectorAll("[data-question]").forEach((card) => {
    card.addEventListener("click", (event) => {
      event.preventDefault();
      const question = card.dataset.question;
      document.querySelector("#chat").scrollIntoView({ behavior: "smooth", block: "start" });
      chatInput.value = question;
      window.setTimeout(() => sendQuestion(question), 180);
    });
  });

  document.querySelector("#chat-reset").addEventListener("click", () => {
    if (waitingForReply) return;
    messages.replaceChildren();
    addMessage("Hi there! 👋 I’m here to make your college search a little easier. What would you like to know?", "assistant");
    setSuggestions(starterSuggestions);
    chatInput.value = "";
    chatInput.focus();
  });

  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  const fields = {
    name: { input: document.querySelector("#contact-name"), error: document.querySelector("#name-error") },
    email: { input: document.querySelector("#contact-email"), error: document.querySelector("#email-error") },
    message: { input: document.querySelector("#contact-message"), error: document.querySelector("#message-error") },
  };

  function setFieldError(field, message) {
    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
    if (message) field.input.setAttribute("aria-describedby", field.error.id);
    else field.input.removeAttribute("aria-describedby");
  }

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    let valid = true;
    const name = fields.name.input.value.trim();
    const email = fields.email.input.value.trim();
    const message = fields.message.input.value.trim();

    setFieldError(fields.name, !name ? "Please enter your name." : name.length > 80 ? "Use 80 characters or fewer." : "");
    setFieldError(fields.email, !email ? "Please enter your email address." : !fields.email.input.validity.valid ? "Please enter a valid email address." : "");
    setFieldError(fields.message, !message ? "Please add your question." : message.length > 500 ? "Use 500 characters or fewer." : "");
    Object.values(fields).forEach((field) => {
      if (field.input.getAttribute("aria-invalid") === "true") valid = false;
    });
    if (!valid) {
      contactForm.querySelector("[aria-invalid='true']").focus();
      formStatus.textContent = "Please check the highlighted fields.";
      return;
    }

    const submit = contactForm.querySelector("button[type='submit']");
    submit.disabled = true;
    submit.textContent = "Sending...";
    try {
      if (window.location.protocol === "file:") {
        formStatus.textContent = "Thanks, " + name + ". Your demo enquiry is valid. Nothing was saved or sent; please speak to a college representative.";
        contactForm.reset();
        Object.values(fields).forEach((field) => setFieldError(field, ""));
        return;
      }
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Please check the information above.");
      formStatus.textContent = data.message;
      contactForm.reset();
      Object.values(fields).forEach((field) => setFieldError(field, ""));
    } catch (error) {
      if (error instanceof TypeError) {
        formStatus.textContent = "Thanks, " + name + ". Your demo enquiry is valid. Nothing was saved or sent; please speak to a college representative.";
        contactForm.reset();
        Object.values(fields).forEach((field) => setFieldError(field, ""));
      } else {
        formStatus.textContent = error.message || "We could not check the form. Please try again.";
      }
    } finally {
      submit.disabled = false;
      submit.innerHTML = 'Check my enquiry <span aria-hidden="true">↗</span>';
    }
  });

  Object.values(fields).forEach(({ input, error }) => {
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        error.textContent = "";
        input.setAttribute("aria-invalid", "false");
        input.removeAttribute("aria-describedby");
      }
    });
  });
})();
