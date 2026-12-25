const GITHUB = "https://github.com/NeelPPatel05";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- background clock, always in New Jersey time ----
const eastern = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  hourCycle: "h23",
  year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit",
  timeZoneName: "short", // EST in winter, EDT in summer
});

function tick() {
  const now = new Date();
  const t = Object.fromEntries(eastern.formatToParts(now).map((p) => [p.type, p.value]));
  const s = Number(t.second);
  const m = Number(t.minute) + s / 60;
  const h = (Number(t.hour) % 12) + m / 60;
  document.getElementById("second").style.rotate = `${s * 6}deg`;
  document.getElementById("minute").style.rotate = `${m * 6}deg`;
  document.getElementById("hour").style.rotate = `${h * 30}deg`;
  document.getElementById("stamp").textContent =
    `${t.month}/${t.day}/${t.year}  ${t.hour}:${t.minute}:${t.second} ${t.timeZoneName}`;

  // wait for the start of the next second so the hand never drifts
  setTimeout(tick, 1000 - now.getMilliseconds());
}
tick();

// ---- terminal menu ----
// url opens a link, window opens the popup, menu opens another list
const menus = {
  main: {
    command: "ls",
    items: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/neel-patel-1b29652a6" },
      { label: "GitHub", menu: "github" },
      { label: "Resume", window: true },
      { label: "Other Pages", menu: "pages" },
    ],
  },
  github: {
    command: "ls github",
    items: [
      { label: "My profile", detail: "NeelPPatel05", url: GITHUB },
      { label: "Termiball", detail: "live NBA scores", url: `${GITHUB}/Termiball` },
      { label: "mysh", detail: "a Unix shell in C", url: `${GITHUB}/myshell` },
      { label: "nimd", detail: "a multiplayer game server", url: `${GITHUB}/Nim-game` },
      { label: "Reliable UDP", detail: "delivery that survives loss", url: `${GITHUB}/reliable-udp` },
      { label: "More", detail: "all my repos", url: `${GITHUB}?tab=repositories` },
      { label: "..", detail: "back", menu: "main" },
    ],
  },
  // other pages on this site, each one lives in its own folder
  pages: {
    command: "ls pages",
    items: [
      { label: "Label Maker", detail: "prints to a Phomemo D30", url: "label-maker/" },
      { label: "..", detail: "back", menu: "main" },
    ],
  },
};

const historyEl = document.getElementById("history");
const menuEl = document.getElementById("menu");

let current = "main";
let selected = 0;
let typing = 0;

const options = () => [...menuEl.querySelectorAll("a, button")];

function select(index, focus) {
  selected = index;
  options().forEach((el, i) => {
    el.classList.toggle("selected", i === index);
    el.tabIndex = i === index ? 0 : -1;
  });
  if (focus) options()[index].focus({ preventScroll: true });
}

function buildItem(item, index) {
  const el = document.createElement(item.url ? "a" : "button");
  if (item.url) {
    el.href = item.url;
    el.target = "_blank";
    el.rel = "noopener";
  } else {
    el.type = "button";
    el.addEventListener("click", () => {
      if (item.menu) openMenu(item.menu, true);
      else openResume(el);
    });
  }

  const label = document.createElement("span");
  label.className = "label";
  label.textContent = item.label;
  el.append(label);

  if (item.detail) {
    const detail = document.createElement("span");
    detail.className = "detail";
    detail.textContent = item.detail;
    el.append(detail);
  }

  el.addEventListener("pointermove", () => { if (selected !== index) select(index); });
  el.addEventListener("focus", () => select(index));

  const li = document.createElement("li");
  li.append(el);
  return li;
}

function openMenu(name, focus) {
  const from = current;
  current = name;

  const command = menus[name].command;
  const typed = document.createElement("span");
  const prompt = document.createElement("span");
  prompt.className = "prompt";
  prompt.textContent = "neel@portfolio:~$ ";
  historyEl.replaceChildren(prompt, typed);

  menuEl.replaceChildren(...menus[name].items.map(buildItem));
  // land back on the line that opened the list
  const start = Math.max(0, menus[name].items.findIndex((item) => item.menu === from));
  select(name === "main" ? start : 0, focus);

  clearInterval(typing);
  if (reducedMotion) {
    typed.textContent = command;
    return;
  }
  let n = 0;
  typing = setInterval(() => {
    typed.textContent = command.slice(0, ++n);
    if (n >= command.length) clearInterval(typing);
  }, 28);
}

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Escape" && !resumeEl.hidden) return closeResume();
  const inMenu = menuEl.contains(document.activeElement);
  // arrows work right away, but only while the terminal is on screen
  const idle = document.activeElement === document.body && menuEl.getBoundingClientRect().top > 0;
  if (!inMenu && !idle) return;

  const last = options().length - 1;
  const item = menus[current].items[selected];

  if (e.key === "ArrowDown" && selected < last) select(selected + 1, true);
  else if (e.key === "ArrowUp" && selected > 0) select(selected - 1, true);
  else if (e.key === "ArrowRight" && item.menu && current === "main") openMenu(item.menu, true);
  else if ((e.key === "ArrowLeft" || e.key === "Escape") && current !== "main") openMenu("main", true);
  else if (e.key === "Enter" && !inMenu) options()[selected].click();
  else return; // past either end, let the page scroll

  e.preventDefault();
});

