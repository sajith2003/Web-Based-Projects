/* Prismatic Relic standalone behavior: theme switching, swatches, arrows, keyboard control, and timed rotation. */
const slides = [
  { id: "azure", name: "Azure Dragon", eyebrow: "01 / Aether series", color: "#48a8ff", glow: "rgba(72, 168, 255, .58)", surface: "#0a2860", image: "images/azure-dragon-controller.png", description: "A cold-blooded colorway forged for measured plays. Textured triggers, low-latency response, and a radiant blue core keep every input precise." },
  { id: "rose", name: "Rosa Dragon", eyebrow: "02 / Ember series", color: "#ff4f93", glow: "rgba(255, 79, 147, .55)", surface: "#641039", image: "images/rose-dragon-controller.png", description: "A livewire magenta finish with a velvet grip and an unapologetic signal. Built for quick hands, long sessions, and loud loadouts." },
  { id: "solar", name: "Solar Dragon", eyebrow: "03 / Relic series", color: "#f8bb3f", glow: "rgba(248, 187, 63, .58)", surface: "#62450d", image: "images/solar-dragon-controller.png", description: "A gilded shell with a steady pulse beneath it. A high-contrast special edition designed to make a command presence at your desk." },
  { id: "crimson", name: "Crimson Dragon", eyebrow: "04 / Rage series", color: "#fa403d", glow: "rgba(250, 64, 61, .56)", surface: "#641516", image: "images/crimson-dragon-controller.png", description: "Deep red alloy, dark controls, and an adaptive trigger profile that keeps the pressure on. Make your first move count." },
  { id: "aqua", name: "Tidal Dragon", eyebrow: "05 / Current series", color: "#35e7e0", glow: "rgba(53, 231, 224, .55)", surface: "#075659", image: "images/aqua-dragon-controller.png", description: "A clear-water aqua finish with crystalline current wings. Built to give a clean, radiant edge to focused sessions and late-night raids." },
  { id: "ultraviolet", name: "Violet Dragon", eyebrow: "06 / Astral series", color: "#a87cff", glow: "rgba(168, 124, 255, .56)", surface: "#35166e", image: "images/ultraviolet-dragon-controller.png", description: "Amethyst alloy wrapped in an ultraviolet pulse. This cosmic colorway carries a composed glow that feels right at home after dark." },
  { id: "venom", name: "Venom Dragon", eyebrow: "07 / Reactor series", color: "#c6f33d", glow: "rgba(198, 243, 61, .5)", surface: "#3c5109", image: "images/venom-dragon-controller.png", description: "Charged chartreuse lacquer for players who refuse to blend in. A volatile-looking finish with deliberate, controlled response beneath it." },
  { id: "obsidian", name: "Obsidian Dragon", eyebrow: "08 / Forge series", color: "#d58a5c", glow: "rgba(213, 138, 92, .48)", surface: "#2d1c21", image: "images/obsidian-dragon-controller.png", description: "Black glass, copper veins, and a quiet smolder at the edge of every wing. The understated colorway for a fully built battle station." }
];

const page = document.querySelector(".relic-page");
const image = document.querySelector("#controller-image");
const frame = document.querySelector("#controller-frame");
const eyebrow = document.querySelector("#eyebrow");
const title = document.querySelector("#product-title");
const description = document.querySelector("#description");
const swatches = document.querySelector("#swatches");
const progressRail = document.querySelector("#progress-rail");
const current = document.querySelector("#slide-current");
const total = document.querySelector("#slide-total");
const buildNumber = document.querySelector("#build-number");
const claimButton = document.querySelector("#claim-button");

let active = 0;
let timer;

const twoDigits = (number) => String(number).padStart(2, "0");

function buildControls() {
  total.textContent = twoDigits(slides.length);
  slides.forEach((slide, index) => {
    const swatch = document.createElement("button");
    swatch.className = "swatch";
    swatch.type = "button";
    swatch.style.setProperty("--swatch", slide.color);
    swatch.setAttribute("role", "tab");
    swatch.setAttribute("aria-label", `Choose ${slide.name}`);
    swatch.addEventListener("click", () => selectSlide(index, index > active ? "next" : "prev"));
    swatches.appendChild(swatch);

    const segment = document.createElement("span");
    progressRail.appendChild(segment);
  });
}

function selectSlide(index, direction = "next") {
  active = (index + slides.length) % slides.length;
  const slide = slides[active];

  page.style.setProperty("--theme", slide.color);
  page.style.setProperty("--theme-glow", slide.glow);
  page.style.setProperty("--theme-surface", slide.surface);

  frame.className = `controller-frame ${direction}`;
  image.src = slide.image;
  image.alt = `${slide.name} wireless controller`;
  eyebrow.textContent = slide.eyebrow;
  title.innerHTML = `${slide.name}<br><em>Controller</em>`;
  description.textContent = slide.description;
  current.textContent = twoDigits(active + 1);
  buildNumber.textContent = twoDigits(active + 1);
  claimButton.classList.remove("added");
  claimButton.innerHTML = 'CLAIM THIS COLORWAY <span aria-hidden="true">↗</span>';

  [...swatches.children].forEach((element, itemIndex) => {
    element.classList.toggle("selected", itemIndex === active);
    element.setAttribute("aria-selected", String(itemIndex === active));
  });
  [...progressRail.children].forEach((element, itemIndex) => element.classList.toggle("active", itemIndex === active));

  window.setTimeout(() => { frame.className = "controller-frame"; }, 690);
  restartTimer();
}

function nextSlide() { selectSlide(active + 1, "next"); }
function previousSlide() { selectSlide(active - 1, "prev"); }
function restartTimer() {
  window.clearInterval(timer);
  timer = window.setInterval(nextSlide, 7000);
}

document.querySelector("#next-button").addEventListener("click", nextSlide);
document.querySelector("#previous-button").addEventListener("click", previousSlide);
claimButton.addEventListener("click", () => {
  claimButton.classList.add("added");
  claimButton.textContent = "SECURED IN LOADOUT";
});
window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") nextSlide();
  if (event.key === "ArrowLeft") previousSlide();
});

buildControls();
selectSlide(0);
