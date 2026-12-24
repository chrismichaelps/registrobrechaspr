/* Keeps the guides in the device and, once a day at most, looks for new cases of the organizations followed. It asks
   for the list of every organization, so the site never learns which ones matter here. */
"use strict";

const VERSION = new URL(self.location).searchParams.get("v");
const SHELL = `guias-${VERSION}`;
const NOTES = "avisos";
const FOLLOWED = "/avisos/seguidas";
const LIST = "/mis-organizaciones/lista";
const AWAY = "/sin-conexion";
const ENGLISH = "/en/offline";
const PAGES = [AWAY, "/accesibilidad", "/carta", "/plan", "/guias", "/guias/seguro-social", "/guias/tarjeta", "/guias/contrasenas", "/guias/informacion-medica", "/guias/phishing",
  ENGLISH, "/en/accessibility", "/en/letter", "/en/plan", "/en/protection", "/en/protection/social-security", "/en/protection/card", "/en/protection/passwords", "/en/protection/medical-information", "/en/protection/phishing"];
const FILES = [`/assets/js/ajustes.js?v=${VERSION}`, `/assets/css/site.css?v=${VERSION}`, `/assets/js/site.js?v=${VERSION}`, `/assets/brand/mark.svg?v=${VERSION}`, `/assets/brand/mark-light.svg?v=${VERSION}`, "/assets/fonts/public-sans.woff2"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(SHELL).then((shell) => shell.addAll([...PAGES, ...FILES, LIST])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((names) => Promise.all(names.filter((name) => name !== SHELL && name !== NOTES).map((name) => caches.delete(name)))).then(() => self.clients.claim()));
});

/* The network always comes first: what is kept is only for when there is none. */
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const address = new URL(request.url);
  if (request.method !== "GET" || address.origin !== self.location.origin) return;
  const known = PAGES.includes(address.pathname) || FILES.includes(address.pathname + address.search) || address.pathname === LIST;
  if (request.mode !== "navigate" && !known) return;
  event.respondWith(fetch(request).catch(async () => {
    const shell = await caches.open(SHELL);
    const chosen = ["/plan", "/en/plan"].includes(address.pathname) && address.search;
    return (known && !chosen && await shell.match(address.pathname + (FILES.includes(address.pathname + address.search) ? address.search : ""))) || (request.mode === "navigate" ? shell.match(/^\/en(\/|$)/.test(address.pathname) ? ENGLISH : AWAY) : Response.error());
  }));
});

const look = async () => {
  const notes = await caches.open(NOTES);
  const kept = await notes.match(FOLLOWED);
  if (!kept) return;
  const { english, seen } = await kept.json();
  const answer = await fetch(LIST);
  if (!answer.ok) return;
  const text = await answer.text();
  const news = [];
  for (const [, slug, name, cases] of text.matchAll(/<a href="\/organizacion\/([a-z0-9-]+)">([^<]*)<\/a>[\s\S]*?class="tile-count" data-cases="([^"]*)"/g)) {
    if (!(slug in seen)) continue;
    if (seen[slug] && seen[slug] !== cases) news.push({ slug, name });
    seen[slug] = cases;
  }
  await notes.put(FOLLOWED, new Response(JSON.stringify({ english, seen })));
  const plain = (name) => name.replace(/&amp;/g, "&").replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"');
  await Promise.all(news.map(({ slug, name }) => self.registration.showNotification(`${english ? "News about" : "Novedades sobre"} ${plain(name)}`, {
    body: english ? "Its page in the registry changed. See what was published." : "Cambió su ficha en el registro. Consulte qué se publicó.", tag: slug, lang: english ? "en" : "es", icon: `/assets/brand/icon-192.png?v=${VERSION}`, data: `${english ? "/en/organization" : "/organizacion"}/${slug}`,
  })));
};
self.addEventListener("periodicsync", (event) => { if (event.tag === "casos") event.waitUntil(look()); });
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(event.notification.data));
});