openMenu("main", false);

// ---- resume window ----
const resumeEl = document.getElementById("resume");
const resumeBar = document.getElementById("resume-bar");
const resumePage = document.getElementById("resume-page");
let resumeOpener = null;
let resumeAt = { x: 0, y: 0 };
let closing = null;

// keep enough of the title bar on screen to grab it again
function placeResume(x, y) {
  const w = resumeEl.offsetWidth;
  resumeAt = {
    x: Math.min(innerWidth - 120, Math.max(120 - w, x)),
    y: Math.min(innerHeight - resumeBar.offsetHeight, Math.max(0, y)),
  };
  resumeEl.style.translate = `${resumeAt.x}px ${resumeAt.y}px`;
}

function loadResume() {
  if (resumePage.firstChild) return;
  if (navigator.pdfViewerEnabled === false) {
    const p = document.createElement("p");
    p.textContent = "This browser can't preview PDFs. Download it or open the full page below.";
    resumePage.append(p);
    return;
  }
  const frame = document.createElement("iframe");
  frame.title = "Neel Patel's resume";
  // Firefox and Chrome read different options, so pass the right set
  const view = navigator.userAgent.includes("Firefox") ? "pagemode=none&zoom=page-width" : "toolbar=0&navpanes=0&view=FitH";
  frame.src = `assets/Neel_Patel_Resume.pdf#${view}`;
  resumePage.append(frame);
}

// grow out of the menu line that was clicked, and shrink back into it
function morph(reverse) {
  const from = resumeOpener.getBoundingClientRect();
  const w = resumeEl.offsetWidth;
  const h = resumeEl.offsetHeight;
  const small = {
    transformOrigin: "0 0",
    transform: `translate(${from.left - resumeAt.x}px, ${from.top - resumeAt.y}px) scale(${from.width / w}, ${from.height / h})`,
    opacity: 0.2,
  };
  const full = { transformOrigin: "0 0", transform: "none", opacity: 1 };
  return resumeEl.animate(reverse ? [full, small] : [small, full], {
    duration: reducedMotion ? 0 : reverse ? 220 : 380,
    easing: reverse ? "ease-in" : "cubic-bezier(.2, .9, .25, 1.05)",
  });
}

function openResume(opener) {
  if (closing) closing.cancel();
  if (resumeEl.hidden) {
    resumeOpener = opener;
    resumeEl.hidden = false;
    loadResume();
    placeResume((innerWidth - resumeEl.offsetWidth) / 2, (innerHeight - resumeEl.offsetHeight) / 2);
    // ignore clicks until it's fully open, so a double click can't hit a button on the way
    resumeEl.inert = true;
    morph(false).finished.catch(() => {}).then(() => setTimeout(() => {
      resumeEl.inert = false;
      resumeEl.focus({ preventScroll: true });
    }, 150));
    return;
  }
  resumeEl.focus({ preventScroll: true });
}

function closeResume() {
  if (closing) return;
  // the menu may have been rebuilt since the window opened
  if (!resumeOpener.isConnected) resumeOpener = options()[selected];
  closing = morph(true);
  closing.onfinish = () => {
    resumeEl.hidden = true;
    closing = null;
    resumeOpener.focus({ preventScroll: true });
  };
  closing.oncancel = () => { closing = null; };
}

document.getElementById("resume-close").addEventListener("click", closeResume);

resumeBar.addEventListener("pointerdown", (e) => {
  if (e.button !== 0 || e.target.closest("button")) return;
  const dx = e.clientX - resumeAt.x;
  const dy = e.clientY - resumeAt.y;
  const move = (m) => placeResume(m.clientX - dx, m.clientY - dy);
  const stop = () => {
    resumeEl.classList.remove("dragging");
    resumeBar.removeEventListener("pointermove", move);
  };
  resumeBar.setPointerCapture(e.pointerId);
  resumeEl.classList.add("dragging");
  resumeBar.addEventListener("pointermove", move);
  resumeBar.addEventListener("lostpointercapture", stop, { once: true });
});

addEventListener("resize", () => { if (!resumeEl.hidden) placeResume(resumeAt.x, resumeAt.y); });

// ---- cards tilt toward the cursor ----
function tilt(el, max) {
  el.addEventListener("pointermove", (e) => {
    // measure the outer element, since only its child tilts
    const box = el.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
    const y = Math.min(1, Math.max(0, (e.clientY - box.top) / box.height));
    el.classList.add("tilting");
    el.style.setProperty("--ry", ((x - 0.5) * 2 * max).toFixed(2));
    el.style.setProperty("--rx", ((0.5 - y) * 2 * max).toFixed(2));
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  });

  el.addEventListener("pointerleave", () => {
    el.classList.remove("tilting");
    for (const v of ["--rx", "--ry", "--mx", "--my"]) el.style.removeProperty(v);
  });
}

if (!reducedMotion && matchMedia("(hover: hover)").matches) {
  tilt(document.getElementById("about"), 9);
  document.querySelectorAll(".card").forEach((card) => tilt(card, 7));
}
