/* =====================================================
   Local LIC assistant - no external API calls
   ===================================================== */

(function () {
  const widget = document.getElementById("chatbot");
  if (!widget) return;

  const toggle = document.getElementById("chatbotToggle");
  const panel = document.getElementById("chatbotPanel");
  const close = document.getElementById("chatbotClose");
  const log = document.getElementById("chatbotLog");
  const form = document.getElementById("chatbotForm");
  const input = document.getElementById("chatbotInput");
  const chips = widget.querySelectorAll("[data-chat-query]");
  const kbPath = widget.dataset.kb || "assets/data/faq-kb.json";
  const whatsappHref = document.querySelector(".fab-whatsapp")?.href || "#contact";

  if (!toggle || !panel || !close || !log || !form || !input) return;

  let knowledgeBase = {
    entries: [],
    fallback: "Please contact T. N. V. Sarma for exact guidance.",
  };

  const stopWords = new Set([
    "a", "an", "and", "are", "as", "at", "be", "can", "do", "for", "from", "how", "i", "in", "is", "it", "me", "my", "of", "on", "or", "the", "to", "what", "when", "where", "with", "you",
  ]);

  const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

  const tokenize = (text) => normalize(text).split(" ").filter((word) => word.length > 1 && !stopWords.has(word));

  const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
  }[char]));

  const scoreEntry = (query, entry) => {
    const queryTokens = tokenize(query);
    const keywordText = (entry.keywords || []).join(" ");
    const haystack = normalize(`${entry.title} ${keywordText} ${entry.answer}`);
    let score = 0;

    queryTokens.forEach((token) => {
      if (haystack.includes(token)) score += 2;
      if ((entry.keywords || []).some((keyword) => normalize(keyword).includes(token))) score += 3;
    });

    if (normalize(entry.title).includes(normalize(query))) score += 4;
    return score;
  };

  const findAnswer = (query) => {
    const ranked = knowledgeBase.entries
      .map((entry) => ({ entry, score: scoreEntry(query, entry) }))
      .sort((a, b) => b.score - a.score);

    if (!ranked.length || ranked[0].score < 3) {
      return {
        title: "Let me connect you",
        answer: knowledgeBase.fallback,
        actionLabel: "Ask on WhatsApp",
        actionHref: "whatsapp",
      };
    }

    return ranked[0].entry;
  };

  const buildAction = (entry) => {
    if (!entry.actionLabel || !entry.actionHref) return "";
    const href = entry.actionHref === "whatsapp" ? whatsappHref : entry.actionHref;
    const target = href.startsWith("http") || href.startsWith("https://wa.me") ? " target=\"_blank\" rel=\"noopener\"" : "";
    return `<a class="chatbot-action" href="${escapeHtml(href)}"${target}>${escapeHtml(entry.actionLabel)}</a>`;
  };

  const addMessage = (type, html) => {
    const message = document.createElement("div");
    message.className = `chatbot-message ${type}`;
    message.innerHTML = html;
    log.appendChild(message);
    log.scrollTop = log.scrollHeight;
  };

  const ask = (query) => {
    const cleanQuery = query.trim();
    if (!cleanQuery) return;
    addMessage("user", escapeHtml(cleanQuery));
    const answer = findAnswer(cleanQuery);
    addMessage("bot", `<strong>${escapeHtml(answer.title)}</strong><p>${escapeHtml(answer.answer)}</p>${buildAction(answer)}`);
  };

  const openPanel = () => {
    widget.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    panel.setAttribute("aria-hidden", "false");
    window.setTimeout(() => input.focus(), 50);
  };

  const closePanel = () => {
    widget.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    panel.setAttribute("aria-hidden", "true");
  };

  fetch(kbPath)
    .then((response) => {
      if (!response.ok) throw new Error("Knowledge base unavailable");
      return response.json();
    })
    .then((data) => {
      knowledgeBase = data;
      window.localLicAssistant = { ask: findAnswer, knowledgeBase };
    })
    .catch(() => {
      addMessage("bot", "I could not load the local assistant data. Please use WhatsApp for quick help.");
    });

  toggle.addEventListener("click", () => {
    if (widget.classList.contains("open")) closePanel();
    else openPanel();
  });

  close.addEventListener("click", closePanel);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    ask(input.value);
    input.value = "";
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => ask(chip.dataset.chatQuery || chip.textContent));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && widget.classList.contains("open")) closePanel();
  });
})();