/* Applies what each reader chose in the accessibility panel before the page is drawn. */
(() => {
  "use strict";
  const root = document.documentElement;
  const stored = () => { try { return JSON.parse(localStorage.getItem("ajustes")) || {}; } catch { return {}; } };
  let applied = [];
  const apply = (chosen) => {
    applied.forEach((name) => delete root.dataset[name]);
    applied = Object.keys(chosen).filter((name) => /^[a-z]+$/.test(name) && /^[a-z0-9]+$/.test(chosen[name]));
    applied.forEach((name) => { root.dataset[name] = chosen[name]; });
  };
  apply(stored());
  /* A choice made here, in another tab, or on a page the browser had put away. */
  addEventListener("ajustes", (event) => apply(event.detail));
  addEventListener("storage", (event) => { if (event.key === "ajustes") dispatchEvent(new CustomEvent("ajustes", { detail: stored() })); });
  addEventListener("pageshow", (event) => { if (event.persisted) dispatchEvent(new CustomEvent("ajustes", { detail: stored() })); });
})();
