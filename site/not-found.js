/*
 * @summary On 404.html only: sends an old path such as /map or /explore to the app's "#" address.
 * Syntax: an IIFE (a function run at once) so no name leaks; `document.currentScript.src` is this
 *   file's own address, which ends in "site/not-found.js", so the part before it is the site base.
 *   `location.replace` swaps the address without adding a history entry.
 * Logic: the app's screens live at /#map, /#neighborhoods and so on. Someone who types or is sent
 *   /map gets GitHub Pages' 404.html; if the first part of the path is the name of an app screen,
 *   go to that screen. Anything else stays on the 404 page, whose links work without this file.
 * Connection: loaded with <script defer src> by template.mjs (renderNotFound); allowed by
 *   script-src 'self'. The screen names are the ones in src/App.tsx (`screens`). Keep both in step.
 */
(function () {
  var screens = ["landing", "explore", "property", "compare", "decision", "shortlist", "landlords", "neighborhoods", "map", "contact"];
  var script = document.currentScript;
  if (!script || !script.src) return;
  var base = new URL(script.src).pathname.replace(/site\/not-found\.js$/, "");
  var rest = location.pathname.indexOf(base) === 0 ? location.pathname.slice(base.length) : "";
  var first = rest.split("/")[0].toLowerCase();
  if (screens.indexOf(first) !== -1) location.replace(base + "#" + first);
})();
