/* What a chart answers to the pointer, on the site and inside other pages. */
(() => {
  "use strict";

  const one = (selector, from = document) => from.querySelector(selector);
  const all = (selector, from = document) => [...from.querySelectorAll(selector)];
  const root = document.documentElement;
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches || root.dataset.motion === "quieto";
  root.classList.add("has-script");

  /* The value of a chart column or a state, beside the pointer. */
  const marks = all("[data-tip]");
  if (marks.length) {
    const tip = document.createElement("div");
    tip.className = "tip";
    tip.hidden = true;
    tip.setAttribute("aria-hidden", "true");
    document.body.append(tip);
    const hide = () => { tip.hidden = true; };
    const tell = ({ dataset }, { clientX, clientY }) => {
      const name = document.createElement("strong");
      name.textContent = dataset.name;
      tip.replaceChildren(...(dataset.name ? [name] : []), dataset.tip);
      tip.hidden = false;
      const room = innerWidth - tip.offsetWidth - 8;
      const above = clientY - tip.offsetHeight - 14;
      tip.style.left = `${Math.max(8, Math.min(clientX - tip.offsetWidth / 2, room))}px`;
      tip.style.top = `${above < 8 ? clientY + 22 : above}px`;
    };
    marks.filter((mark) => !mark.dataset.name).forEach((mark) => {
      mark.addEventListener("pointermove", (event) => tell(mark, event));
      mark.addEventListener("pointerleave", hide);
    });
    addEventListener("scroll", hide, { passive: true });

    /* The map: the state under the pointer rises and its row lights up, and a row raises its state. A finger
       reads a state with one tap and opens it with the next. */
    all("[data-country]").forEach((country) => {
      const regions = new Map(all(".region", country).map((region) => [region.dataset.name, region]));
      const rows = new Map(all(".ranking-name", country).map((name) => [name.textContent, name.closest("li")]));
      const raised = one(".raised", country);
      let current = "";
      const raise = (name) => {
        if (name === current) return;
        if (rows.has(current)) rows.get(current).classList.remove("is-on");
        if (rows.has(name)) rows.get(name).classList.add("is-on");
        current = name;
        const region = regions.get(name);
        raised.classList.toggle("is-up", Boolean(region));
        if (!region) return;
        raised.setAttribute("d", region.getAttribute("d"));
        raised.setAttribute("fill", region.getAttribute("fill"));
        if (!still()) raised.animate([{ transform: "scale(1)" }, {}], { duration: 180, easing: "cubic-bezier(0.2, 0.9, 0.25, 1)" });
      };
      const rest = () => { raise(""); hide(); };
      regions.forEach((region, name) => {
        region.addEventListener("pointermove", (event) => { if (event.pointerType !== "touch") { raise(name); tell(region, event); } });
        region.addEventListener("pointerleave", (event) => { if (event.pointerType !== "touch") rest(); });
        region.addEventListener("click", (event) => {
          if (event.pointerType !== "touch") return;
          if (name !== current) event.preventDefault();
          raise(name);
          tell(region, event);
        });
      });
      rows.forEach((row, name) => {
        row.addEventListener("pointerenter", () => raise(name));
        row.addEventListener("pointerleave", () => raise(""));
        row.addEventListener("focusin", () => raise(name));
        row.addEventListener("focusout", () => raise(""));
      });
      document.addEventListener("pointerdown", (event) => { if (event.pointerType === "touch" && !event.target.closest(".region")) rest(); });
      const map = one(".map", country);
      if (map.getBoundingClientRect().top < innerHeight) return;
      map.classList.add("is-waiting");
      const seen = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { map.classList.remove("is-waiting"); seen.disconnect(); } }, { rootMargin: "0px 0px -18% 0px" });
      seen.observe(map);
    });
  }
})();
