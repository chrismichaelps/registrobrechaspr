/* Small additions over pages that already work without them. */
(() => {
  "use strict";

  const root = document.documentElement;
  const one = (selector, from = document) => from.querySelector(selector);
  const all = (selector, from = document) => [...from.querySelectorAll(selector)];
  root.classList.add("has-script");
  /* A page is in Spanish or in English, and so is what is added to it. */
  const english = root.lang.startsWith("en");
  const say = (spanish, other) => (english ? other : spanish);

  /* The address is the state of a listing: filters, chips, and pages change it, and the view follows it. A link,
     a reload, and the back button always show the same thing. Without scripts the same addresses load whole pages. */
  const said = document.createElement("p");
  said.className = "sr";
  said.setAttribute("role", "status");
  document.body.append(said);
  let turning = null;
  const here = () => location.pathname + location.search;
  let shown = here();
  const show = async (address, { keep = true, top = false } = {}) => {
    if (turning) turning.abort();
    turning = new AbortController();
    const view = one("[data-live]");
    const focused = document.activeElement && view.contains(document.activeElement) ? document.activeElement.name : "";
    view.setAttribute("aria-busy", "true");
    try {
      const answer = await fetch(address, { signal: turning.signal });
      const page = new DOMParser().parseFromString(await answer.text(), "text/html");
      const fresh = one("[data-live]", page);
      if (!answer.ok || !fresh) throw new Error("no view");
      if (keep) history.pushState(null, "", address);
      shown = here();
      view.replaceChildren(...fresh.childNodes);
      view.removeAttribute("aria-busy");
      document.title = page.title;
      one("link[rel=canonical]").href = one("link[rel=canonical]", page).href;
      ready(view);
      const again = focused && one(`[name="${focused}"]`, view);
      if (again) again.focus({ preventScroll: true });
      said.textContent = one(".result", view).textContent;
      if (top) view.scrollIntoView();
    } catch (problem) {
      if (problem.name !== "AbortError") location.assign(address);
    }
  };
  const addressOf = (form) => {
    const kept = [...new FormData(form)].filter(([, value]) => value.trim());
    return form.getAttribute("action") + (kept.length ? `?${new URLSearchParams(kept)}` : "");
  };
  document.addEventListener("submit", (event) => {
    if (!event.target.matches("form.filters")) return;
    event.preventDefault();
    const address = addressOf(event.target);
    if (event.target.closest("[data-live]")) show(address); else location.assign(address);
  });
  document.addEventListener("change", (event) => { if (event.target.dataset.submits) event.target.form.requestSubmit(); });
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-live] .applied a, [data-live] .pager a");
    if (!link || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(link.href, { top: link.closest(".pager") !== null });
  });
  if (one("[data-live]")) addEventListener("popstate", () => { if (here() !== shown) show(location.href, { keep: false }); });

  /* The device's own sharing, or the link copied. Both pass on the canonical address, never a page cursor. */
  const sharing = (from) => all("[data-share]", from).forEach((button) => {
    const label = one("span", button);
    const native = Boolean(navigator.share) && matchMedia("(pointer: coarse)").matches;
    if (native) label.textContent = say("Compartir", "Share");
    button.hidden = false;
    button.addEventListener("click", async () => {
      const url = one("link[rel=canonical]").href;
      const original = label.textContent;
      try {
        if (native) { await navigator.share({ title: document.title, text: button.dataset.share, url }); return; }
        await navigator.clipboard.writeText(url);
        label.textContent = say("Enlace copiado", "Link copied");
      } catch (problem) {
        if (problem.name === "AbortError") return;
        label.textContent = say("Copie la dirección de la página", "Copy the address of the page");
      }
      setTimeout(() => { label.textContent = original; }, 2500);
    });
  });

  /* The slash key goes to the search field. */
  document.addEventListener("keydown", (event) => {
    const search = one("#buscar");
    if (event.key !== "/" || !search || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target.closest("input, textarea, select, [contenteditable]")) return;
    event.preventDefault();
    search.focus();
    search.select();
  });

  /* Organizations offered while typing. */
  const suggesting = (from) => {
    const search = one("#buscar", from);
    if (!search || !search.dataset.suggest) return;
    const box = document.createElement("div");
    search.parentElement.append(box);
    let waiting = 0;
    let asked = null;
    const close = () => { if (asked) asked.abort(); clearTimeout(waiting); box.replaceChildren(); };
    const ask = async () => {
      if (asked) asked.abort();
      asked = new AbortController();
      try {
        const answer = await fetch(`${search.dataset.suggest}?q=${encodeURIComponent(search.value.trim())}`, { signal: asked.signal });
        if (!answer.ok) return;
        const page = new DOMParser().parseFromString(await answer.text(), "text/html");
        const list = one(".suggestions", page);
        box.replaceChildren(...(list && list.children.length ? [list] : []));
        if (list && list.children.length) list.scrollIntoView({ block: "nearest", behavior: still() ? "instant" : "smooth" });
      } catch (problem) {
        if (problem.name !== "AbortError") box.replaceChildren();
      }
    };
    search.addEventListener("input", () => {
      clearTimeout(waiting);
      if (search.value.trim().length < 2) { close(); return; }
      waiting = setTimeout(ask, 180);
    });
    search.parentElement.addEventListener("keydown", (event) => {
      if (event.key === "Escape") { close(); search.focus(); return; }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const links = all(".suggestions a", box);
      if (!links.length) return;
      event.preventDefault();
      const next = links.indexOf(document.activeElement) + (event.key === "ArrowDown" ? 1 : -1);
      if (next < 0) search.focus(); else links[Math.min(next, links.length - 1)].focus();
    });
    search.form.addEventListener("submit", close);
    search.parentElement.addEventListener("focusout", (event) => { if (!search.parentElement.contains(event.relatedTarget)) close(); });
  };

  /* A conversation with the registry. Each answer is the page of its own address, so the same words work as a link,
     as a page, and here. What was asked shows at once, and the answer takes the place of the waiting dots. */
  const plain = (event) => event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
  const pageAt = async (address) => {
    const answer = await fetch(address);
    const page = new DOMParser().parseFromString(await answer.text(), "text/html");
    /* A question that was not read comes back with what to put right. */
    if (!answer.ok) throw Object.assign(new Error("no answer"), { said: answer.status === 422 ? one("#reparo", page)?.textContent : "" });
    return page;
  };
  /* Motion stops when the device asks for it or when it was turned off in the accessibility panel. */
  const device = matchMedia("(prefers-reduced-motion: reduce)");
  const still = () => device.matches || root.dataset.motion === "quieto";
  /* What the hand feels, in milliseconds of vibration and of rest. The phone's own settings can silence it. */
  const TOUCH = { tap: 10, send: 18, done: 16, leave: 12, wrong: [28, 60, 28] };
  const touch = (pattern) => { if (navigator.vibrate && root.dataset.motion !== "quieto") navigator.vibrate(pattern); };
  /* A light tick every few words for as long as an answer is arriving; a pattern holds at most 99 steps. */
  const ticking = (length) => touch([...Array(Math.min(49, Math.floor(length / 72)))].flatMap(() => [8, 64]).concat(TOUCH.done));
  /* A browser without vibration may still answer a finger on its own switch control. One lies unseen over a button,
     and passes the press on; it is not announced, and the keyboard goes past it. */
  const pressable = (hosts) => {
    if (navigator.vibrate || !("switch" in HTMLInputElement.prototype) || !matchMedia("(pointer: coarse)").matches) return;
    hosts.filter((host) => !one(".pressed", host)).forEach((host) => {
      const control = document.createElement("input");
      control.type = "checkbox";
      control.setAttribute("switch", "");
      control.setAttribute("aria-hidden", "true");
      control.tabIndex = -1;
      control.className = "pressed";
      control.addEventListener("click", (event) => { event.stopPropagation(); host.click(); });
      host.append(control);
    });
  };
  /* Words arrive one after another. The whole text is there from the start for a screen reader or a copy. */
  const unfold = (turn) => {
    if (still()) { touch(TOUCH.done); return; }
    const walker = document.createTreeWalker(turn, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) if (walker.currentNode.data.trim() && !walker.currentNode.parentElement.closest(".asked, .choices, svg")) texts.push(walker.currentNode);
    const words = [];
    texts.forEach((text) => {
      const pieces = text.data.split(/(?<=\s)/).map((piece) => {
        const word = document.createElement("span");
        word.className = "word";
        word.textContent = piece;
        words.push(word);
        return word;
      });
      text.replaceWith(...pieces);
    });
    const pace = Math.min(22, 1800 / Math.max(1, words.length));
    ticking(words.length * pace);
    words.forEach((word, i) => { word.style.animationDelay = `${Math.round(i * pace)}ms`; });
    all(".choices, .invite, .origins, .ways", turn).forEach((part) => { part.classList.add("late"); part.style.animationDelay = `${Math.round(words.length * pace)}ms`; });
    setTimeout(() => {
      words.forEach((word) => word.replaceWith(word.textContent));
      all(".late", turn).forEach((part) => { part.classList.remove("late"); part.removeAttribute("style"); });
      turn.normalize();
    }, words.length * pace + 500);
  };
  const converse = (box, { answered = () => {}, failed }) => {
    const talk = one("#conversacion", box);
    const form = one("#preguntar", box);
    const field = one("#pregunta", box);
    const calm = () => (still() ? "auto" : "smooth");
    const grow = () => { field.style.height = "auto"; field.style.height = `${Math.min(field.scrollHeight, 160)}px`; };
    const tools = (turn) => {
      if (!one(".reply", turn) || one(".copy-answer", turn) || !navigator.clipboard) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "copy-answer";
      button.textContent = say("Copiar respuesta", "Copy answer");
      const last = all(".reply", turn).pop();
      last.after(button);
    };
    all(".turn", talk).forEach(tools);
    pressable(all(".ask-row button", form));
    let busy = false;
    const complain = (text) => {
      const old = one("#reparo", form);
      if (old) old.remove();
      field.setAttribute("aria-invalid", String(Boolean(text)));
      field.setAttribute("aria-describedby", text ? "reparo cuidado" : "cuidado");
      if (!text) return;
      const notice = document.createElement("p");
      notice.id = "reparo";
      notice.className = "alert";
      notice.setAttribute("role", "alert");
      notice.textContent = text;
      form.prepend(notice);
    };
    const ask = async (address, text) => {
      if (busy) return;
      busy = true;
      complain("");
      touch(TOUCH.send);
      const waiting = document.createElement("article");
      waiting.className = "turn waiting";
      const asked = document.createElement("h2");
      asked.className = "asked";
      asked.textContent = text;
      const dots = document.createElement("p");
      dots.className = "dots";
      dots.setAttribute("aria-label", say("Buscando en el registro", "Searching the registry"));
      dots.append(...[0, 1, 2].map(() => document.createElement("span")));
      waiting.append(asked, dots);
      /* What was offered before makes room now: taking it away later would move the page under the reader. */
      const past = all(".welcome", box).concat(all(".invite, .choices", talk));
      past.forEach((part) => { part.hidden = true; });
      talk.append(waiting);
      field.value = "";
      grow();
      waiting.scrollIntoView({ block: "start", behavior: calm() });
      try {
        const page = await pageAt(address);
        const turn = one(".turn", page);
        if (!turn) throw new Error("no answer");
        past.forEach((part) => part.remove());
        waiting.replaceWith(turn);
        tools(turn);
        all("[type=hidden]", form).forEach((kept) => { kept.value = one(`#preguntar [name=${kept.name}]`, page).value; });
        answered(page);
        unfold(turn);
      } catch (problem) {
        touch(TOUCH.wrong);
        waiting.remove();
        past.forEach((part) => { part.hidden = false; });
        field.value = text;
        grow();
        const reason = problem.said || failed(address);
        if (reason) complain(reason);
      }
      busy = false;
      if (matchMedia("(pointer: fine)").matches) field.focus({ preventScroll: true });
    };
    const send = () => { const text = field.value.trim(); if (text) ask(addressOf(form), text); };
    form.addEventListener("submit", (event) => { event.preventDefault(); send(); });
    field.addEventListener("input", grow);
    box.addEventListener("click", async (event) => {
      const copy = event.target.closest(".copy-answer");
      if (copy) {
        touch(TOUCH.tap);
        const text = all(".reply", copy.closest(".turn")).map((reply) => reply.innerText).join("\n\n");
        try { await navigator.clipboard.writeText(text); copy.textContent = say("Copiada", "Copied"); } catch { copy.textContent = say("No fue posible copiar", "Could not copy"); }
        setTimeout(() => { copy.textContent = say("Copiar respuesta", "Copy answer"); }, 2000);
        return;
      }
      const link = event.target.closest("a.choice");
      if (!link || plain(event)) return;
      event.preventDefault();
      ask(link.href, link.textContent);
    });

    form.addEventListener("keydown", (event) => {
      if (event.target !== field || event.key !== "Enter" || event.shiftKey || event.isComposing) return;
      event.preventDefault();
      send();
    });
    return { field };
  };
  const asking = one("main .asking");
  if (asking) {
    converse(asking, {
      answered: (page) => {
        history.replaceState(null, "", one("link[rel=canonical]", page).getAttribute("href").replace(/^https?:\/\/[^/]+/, ""));
        document.title = page.title;
        one("link[rel=canonical]").href = one("link[rel=canonical]", page).href;
      },
      failed: (address) => { location.assign(address); },
    });
  }

  /* The assistant over any other page. The conversation stays in this tab, so a link can be followed and the
     conversation taken up again; closing the tab forgets it. */
  const opener = one(".assistant-open");
  if (opener && window.HTMLDialogElement) {
    /* A conversation kept by an earlier version of the site is not taken up again. */
    const TALK = `conversacion ${root.lang} ${opener.dataset.assistant.split("?")[1]}`;
    const stored = () => { try { return sessionStorage.getItem(TALK) || ""; } catch { return ""; } };
    const store = (text) => { try { if (text) sessionStorage.setItem(TALK, text); else sessionStorage.removeItem(TALK); } catch { /* The conversation then lasts as long as the page. */ } };
    const made = (name, className, text = "") => { const node = document.createElement(name); node.className = className; node.textContent = text; return node; };
    let dialog = null;
    const fill = async (fresh) => {
      const body = one(".assistant-body", dialog);
      const kept = fresh ? "" : stored();
      let box;
      if (kept) box = one(".asking", new DOMParser().parseFromString(kept, "text/html"));
      if (!box) box = one(".asking", await pageAt(opener.href));
      body.replaceChildren(box);
      const { field } = converse(box, {
        answered: () => {
          const copy = box.cloneNode(true);
          all(".alert, .copy-answer, .pressed", copy).forEach((part) => part.remove());
          all("[style]", copy).forEach((part) => { part.removeAttribute("style"); part.classList.remove("late"); });
          all("[type=hidden]", box).forEach((input) => { one(`[name=${input.name}]`, copy).setAttribute("value", input.value); });
          store(copy.outerHTML);
        },
        failed: () => say("No fue posible responder. Compruebe su conexión e inténtelo de nuevo.", "No answer arrived. Check your connection and try again."),
      });
      const last = all(".turn", box).pop();
      /* The window may still be sliding in, so the place is counted inside it and not on the screen. */
      if (last) body.scrollTop = last.offsetTop - 20;
      if (matchMedia("(pointer: fine)").matches) field.focus({ preventScroll: true });
    };
    /* On a phone the window is a sheet: it slides away, follows a finger that pulls its top down, and keeps to the
       part of the screen the keyboard leaves free. */
    const sheet = () => matchMedia("(max-width: 620px)").matches;
    const leave = async (from = 0) => {
      if (sheet() && !still()) await dialog.animate([{ transform: `translateY(${from}px)` }, { transform: "translateY(100%)" }], { duration: 220, easing: "cubic-bezier(0.4, 0, 1, 1)" }).finished.catch(() => {});
      dialog.style.transform = "";
      dialog.close();
    };
    const pull = (head) => {
      let start = null;
      let ready = false;
      const far = (event) => Math.max(0, event.clientY - start.y);
      const release = (event) => {
        if (!start) return;
        const moved = event.type === "pointerup" ? far(event) : 0;
        const quick = moved > 40 && moved / Math.max(1, event.timeStamp - start.at) > 0.6;
        start = null;
        if (moved > 130 || quick) { leave(moved); return; }
        dialog.style.transform = "";
        if (moved && !still()) dialog.animate([{ transform: `translateY(${moved}px)` }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(0.2, 0.9, 0.3, 1.2)" });
      };
      head.addEventListener("pointerdown", (event) => {
        if (!sheet() || event.target.closest("button")) return;
        start = { y: event.clientY, at: event.timeStamp };
        ready = false;
        head.setPointerCapture(event.pointerId);
      });
      head.addEventListener("pointermove", (event) => {
        if (!start) return;
        dialog.style.transform = `translateY(${far(event)}px)`;
        if ((far(event) > 130) !== ready) { ready = !ready; touch(TOUCH.tap); }
      });
      head.addEventListener("pointerup", release);
      head.addEventListener("pointercancel", release);
    };
    const view = window.visualViewport;
    const fit = () => {
      if (!dialog || !view || view.scale > 1.01) return;
      dialog.style.setProperty("--shown", `${view.height}px`);
      dialog.style.setProperty("--from", `${view.offsetTop}px`);
    };
    if (view) ["resize", "scroll"].forEach((change) => view.addEventListener(change, fit));
    pressable([opener]);
    const build = () => {
      dialog = made("dialog", "assistant");
      dialog.setAttribute("aria-labelledby", "asistente");
      const head = made("header", "assistant-head");
      const mark = made("img", "");
      mark.src = opener.dataset.assistant;
      mark.alt = "";
      mark.width = 36;
      mark.height = 27;
      const name = made("div", "");
      const title = made("h2", "", say("Asistente", "Assistant"));
      title.id = "asistente";
      name.append(title, made("p", "", say("Responde con los casos publicados y sus fuentes", "Answers from the published cases and their sources")));
      const again = made("button", "assistant-tool", say("Nueva consulta", "New question"));
      const shut = made("button", "assistant-tool assistant-close", say("Cerrar", "Close"));
      [again, shut].forEach((button) => { button.type = "button"; });
      head.append(mark, name, again, shut);
      dialog.append(head, made("div", "assistant-body"));
      document.body.append(dialog);
      pressable([again, shut]);
      pull(head);
      shut.addEventListener("click", () => leave());
      dialog.addEventListener("close", () => touch(TOUCH.leave));
      dialog.addEventListener("click", (event) => { if (event.target === dialog) leave(); });
      again.addEventListener("click", () => { touch(TOUCH.tap); store(""); fill(true).catch(() => location.assign(opener.href)); });
    };
    opener.addEventListener("click", async (event) => {
      if (plain(event)) return;
      event.preventDefault();
      const first = !dialog;
      if (first) build();
      fit();
      dialog.showModal();
      touch(TOUCH.tap);
      if (first) { try { await fill(false); } catch { location.assign(opener.href); } }
    });
  }

  /* A document opens over the page, and over the assistant. The server reads each of its pages when it is asked for,
     so what it finds shows page by page while the rest is still being read. */
  const reading = (box, isOpen) => {
    const { address } = box.dataset;
    const pages = Number(box.dataset.pages);
    const first = Number(box.dataset.page);
    const sheets = one(".sheets", box);
    const state = one(".reading-state", box);
    const visits = {};
    state.setAttribute("role", "status");
    const pager = one(".sheet-pages", box);
    if (pager) pager.remove();
    const passages = (matter) => all(`.passage[data-matter="${matter}"]`, sheets);
    const count = () => all("[data-matter]", one(".matters", box)).forEach((item) => {
      const found = passages(item.dataset.matter).length;
      item.hidden = found === 0;
      one(".matter-count", item).textContent = found;
    });
    const holders = new Map();
    for (let page = 1; page <= pages; page += 1) {
      if (page === first) { holders.set(page, one(".sheet", sheets)); continue; }
      const holder = document.createElement("div");
      holder.className = "sheet-wait";
      holder.textContent = say(`Página ${page}`, `Page ${page}`);
      holders.set(page, holder);
    }
    sheets.replaceChildren(...holders.values());
    one(".matters", box).addEventListener("click", (event) => {
      const item = event.target.closest("[data-matter]");
      if (!item || plain(event)) return;
      event.preventDefault();
      const found = passages(item.dataset.matter);
      const at = (visits[item.dataset.matter] ?? -1) + 1;
      visits[item.dataset.matter] = at % found.length;
      all(".passage.shown", sheets).forEach((other) => other.classList.remove("shown"));
      const chosen = found[at % found.length];
      chosen.classList.add("shown");
      chosen.scrollIntoView({ block: "center", behavior: still() ? "auto" : "smooth" });
      state.textContent = say(`${one(".matter-name", item).textContent}: pasaje ${(at % found.length) + 1} de ${found.length}, página ${chosen.closest(".sheet").dataset.sheet}.`, `${one(".matter-name", item).textContent}: passage ${(at % found.length) + 1} of ${found.length}, page ${chosen.closest(".sheet").dataset.sheet}.`);
    });
    const go = async () => {
      let missed = 0;
      for (let page = 1; page <= pages; page += 1) {
        if (page === first) continue;
        if (!isOpen()) return;
        if (!Object.keys(visits).length) state.textContent = say(`Leyendo la página ${page} de ${pages}…`, `Reading page ${page} of ${pages}…`);
        try {
          const sheet = one(".sheet", await pageAt(`${address}?${new URLSearchParams({ pagina: page })}`));
          sheet.classList.add("fresh");
          holders.get(page).replaceWith(sheet);
          count();
        } catch {
          missed += 1;
          holders.get(page).textContent = say(`No fue posible leer la página ${page}. Está en el PDF.`, `Page ${page} could not be read. It is in the PDF.`);
        }
      }
      if (Object.keys(visits).length) return;
      const found = all(".passage", sheets).length;
      const done = pages - missed;
      state.textContent = found
        ? say(`${done} ${done === 1 ? "página leída" : "páginas leídas"}, ${found} ${found === 1 ? "pasaje detectado" : "pasajes detectados"}. Seleccione un tema para verlo.`, `${done} ${done === 1 ? "page" : "pages"} read, ${found} ${found === 1 ? "passage" : "passages"} found. Choose a topic to see it.`)
        : say("No se detectaron pasajes relevantes en el documento.", "No relevant passage was found in the document.");
    };
    go();
  };
  const opened = one("main .reading");
  if (opened) reading(opened, () => true);
  document.addEventListener("click", async (event) => {
    const link = event.target.closest("a[data-paper]");
    if (!link || plain(event) || !window.HTMLDialogElement) return;
    event.preventDefault();
    touch(TOUCH.tap);
    const frame = document.createElement("dialog");
    frame.className = "reader";
    const head = document.createElement("header");
    head.className = "assistant-head";
    const name = document.createElement("div");
    const title = document.createElement("h2");
    title.id = "documento-abierto";
    title.textContent = say("Abriendo el documento", "Opening the document");
    name.append(title);
    const shut = document.createElement("button");
    shut.type = "button";
    shut.className = "assistant-tool";
    shut.textContent = say("Cerrar", "Close");
    head.append(name, shut);
    const body = document.createElement("div");
    body.className = "reader-body";
    frame.append(head, body);
    frame.setAttribute("aria-labelledby", title.id);
    document.body.append(frame);
    shut.addEventListener("click", () => frame.close());
    frame.addEventListener("click", (pressed) => { if (pressed.target === frame) frame.close(); });
    frame.addEventListener("close", () => { frame.remove(); link.focus({ preventScroll: true }); });
    frame.showModal();
    try {
      const page = await pageAt(link.href);
      const box = one(".reading", page);
      if (!box) throw new Error("no document");
      title.textContent = one("h1", page).textContent;
      body.append(box);
      reading(box, () => frame.open);
    } catch {
      if (frame.open) location.assign(link.href);
    }
  });

  const ready = (from) => { suggesting(from); sharing(from); };
  ready(document);

  /* Followed organizations live only in this browser, with the cases each one had when the list was last read. */
  const KEY = "siguiendo";
  const SEEN = "siguiendo-visto";
  const CHECKED = "siguiendo-revisado";
  const DAY = 86400000;
  const kept = (key, otherwise) => { try { return JSON.parse(localStorage.getItem(key)) ?? otherwise; } catch { return otherwise; } };
  const keep = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
  const read = () => { const slugs = kept(KEY, []); return Array.isArray(slugs) ? slugs.filter((slug) => typeof slug === "string") : []; };
  const bell = one(".bell");
  const ring = (news) => {
    const count = read().length;
    bell.classList.toggle("ringing", news > 0);
    if (count) bell.dataset.count = count; else delete bell.dataset.count;
    bell.setAttribute("aria-label", `${say("Mis organizaciones", "My organizations")}${count ? `: ${count}` : ""}${news ? `, ${news} ${say("con novedades", "with news")}` : ""}`);
  };
  /* The list holds every organization, so nobody learns which ones are followed here. */
  const everyone = (whole = false) => fetch(bell.dataset.source)
    .then((answer) => (answer.ok ? answer.text() : Promise.reject(answer.status)))
    .then((text) => {
      const slugs = read();
      const seen = kept(SEEN, {});
      const found = all(".tile", new DOMParser().parseFromString(text, "text/html")).map((tile) => {
        const slug = one("h3 a", tile).getAttribute("href").split("/").pop();
        const count = one(".tile-count", tile);
        return { slug, tile, cases: count.dataset.cases, told: count.textContent, changed: slug in seen && seen[slug] !== count.dataset.cases };
      }).filter((each) => whole || slugs.includes(each.slug));
      if (whole) return found;
      keep(SEEN, Object.fromEntries(found.map((each) => [each.slug, seen[each.slug] ?? each.cases])));
      note().catch(() => {});
      const news = found.filter((each) => each.changed);
      keep(CHECKED, { at: Date.now(), news: news.length });
      ring(news.length);
      return found;
    });
  /* The worker cannot read this storage, so what is followed is left where it can. */
  const note = async () => { if ("caches" in window) await (await caches.open("avisos")).put("/avisos/seguidas", new Response(JSON.stringify({ english, seen: Object.fromEntries(read().map((slug) => [slug, kept(SEEN, {})[slug] || ""])) }))); };
  const follow = (slug, on) => {
    const slugs = read().filter((other) => other !== slug);
    const done = keep(KEY, on ? [...slugs, slug] : slugs);
    const last = kept(CHECKED, { news: 0 });
    ring(on || slugs.length ? last.news : 0);
    if (done) everyone().catch(() => {});
    return done;
  };
  /* What following means stays in sight for as long as the organization is followed, also after coming back. */
  const buttons = all("[data-follow]").map((button) => {
    const slug = button.dataset.follow;
    const line = document.createElement("p");
    line.className = "follow-note";
    line.setAttribute("role", "status");
    button.parentElement.after(line);
    const draw = () => {
      const on = read().includes(slug);
      button.setAttribute("aria-pressed", String(on));
      button.setAttribute("aria-label", `${on ? say("Dejar de seguir a", "Stop following") : say("Seguir a", "Follow")} ${button.dataset.name}`);
      one("span", button).textContent = on ? say("Siguiendo", "Following") : say("Seguir", "Follow");
      if (!on) { line.replaceChildren(); return; }
      const link = document.createElement("a");
      link.href = bell.getAttribute("href");
      link.textContent = say("Ver mis organizaciones", "See my organizations");
      line.replaceChildren(say("Sigue a esta organización. La campana le indicará si hay un caso nuevo. ", "You follow this organization. The bell will tell you if there is a new case. "), link);
    };
    button.hidden = false;
    button.addEventListener("click", () => {
      const wanted = !read().includes(slug);
      const done = follow(slug, wanted);
      draw();
      if (!done) line.textContent = say("Este navegador no permite guardar la lista.", "This browser does not allow the list to be saved.");
      else if (!wanted) line.textContent = say("Ya no sigue a esta organización.", "You no longer follow this organization.");
    });
    draw();
    return draw;
  });
  const following = one("#siguiendo");
  if (following && read().length) {
    const none = [...following.children];
    everyone().then((found) => {
      if (!found.length) return;
      const list = document.createElement("ul");
      list.className = "tiles";
      found.sort((a, b) => b.changed - a.changed).forEach(({ slug, tile, changed }) => {
        const body = one("h3", tile).parentElement;
        if (changed) {
          const tag = document.createElement("span");
          tag.className = "tag tag-warn";
          tag.textContent = say("Novedades desde su última visita", "News since your last visit");
          body.append(tag);
        }
        const leave = document.createElement("button");
        leave.type = "button";
        leave.className = "leave";
        leave.textContent = say("Dejar de seguir", "Stop following");
        leave.setAttribute("aria-label", `${say("Dejar de seguir a", "Stop following")} ${one("h3", tile).textContent}`);
        leave.addEventListener("click", () => {
          const next = tile.nextElementSibling || tile.previousElementSibling;
          follow(slug, false);
          tile.remove();
          if (next) one(".leave", next).focus(); else { following.replaceChildren(...none); one("h1").tabIndex = -1; one("h1").focus(); }
        });
        tile.append(leave);
        list.append(tile);
      });
      following.replaceChildren(list);
      /* What is shown here has now been seen. */
      keep(SEEN, Object.fromEntries(found.map((each) => [each.slug, each.cases])));
      keep(CHECKED, { at: Date.now(), news: 0 });
      ring(0);
    }).catch(() => { one(".empty-title", following).textContent = say("No fue posible cargar sus organizaciones", "Your organizations could not be loaded"); one(".empty-title", following).nextElementSibling.textContent = say("Siguen guardadas en este navegador. Recargue la página para intentarlo de nuevo.", "They are still saved in this browser. Reload the page to try again."); });
  } else if (read().length) {
    const last = kept(CHECKED, { at: 0, news: 0 });
    ring(last.news);
    if (Date.now() - last.at > DAY) everyone().catch(() => {});
  }
  /* The list may change in another tab, or in a page the back button brings here as it was. */
  const refresh = () => { buttons.forEach((draw) => draw()); ring(read().length ? kept(CHECKED, { news: 0 }).news : 0); };
  addEventListener("pageshow", (event) => { if (event.persisted) { if (following) location.reload(); else refresh(); } });
  addEventListener("storage", (event) => { if (event.key === KEY) { if (following) location.reload(); else refresh(); } });

  /* A report is closed here before it leaves: a key made for this message alone closes the text, and the public
     key of the mailbox closes that key. The spaces at the end hide how long the text is. */
  const report = one("#informar");
  if (report) {
    const notice = one("#aviso-envio");
    const send = one("[type=submit]", report);
    const tell = (text) => { notice.textContent = text; notice.hidden = !text; if (text) notice.scrollIntoView({ block: "center" }); };
    const letters = (bytes) => btoa(Array.from(new Uint8Array(bytes), (byte) => String.fromCharCode(byte)).join("")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const seal = async (written) => {
      const { subtle } = crypto;
      const mailbox = await subtle.importKey("spki", Uint8Array.from(atob(report.dataset.key.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)), { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
      const key = await subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
      const start = crypto.getRandomValues(new Uint8Array(12));
      const text = new TextEncoder().encode(JSON.stringify(written));
      const padded = new Uint8Array(Math.ceil(text.length / 1024) * 1024).fill(32);
      padded.set(text);
      const closed = await subtle.encrypt({ name: "AES-GCM", iv: start }, key, padded);
      const wrapped = await subtle.encrypt({ name: "RSA-OAEP" }, mailbox, await subtle.exportKey("raw", key));
      return [wrapped, start, closed].map(letters).join(".");
    };
    /* What is closed here cannot be looked at later, so it is looked at now, without the characters nobody sees. */
    const value = (id) => one(`#${id}`, report).value.replace(/[\p{Cf}\p{Cc}]/gu, (mark) => (mark === "\n" ? mark : "")).trim();
    const siteOf = (text) => { try { return new URL(/^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`); } catch { return null; } };
    /* Each demand of a field, by the name the page gives it. An empty field only has to be filled, and only when it is required. */
    const DEMANDS = {
      filled: (text) => text !== "",
      least: (text, control) => !text || text.length >= control.minLength,
      scheme: (text) => !text || /^https?:\/\//i.test(text),
      site: (text) => { const site = siteOf(text); return !text || Boolean(site && !/\s/.test(text) && !site.username && /^[^.]+(\.[^.]+)*\.[^.\d][^.]+$/.test(site.hostname)); },
      mail: (text) => !text || /^[^\s@<>()[\]\\,;:"]+@[^\s@.,;:]+(\.[^\s@.,;:]+)*\.[^\s@.,;:\d]{2,}$/.test(text),
      impersonal: (text) => !/\b\d{3}[- ]\d{2}[- ]\d{4}\b|\b(?:\d[ -]?){14,15}\d\b/.test(text),
    };
    const fields = all(".field :is(input, textarea)", report);
    const meets = (control) => {
      const text = value(control.id);
      const unmet = all(".demands li", control.closest(".field")).filter((demand) => { demand.hidden = DEMANDS[demand.dataset.demand](text, control); return !demand.hidden; });
      control.setAttribute("aria-invalid", String(unmet.length > 0));
      return !unmet.length;
    };
    /* A field is looked at when the person leaves it, and from then on while it is put right. */
    fields.forEach((control) => {
      control.addEventListener("change", () => meets(control));
      control.addEventListener("input", () => {
        if (control.getAttribute("aria-invalid") !== "true") return;
        meets(control);
        if (!fields.some((each) => each.getAttribute("aria-invalid") === "true")) tell("");
      });
    });
    if (window.crypto && crypto.subtle) send.disabled = false; else tell(say("Este navegador no puede cifrar el mensaje. Utilice uno actualizado para enviarlo.", "This browser cannot encrypt the message. Use an up-to-date one to send it."));
    report.addEventListener("submit", async (event) => {
      event.preventDefault();
      send.disabled = true;
      tell("");
      const wrong = fields.filter((control) => !meets(control));
      if (wrong.length) {
        tell(say("Revise los campos marcados.", "Check the marked fields."));
        wrong[0].focus();
        send.disabled = false;
        return;
      }
      try {
        const sello = await seal({ organizacion: value("organizacion"), enlace: value("enlace"), detalle: value("detalle"), contacto: value("contacto") });
        const answer = await fetch(report.action, { method: "POST", body: new URLSearchParams({ sello, pagina: value("pagina") }) });
        const page = new DOMParser().parseFromString(await answer.text(), "text/html");
        if (answer.ok) {
          document.title = page.title;
          one("main").replaceChildren(...one("main", page).childNodes);
          scrollTo(0, 0);
          const title = one("main h1");
          title.tabIndex = -1;
          title.focus({ preventScroll: true });
          return;
        }
        tell((one(".alert[role=alert]", page) || one("main p", page)).textContent);
      } catch { tell(say("No fue posible enviar el mensaje. Lo que escribió sigue aquí. Inténtelo de nuevo.", "The message could not be sent. What you wrote is still here. Try again.")); }
      send.disabled = false;
    });
  }

  /* Plans, the names given to them, and the steps done stay in this browser. A name travels after the «#», which is never sent. */
  const PLANS = "planes";
  const plans = () => { const found = kept(PLANS, []); return Array.isArray(found) ? found.filter((each) => each && typeof each.href === "string" && /^(\/en)?\/plan\?/.test(each.href) && Array.isArray(each.done)) : []; };
  const board = one("#planes");
  if (board) {
    const plan = one("#plan");
    const details = one("#plan-datos");
    const nickname = one("#apodo");
    const named = () => { try { return decodeURIComponent(location.hash.slice(1)).slice(0, 30); } catch { return ""; } };
    const own = plan ? { person: plan.dataset.person, title: plan.dataset.title, name: named() } : null;
    const same = (each) => own && each.person === own.person && each.name === own.name;
    /* A plan made in the other language keeps its steps; its title and its address follow the language of the page. */
    const TITLES = { yo: say("Para mí", "For me"), menor: say("Para un menor", "For a child"), mayor: say("Para una persona mayor", "For an older person") };
    const list = () => {
      const every = plans();
      board.hidden = !every.length;
      one("ul", board).replaceChildren(...every.map((each) => {
        const row = document.createElement("li");
        const link = document.createElement("a");
        link.href = details.getAttribute("action") + each.href.slice(each.href.indexOf("?"));
        const title = TITLES[each.person] || each.title;
        link.textContent = each.name || title;
        if (same(each)) link.setAttribute("aria-current", "page");
        const state = document.createElement("span");
        state.textContent = `${each.name ? `${title} · ` : ""}${each.done.length} ${say("de", "of")} ${each.total} ${say("pasos", "steps")}`;
        const drop = document.createElement("button");
        drop.type = "button";
        drop.className = "leave";
        drop.textContent = say("Eliminar", "Delete");
        drop.setAttribute("aria-label", `${say("Eliminar el plan", "Delete the plan")}: ${link.textContent}`);
        drop.addEventListener("click", () => {
          keep(PLANS, plans().filter((other) => other.person !== each.person || other.name !== each.name));
          if (same(each)) { location.href = location.pathname; return; }
          list();
          (one(".leave", board) || nickname).focus();
        });
        row.append(link, state, drop);
        return row;
      }));
    };
    one("#plan-nombre").hidden = false;
    nickname.value = named();
    details.addEventListener("submit", (event) => {
      event.preventDefault();
      const chosen = new URLSearchParams(new FormData(details)).toString();
      const next = `${details.getAttribute("action")}?${chosen}${nickname.value.trim() ? `#${encodeURIComponent(nickname.value.trim())}` : ""}`;
      const here = location.pathname + location.search;
      location.href = next;
      if (next.split("#")[0] === here) location.reload();
    });
    if (plan) {
      const state = one(".plan-state", plan);
      const steps = all("[data-step]", plan);
      const names = steps.map((step) => step.dataset.step);
      const done = () => (plans().find(same) || { done: [] }).done.filter((name) => names.includes(name));
      const save = (marks) => keep(PLANS, [...plans().filter((each) => !same(each)), { ...own, href: location.pathname + location.search + location.hash, done: marks, total: names.length }]);
      const draw = () => {
        const marks = done();
        steps.forEach((step) => { const on = marks.includes(step.dataset.step); step.classList.toggle("is-done", on); one("input", step).checked = on; });
        state.textContent = say(`${marks.length} de ${steps.length} pasos completados`, `${marks.length} of ${steps.length} steps done`);
        list();
      };
      steps.forEach((step) => {
        one(".done", step).hidden = false;
        one("input", step).addEventListener("change", (event) => {
          const others = done().filter((name) => name !== step.dataset.step);
          save(event.target.checked ? [...others, step.dataset.step] : others);
          draw();
        });
      });
      const print = one("[data-print]", plan);
      print.hidden = false;
      print.addEventListener("click", () => window.print());
      state.hidden = false;
      if (names.length) save(done());
      draw();
    } else list();
  }

  /* A letter is read here and goes nowhere. The page already holds what may be said of it, with the words that call for it. */
  const reader = one("#lector");
  if (reader) {
    const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    const ENGLISH = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
    const plain = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
    const wordsOf = (from) => from.dataset.words.split("|");
    const placeOf = (said, words) => { for (const word of words) { const at = ` ${said} `.indexOf(` ${word} `); if (at >= 0) return at; } return -1; };
    const advice = wordsOf(reader);
    const denials = reader.dataset.denials.split("|");
    const entry = one("#carta-recibida");
    const paper = one("#carta-texto");
    const found = one("#lectura");
    const part = (name) => one(`[data-part=${name}]`, found);
    const letter = one("#texto-carta", found);
    const mail = one('a[href^="mailto:"]', found);
    const written = { text: letter.textContent, href: mail.getAttribute("href") };
    const sentences = (text) => text.replace(/\r/g, "").split(/(?<=[.!?:;])\s+|\n\s*\n|\n(?=\s*[•\-*])/).map((sentence) => sentence.replace(/\s+/g, " ").trim()).filter(Boolean);
    const datesOf = (sentence) => {
      const low = sentence.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const dates = [];
      const add = (year, month, day) => { const date = new Date(year, month, day); if (date.getMonth() === month && year > 1990 && year < 2100) dates.push(date); };
      for (const [, day, month, year] of low.matchAll(/(\d{1,2})\s+de\s+([a-z]+)\s+(?:de|del)\s+(\d{4})/g)) if (MONTHS.includes(month)) add(+year, MONTHS.indexOf(month), +day);
      for (const [, month, day, year] of low.matchAll(/([a-z]+)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/g)) { const at = ENGLISH.findIndex((name) => name === month || (month.length >= 3 && name.startsWith(month))); if (at >= 0) add(+year, at, +day); }
      for (const [, month, day, year] of low.matchAll(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g)) add(+year, month - 1, +day);
      return dates;
    };
    const long = (date) => (english ? date.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" }) : `${date.getDate()} de ${MONTHS[date.getMonth()]} de ${date.getFullYear()}`);
    const quoted = (sentence) => say(`«${short(sentence)}»`, `“${short(sentence)}”`);
    const short = (sentence) => (sentence.length > 220 ? `${sentence.slice(0, 217).trimEnd()}…` : sentence);
    const reading = (text) => {
      const said = sentences(text).map((sentence) => ({ sentence, words: plain(sentence) }));
      const tells = said.filter(({ words }) => !advice.some((word) => ` ${words}`.includes(` ${word}`)));
      const denied = [];
      const guides = new Set();
      all(".clues li", found).forEach((row) => {
        const words = wordsOf(row);
        const hits = tells.map((each) => ({ ...each, at: placeOf(each.words, words) })).filter(({ at }) => at >= 0);
        /* «Su Seguro Social no fue expuesto» denies as much as «no incluye su Seguro Social». */
        const isDenied = ({ words: line, at }) => denials.includes(line.slice(0, at).split(" ").filter((word) => denials.includes(word)).pop()) || /\b(no fue|no fueron|no se vio|no se vieron|was not|were not|wasn t|weren t)\b/.test(line.slice(at));
        const sure = hits.find((hit) => !isDenied(hit));
        row.hidden = !sure;
        if (sure) { one(".quoted", row).textContent = quoted(sure.sentence); guides.add(row.dataset.guide); } else if (hits.length) denied.push(one("h3", row).textContent);
      });
      const refused = one(".denied", found);
      refused.hidden = !denied.length;
      refused.textContent = denied.length ? `${say("La carta parece decir que esto no se expuso", "The letter seems to say that this was not exposed")}: ${denied.join("; ")}.` : "";
      part("data").hidden = !guides.size && !denied.length;
      let alarms = 0;
      all(".alarms li", found).forEach((row) => { row.hidden = !said.some(({ words }) => placeOf(words, wordsOf(row)) >= 0); alarms += row.hidden ? 0 : 1; });
      part("alarms").hidden = !alarms;
      /* Whoever may be a fraud is not to be answered. */
      part("reply").hidden = alarms > 0;
      part("unsaid").hidden = guides.size > 0 || alarms > 0;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const dates = new Map();
      said.forEach(({ sentence, words }) => datesOf(sentence).forEach((date) => {
        const limit = /\b(antes del|hasta|a mas tardar|fecha limite|vence|by|before|until|deadline|no later than|expires)\b/.test(words) && /inscri|enrol|activ|solicit|monitor|sign up|regist|codigo|code/.test(words);
        const known = dates.get(+date);
        if (!known || (limit && !known.limit)) dates.set(+date, { date, limit, sentence });
      }));
      const ordered = [...dates.values()].sort((a, b) => b.limit - a.limit || a.date - b.date);
      one("ul", part("dates")).replaceChildren(...ordered.map(({ date, limit, sentence }) => {
        const row = document.createElement("li");
        const strong = document.createElement("strong");
        const left = Math.round((date - today) / 86400000);
        strong.textContent = long(date);
        const until = left > 1 ? say(`quedan ${left} días.`, `${left} days left.`) : left === 1 ? say("queda 1 día.", "1 day left.") : left === 0 ? say("vence hoy.", "it ends today.") : say("ya pasó. Pregunte si aún puede inscribirse.", "it has passed. Ask whether you can still sign up.");
        const note = limit ? ` ${say("Fecha límite", "Deadline")}: ${until}` : "";
        const quote = document.createElement("span");
        quote.className = "quoted";
        quote.textContent = quoted(sentence);
        row.append(strong, note, quote);
        return row;
      }));
      part("dates").hidden = !ordered.length;
      /* The day the breach was found starts the deadline. A sentence may hold two dates; the first after the word is its own. */
      const finding = said.filter(({ words }) => /\b(detect|descubr|identific|discover|learned|became aware|supimos|tuvimos conocimiento)/.test(words)).flatMap(({ sentence }) => datesOf(sentence)).filter((date) => date <= today).sort((a, b) => a - b)[0];
      const since = one("#carta-desde");
      const day = finding && [finding.getFullYear(), `${finding.getMonth() + 1}`.padStart(2, "0"), `${finding.getDate()}`.padStart(2, "0")].join("-");
      one("#carta-plazos").href = `${reader.dataset.deadlines}${day ? `?desde=${day}` : ""}`;
      since.hidden = !day;
      since.textContent = day ? say(`El cálculo comienza el ${long(finding)}, cuando la carta dice que se detectó. Al abrirlo se envía solo esa fecha, nunca la carta.`, `The count starts on ${long(finding)}, when the letter says it was detected. Opening it sends only that date, never the letter.`) : "";
      const offer = one("[data-words]", part("offer"));
      const given = said.find(({ words }) => placeOf(words, wordsOf(offer)) >= 0);
      part("offer").hidden = !given;
      offer.textContent = given ? `${quoted(given.sentence)} ${say("Suele ser gratuito. Inscríbase desde la página oficial de la organización y no comparta el código con nadie.", "It is usually free. Sign up from the organization's official page and do not share the code with anyone.")}` : "";
      one("#carta-plan").href = `${reader.dataset.plan}${guides.size ? `?${[...guides].map((guide) => `${guide}=1`).join("&")}` : ""}`;
      const count = all(".clues li:not([hidden])", found).length;
      const kinds = count === 1 ? say("1 tipo de dato", "1 kind of data") : say(`${count} tipos de datos`, `${count} kinds of data`);
      one(".letter-state").textContent = count ? `${say("Menciona", "It mentions")} ${kinds}${alarms ? say(" y tiene señales de alerta", " and has warning signs") : ""}.` : alarms ? say("Tiene señales de alerta.", "It has warning signs.") : say("No se reconoció ningún dato expuesto en el texto.", "No exposed data was recognized in the text.");
      return plain(text);
    };
    const BLANK = say("[organización]", "[organization]");
    const sender = (text) => {
      const about = one("p", part("organization"));
      const show = (name, ...content) => {
        about.replaceChildren(...content);
        part("organization").hidden = false;
        letter.textContent = name ? written.text.replace(BLANK, name) : written.text;
        mail.setAttribute("href", name ? written.href.replace(encodeURIComponent(BLANK), encodeURIComponent(name)) : written.href);
      };
      const link = (href, label) => { const made = document.createElement("a"); made.href = href; made.textContent = label; return made; };
      part("organization").hidden = true;
      return everyone(true).then((tiles) => {
        const known = tiles.map(({ tile, told }) => ({ told, href: one("h3 a", tile).getAttribute("href"), name: one("h3", tile).textContent })).map((each) => ({ ...each, at: ` ${text} `.indexOf(` ${plain(each.name)} `) })).filter(({ at }) => at >= 0).sort((a, b) => a.at - b.at || b.name.length - a.name.length)[0];
        if (known) show(known.name, `${known.name} ${say("figura en este registro", "is in this registry")}: ${known.told}. `, link(known.href, say("Ver sus casos", "See its cases")));
        else show("", say("No se reconoció en la carta a ninguna organización del registro. Eso no significa que la carta sea falsa. ", "No organization in the registry was recognized in the letter. That does not mean the letter is fake. "), link(reader.dataset.organizations, say("Buscar en el registro", "Search the registry")), say(" o ", " or "), link(reader.dataset.tip, say("informar esta brecha", "report this breach")), ".");
      }).catch(() => show("", say("No fue posible consultar el registro para identificar a la organización. El resto de la lectura no lo necesita.", "The registry could not be reached to identify the organization. The rest of the reading does not need it.")));
    };
    const EXAMPLE = say("CARTA INVENTADA COMO EJEMPLO\n\nEstimado paciente:\n\nLe escribimos para informarle de un incidente de seguridad ocurrido en el Hospital Ejemplo. El 3 de octubre de 2026 detectamos que una persona no autorizada accedió a nuestros sistemas.\n\nLa información afectada incluye su nombre, su número de Seguro Social, su fecha de nacimiento y su diagnóstico. Su tarjeta de crédito no fue afectada.\n\nLe ofrecemos 12 meses de monitoreo de crédito sin costo. Debe inscribirse antes del 28 de febrero de 2027 con el código que aparece al final.\n\nAtentamente,\nHospital Ejemplo", "LETTER MADE UP AS AN EXAMPLE\n\nDear patient:\n\nWe are writing to tell you about a security incident at Example Hospital. On October 3, 2026 we detected that an unauthorized person accessed our systems.\n\nThe information involved includes your name, your Social Security number, your date of birth, and your diagnosis. Your credit card was not affected.\n\nWe are offering you 12 months of credit monitoring at no cost. You must enroll by February 28, 2027 with the code at the end.\n\nSincerely,\nExample Hospital");
    reader.hidden = false;
    entry.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!paper.value.trim()) { paper.focus(); return; }
      const text = reading(paper.value);
      sender(text);
      found.hidden = false;
      one(".letter-title", found).focus({ preventScroll: true });
      one(".letter-title", found).scrollIntoView({ block: "start" });
    });
    one("#carta-ejemplo").addEventListener("click", () => { paper.value = EXAMPLE; entry.requestSubmit(); });
  }

  /* The page read aloud, one block at a time, with a voice of the device. */
  const adjust = one("[data-adjust]");
  const voices = window.speechSynthesis;
  const speech = { bar: null, turn: 0 };
  const hush = () => {
    speech.turn += 1;
    if (voices) voices.cancel();
    all(".is-read").forEach((block) => block.classList.remove("is-read"));
    if (speech.bar) { speech.bar.remove(); speech.bar = null; }
  };
  const aloud = (blocks) => {
    hush();
    const turn = speech.turn;
    const voice = (english ? ["en-US", "en"] : ["es-PR", "es-US", "es-MX", "es"]).map((want) => voices.getVoices().find((each) => each.lang.replace("_", "-").startsWith(want))).find(Boolean);
    const bar = document.createElement("div");
    bar.className = "player";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", say("Lectura en voz alta", "Reading aloud"));
    const button = (label, act) => { const made = document.createElement("button"); made.type = "button"; made.className = "button button-small"; made.textContent = label; made.addEventListener("click", act); bar.append(made); return made; };
    const pause = button(say("Pausar", "Pause"), () => { if (voices.paused) { voices.resume(); pause.textContent = say("Pausar", "Pause"); } else { voices.pause(); pause.textContent = say("Continuar", "Continue"); } });
    button(say("Detener", "Stop"), () => { hush(); adjust.focus({ preventScroll: true }); });
    (one("dialog[open]") || document.body).append(bar);
    speech.bar = bar;
    const next = (at) => {
      if (turn !== speech.turn) return;
      all(".is-read").forEach((block) => block.classList.remove("is-read"));
      if (at >= blocks.length) { hush(); return; }
      const block = blocks[at];
      const words = new SpeechSynthesisUtterance(block.innerText.replace(/\s+/g, " ").trim());
      words.lang = voice ? voice.lang : say("es-US", "en-US");
      if (voice) words.voice = voice;
      words.rate = { lenta: 0.7, rapida: 1.25 }[root.dataset.voice] || 0.95;
      words.onend = () => next(at + 1);
      words.onerror = () => { if (turn === speech.turn) hush(); };
      block.classList.add("is-read");
      block.scrollIntoView({ block: "center", behavior: still() ? "auto" : "smooth" });
      voices.speak(words);
    };
    next(0);
  };
  const legible = (from) => all("h1, h2, h3, p, li, dt, dd, th, td, pre", from).filter((block) => !one("h1, h2, h3, p, li, dt, dd, th, td, pre", block) && !block.closest("form, nav, [aria-hidden=true], .sr") && block.offsetParent && block.innerText.trim());
  if (voices) {
    voices.getVoices();
    window.addEventListener("pagehide", hush);
  }

  /* The accessibility panel. It is drawn once, in its own page, and opens here as a window over any other, with the
     page in sight: each choice shows at once. What is chosen is written on the document by the script that runs first. */
  const settle = (panel, before) => {
    const listen = one("[data-listen]", panel);
    if (voices) listen.addEventListener("click", () => { before(); aloud(legible(one("main"))); });
    else listen.remove();
    const form = one("form", panel);
    const profiles = all("[data-profile]", form).map((button) => [button, Object.fromEntries(new URLSearchParams(button.dataset.profile))]);
    const fields = () => [...form.elements].filter((field) => field.name);
    const chosen = () => Object.fromEntries(fields().filter((field) => field.checked && field.value).map((field) => [field.name, field.value]));
    const same = (left, right) => Object.keys(left).length === Object.keys(right).length && Object.keys(left).every((name) => left[name] === right[name]);
    const draw = (values) => {
      fields().forEach((field) => { field.checked = field.type === "radio" ? field.value === (values[field.name] || "") : field.value === values[field.name]; });
      profiles.forEach(([button, wanted]) => button.setAttribute("aria-pressed", String(same(wanted, values))));
    };
    const take = (values) => { keep("ajustes", values); dispatchEvent(new CustomEvent("ajustes", { detail: values })); };
    form.addEventListener("change", () => take(chosen()));
    form.addEventListener("submit", (event) => event.preventDefault());
    form.addEventListener("reset", (event) => { event.preventDefault(); take({}); said.textContent = say("Se restablecieron todas las opciones.", "Every option was reset."); });
    profiles.forEach(([button, wanted]) => button.addEventListener("click", () => {
      const off = button.getAttribute("aria-pressed") === "true";
      take(off ? {} : wanted);
      said.textContent = `${one("strong", button).textContent}: ${off ? say("desactivado", "off") : say("activado", "on")}.`;
    }));
    addEventListener("ajustes", (event) => draw(event.detail));
    draw(kept("ajustes", {}));
  };
  const standing = one(".adjust");
  if (standing) settle(standing, () => {});
  else {
    let frame = null;
    adjust.setAttribute("role", "button");
    adjust.setAttribute("aria-haspopup", "dialog");
    adjust.addEventListener("keydown", (event) => { if (event.key === " ") { event.preventDefault(); adjust.click(); } });
    adjust.addEventListener("click", async (event) => {
      if (plain(event)) return;
      event.preventDefault();
      if (!frame) {
        let panel;
        try { panel = one(".adjust", await pageAt(adjust.href)); } catch { location.href = adjust.href; return; }
        if (frame) return;
        frame = document.createElement("dialog");
        frame.className = "adjust-window";
        frame.setAttribute("aria-labelledby", "opciones-titulo");
        const close = document.createElement("button");
        close.type = "button";
        close.className = "assistant-tool";
        close.textContent = say("Cerrar", "Close");
        close.addEventListener("click", () => frame.close());
        one(".adjust-head", panel).append(close);
        panel.removeAttribute("aria-labelledby");
        frame.append(panel);
        frame.addEventListener("close", () => adjust.focus({ preventScroll: true }));
        frame.addEventListener("click", (pressed) => { if (pressed.target === frame) frame.close(); });
        document.body.append(frame);
        settle(panel, () => frame.close());
      }
      if (frame.open) return;
      frame.showModal();
      one("h2", frame).focus({ preventScroll: true });
    });
  }

  /* A rule under the line being read, or a band with the rest in shade. It follows the pointer, a finger, and the
     keyboard. */
  const guide = document.createElement("div");
  guide.className = "guide";
  guide.setAttribute("aria-hidden", "true");
  document.body.append(guide);
  const lead = (y) => { if (root.dataset.guide) guide.style.top = `${y}px`; };
  addEventListener("pointermove", (event) => lead(event.clientY), { passive: true });
  addEventListener("pointerdown", (event) => lead(event.clientY), { passive: true });
  addEventListener("focusin", (event) => { if (event.target.matches(":focus-visible")) { const box = event.target.getBoundingClientRect(); lead(box.top + box.height / 2); } });

  /* The worker keeps the guides for when there is no connection. It is asked for only by those who follow or plan something. */
  const version = new URL(one('script[src*="site.js"]').src).searchParams.get("v");
  const working = () => ("serviceWorker" in navigator ? navigator.serviceWorker.register(`/trabajador.js?v=${version}`).then(() => navigator.serviceWorker.ready) : Promise.reject(new Error("none")));
  if (read().length || plans().length) working().catch(() => {});
  const alerts = one("#avisos");
  if (alerts) {
    const button = one("button", alerts);
    const label = one("span", button);
    const tell = (text) => { one(".alerts-state", alerts).textContent = text; };
    let offer = null;
    window.addEventListener("beforeinstallprompt", (event) => { event.preventDefault(); offer = event; });
    alerts.hidden = false;
    const able = "serviceWorker" in navigator && "Notification" in window && "PeriodicSyncManager" in window;
    if (!able) {
      button.parentElement.remove();
      tell(say("Este navegador no permite revisar el registro por su cuenta; hoy lo permiten Chrome y Edge en Android y en computadoras. Aquí, la campana le indicará las novedades cuando abra el sitio.", "This browser cannot check the registry on its own; today Chrome and Edge can, on Android and on computers. Here, the bell will tell you the news when you open the site."));
    } else {
      const active = () => navigator.serviceWorker.getRegistration().then((worker) => (worker && worker.periodicSync ? worker.periodicSync.getTags() : [])).then((tags) => tags.includes("casos") && Notification.permission === "granted");
      const draw = () => active().then((on) => { label.textContent = on ? say("Desactivar avisos", "Turn off notices") : say("Activar avisos", "Turn on notices"); button.setAttribute("aria-pressed", String(on)); return on; });
      draw();
      button.addEventListener("click", async () => {
        button.disabled = true;
        try {
          if (await active()) {
            await (await navigator.serviceWorker.ready).periodicSync.unregister("casos");
            tell(say("Avisos desactivados.", "Notices turned off."));
          } else if (await Notification.requestPermission() !== "granted") {
            tell(say("El navegador tiene bloqueados los avisos de este sitio. Puede permitirlos en la configuración del navegador.", "The browser is blocking notices from this site. You can allow them in the browser's settings."));
          } else {
            const worker = await working();
            await note();
            await worker.periodicSync.register("casos", { minInterval: DAY });
            tell(read().length ? say("Avisos activados. El navegador decide el momento exacto de cada revisión.", "Notices turned on. The browser decides exactly when each check happens.") : say("Avisos activados. Ahora siga a una organización para recibirlos.", "Notices turned on. Now follow an organization to get them."));
          }
        } catch {
          if (offer) { offer.prompt(); offer = null; }
          tell(say("Para recibir avisos, instale primero el sitio: abra el menú del navegador y elija «Instalar» o «Agregar a la pantalla de inicio». Después, active los avisos desde ahí.", "To get notices, first install the site: open the browser's menu and choose “Install” or “Add to Home screen”. Then turn on notices from there."));
        }
        button.disabled = false;
        draw();
      });
    }
  }

  /* The letter goes to the clipboard. */
  all("[data-copy]").forEach((button) => {
    const label = one("span", button);
    const original = label.textContent;
    button.hidden = false;
    button.addEventListener("click", async () => {
      const letter = document.getElementById(button.dataset.copy);
      try {
        await navigator.clipboard.writeText(letter.textContent);
        label.textContent = say("Copiado", "Copied");
      } catch {
        getSelection().selectAllChildren(letter);
        label.textContent = say("Seleccione el texto y cópielo", "Select the text and copy it");
      }
      setTimeout(() => { label.textContent = original; }, 2500);
    });
  });

  /* The charts answer the pointer with a script of their own, which a chart inside another site also uses. */
  if (one("[data-tip]")) {
    const drawing = document.createElement("script");
    drawing.src = document.currentScript.src.replace("site.js", "graficas.js");
    document.head.append(drawing);
  }

  /* The flag behind each banner: cloth in the wind, lit from the upper left. The style sheet already shows it
     still; it starts to move once the page is ready, and only where a graphics processor draws it. */
  const VERTEX = "attribute vec2 at;void main(){gl_Position=vec4(at,0.,1.);}";
  const CLOTH = `
    precision highp float;
    uniform vec2 size; uniform float time; uniform float near; uniform float narrow;
    float height(vec2 p) {
      float t = time * .42;
      p.y += .10 * sin(p.x * 1.7 - t * .9);
      float swell = sin(p.x * 2.3 + p.y * 1.5 - t * 1.6) * .50;
      swell += sin(p.x * 4.1 - p.y * 2.2 - t * 2.1 + 1.3 * sin(p.y * 1.4 + t * .5)) * .24;
      swell += sin(p.x * 7.3 + p.y * 3.1 - t * 2.9 + sin(p.x * 1.9 - t)) * .085;
      return swell;
    }
    void main() {
      vec2 uv = gl_FragCoord.xy / size;
      vec2 p = vec2((uv.x - .5) * size.x, (uv.y - .5) * size.y) / 620.;
      float a = -.30;
      p = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
      float h = height(p);
      vec2 e = vec2(.012, 0.);
      vec2 slope = vec2(height(p + e.xy) - h, height(p + e.yx) - h) / e.x;
      vec3 normal = normalize(vec3(-slope * .34, 1.));
      float across = (p.y + h * .085 + .06) / .235;
      float edge = fwidthish(across);
      float band = abs(fract(across * .5) * 2. - 1.);
      float stripe = smoothstep(.5 - edge, .5 + edge, band);
      vec3 red = vec3(.735, .055, .155), white = vec3(.80, .825, .87);
      vec3 cloth = mix(red, white, stripe);
      vec3 light = normalize(vec3(-.55, .62, .72));
      float lit = clamp(dot(normal, light), 0., 1.);
      float sheen = pow(clamp(dot(reflect(-light, normal), vec3(0., 0., 1.)), 0., 1.), 18.);
      cloth *= .20 + 1.0 * lit;
      cloth *= .86 + .22 * smoothstep(-.7, .6, h);
      cloth += sheen * .045;
      vec3 deep = vec3(.024, .102, .208);
      float seen = mix(smoothstep(near, near + .42, uv.x + (uv.y - .5) * .12), smoothstep(.3, 1.15, uv.x) * .42, narrow);
      vec3 colour = mix(deep, mix(cloth, cloth * vec3(.80, .88, 1.04), .35), seen);
      colour += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
      gl_FragColor = vec4(colour, 1.);
    }`.replace("fwidthish(across)", "2.2 / (620. * .235)");
  const compile = (gl) => {
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, CLOTH]].forEach(([kind, source]) => {
      const shader = gl.createShader(kind);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
  };
  const raise = () => all("[data-flag]").forEach((banner) => {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
    const program = gl && compile(gl);
    if (!program) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(program, "at");
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name) => gl.getUniformLocation(program, name);
    const [size, time, near, narrow] = ["size", "time", "near", "narrow"].map(uniform);
    canvas.setAttribute("aria-hidden", "true");
    banner.prepend(canvas);
    const hero = banner.dataset.flag === "hero";
    let clock = 9;
    let last = 0;
    let asked = 0;
    let visible = true;
    let slow = 0;
    const draw = () => {
      gl.uniform1f(time, clock);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const fit = () => {
      canvas.width = Math.max(1, banner.clientWidth);
      canvas.height = Math.max(1, banner.clientHeight);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1f(near, hero ? 0.4 : 0.54);
      gl.uniform1f(narrow, banner.clientWidth < 1000 ? 1 : 0);
      draw();
    };
    const moving = () => visible && !still() && slow < 12;
    const tick = (now) => {
      asked = 0;
      const passed = now - last;
      if (passed >= 32) {
        /* A device that cannot keep up keeps the flag, without the motion. */
        if (last && passed > 120 && passed < 1000) slow += 1;
        clock += Math.min(passed, 60) / 1000;
        last = now;
        draw();
      }
      wake();
    };
    const wake = () => { if (!asked && moving()) asked = requestAnimationFrame(tick); };
    new ResizeObserver(fit).observe(banner);
    new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; last = 0; wake(); }).observe(banner);
    device.addEventListener("change", wake);
    addEventListener("ajustes", wake);
    canvas.addEventListener("webglcontextlost", () => { visible = false; canvas.remove(); });
  });
  const idle = window.requestIdleCallback || ((run) => setTimeout(run, 200));
  if (document.readyState === "complete") idle(raise); else addEventListener("load", () => idle(raise));
})();
