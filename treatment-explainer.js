const treatmentConfigs = {
  hifu: {
    title: "What is HIFU?",
    eyebrow: "UNDERSTANDING THE TREATMENT",
    pill: "1.5 - 4.5 mm · Deep Dermis & SMAS",
    copy: "High-intensity focused ultrasound uses targeted sound waves to heat tissue below the skin, which may stimulate collagen remodelling and help firm areas of mild skin laxity.",
    timeline: "Changes develop gradually over several months; results vary from person to person.",
    footnote: "Illustrative diagram of targeted ultrasound depth (1.5-4.5 mm). Not a medical scan.",
    pulseCaption: "Collagen remodelling develops gradually over months.",
    accent: "#D98F6B",
    diagramLabel: "Focused ultrasound through five layers, from the epidermis to muscle",
    tabLabel: "Ultrasound focal depth",
    defaultDepth: 4.5,
    stops: [
      { mm: 1.5, layerIndex: 1, layer: "Dermis", caption: "1.5 mm · The focus sits in the dermis." },
      { mm: 3, layerIndex: 2, layer: "Deep Dermis", caption: "3.0 mm · The focus reaches the deep dermis." },
      { mm: 4.5, layerIndex: 3, layer: "SMAS", caption: "4.5 mm · The focus reaches the SMAS layer." }
    ],
    zoneTitle: "Commonly assessed areas",
    zoneNote: "Suitability is decided by your dermatologist.",
    zones: [
      { label: "Brow", x: 49, y: 50 },
      { label: "Cheeks", x: 98, y: 81 },
      { label: "Jawline", x: 41, y: 106 },
      { label: "Under the chin", x: 72, y: 134 }
    ],
    kn: {
      eyebrow: "ಚಿಕಿತ್ಸೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ",
      title: "HIFU ಎಂದರೇನು?",
      pill: "1.5 - 4.5 ಮಿ.ಮೀ · ಆಳವಾದ ಡರ್ಮಿಸ್ ಮತ್ತು SMAS",
      copy: "ಹೈ-ಇಂಟೆನ್ಸಿಟಿ ಫೋಕಸ್ಡ್ ಅಲ್ಟ್ರಾಸೌಂಡ್ (HIFU) ಚರ್ಮದ ಕೆಳಗಿನ ಪದರಗಳಿಗೆ ಕೇಂದ್ರೀಕೃತ ಶಬ್ದ ತರಂಗಗಳನ್ನು ಕಳುಹಿಸಿ ಕೊಲಾಜೆನ್ ಪುನರ್ನಿರ್ಮಾಣವನ್ನು ಉತ್ತೇಜಿಸಬಹುದು ಮತ್ತು ಸೌಮ್ಯ ಚರ್ಮದ ಸಡಿಲತೆಯನ್ನು ಬಿಗಿಗೊಳಿಸಲು ಸಹಾಯ ಮಾಡಬಹುದು.",
      timeline: "ಹಲವಾರು ತಿಂಗಳುಗಳಲ್ಲಿ ನಿಧಾನವಾಗಿ ಬದಲಾವಣೆಗಳು ಕಾಣಿಸಬಹುದು; ಫಲಿತಾಂಶಗಳು ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಬದಲಾಗುತ್ತವೆ.",
      pulseCaption: "ಕೊಲಾಜೆನ್ ಪುನರ್ನಿರ್ಮಾಣವು ತಿಂಗಳುಗಳಲ್ಲಿ ಕ್ರಮೇಣ ನಡೆಯುತ್ತದೆ.",
      footnote: "ಉದ್ದೇಶಿತ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಆಳದ ವಿವರಣಾತ್ಮಕ ಚಿತ್ರ (1.5-4.5 ಮಿ.ಮೀ). ಇದು ವೈದ್ಯಕೀಯ ಸ್ಕ್ಯಾನ್ ಅಲ್ಲ.",
      tabLabel: "ಅಲ್ಟ್ರಾಸೌಂಡ್ ಆಳ",
      captions: ["1.5 ಮಿ.ಮೀ · ಡರ್ಮಿಸ್ ಪದರ", "3.0 ಮಿ.ಮೀ · ಆಳವಾದ ಡರ್ಮಿಸ್ ಪದರ", "4.5 ಮಿ.ಮೀ · SMAS ಪದರ"],
      zoneTitle: "ಸಾಮಾನ್ಯವಾಗಿ ಪರಿಶೀಲಿಸುವ ಭಾಗಗಳು",
      zoneNote: "ಸೂಕ್ತತೆಯನ್ನು ನಿಮ್ಮ ಚರ್ಮರೋಗ ತಜ್ಞರು ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
      zoneLabels: ["ಹುಬ್ಬು", "ಕೆನ್ನೆಗಳು", "ದವಡೆ", "ಗಲ್ಲದ ಕೆಳಗೆ"]
    }
  },
  botox: { title: "What is Botox?", stops: [] },
  chemicalPeel: { title: "What is a Chemical Peel?", stops: [] },
  laserHairRemoval: { title: "What is Laser Hair Removal?", stops: [] },
  mnrf: { title: "What is MNRF?", stops: [] }
};

function faceMap(config, id) {
  const zones = config.zones.map((zone, index) => ({
    ...zone, label: config.zoneLabels?.[index] ?? zone.label
  }));
  return `
    <aside class="tx-zones">
      <div class="tx-face">
        <svg aria-hidden="true" viewBox="0 0 144 160" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M31 66C23 22 46 8 72 8C99 8 121 26 113 66M31 65C27 59 21 61 24 72Q27 88 34 86M113 65C118 58 123 62 120 73Q117 87 110 86"/>
          <path d="M72 22C60 34 39 30 32 57C30 69 32 91 40 103C48 114 63 126 72 126S96 114 104 103C112 91 114 69 112 57Q111 47 100 39Q85 33 72 22Z"/>
          <path d="M54 117Q57 139 46 144L16 155M90 117Q87 139 98 144L128 155M40 54Q49 48 62 55M82 55Q95 48 104 54" />
          <path d="M39 64Q50 71 61 64M83 64Q94 71 105 64M44 66L41 68M100 66L103 68M70 68Q70 77 67 82Q65 85 69 86Q72 89 77 86M59 99Q66 99 69 97L72 98L75 97Q80 99 85 99Q72 103 59 99M65 103Q72 108 79 103" />
          <path opacity=".36" d="M33 45Q36 21 63 15M108 42Q101 25 84 20M39 74Q43 78 50 77M105 74Q101 78 94 77M48 113Q55 125 64 129M96 113Q89 125 80 129"/>
        </svg>
        ${zones.map(({ x, y, label }, i) => `
          <button type="button" class="tx-zone" id="${id}-zone${i}" style="left:${100*x/144}%;top:${100*y/160}%;--index:${i}" aria-label="${label}" aria-pressed="false"></button>`).join("")}
      </div>
      <div>
        <h3>${config.zoneTitle}</h3>
        <ul>${zones.map((zone, i) => `<li><label for="${id}-zone${i}">${zone.label}</label></li>`).join("")}</ul>
        <p>${config.zoneNote}</p>
      </div>
    </aside>`;
}

// One shared coordinate system keeps the ruler, layer labels and beam aligned.
const surface = 70;
const beamLength = 195;
const beamX = 220;
const rulerX = 73;

function skinDiagram(config, id) {
  const ref = name => `url(#${id}-${name})`;
  const layers = [
    { name: "Epidermis", detail: "Surface", y: 84, colors: ["#FFE5C9", "#E8A87F"] },
    { name: "Dermis", y: 135, colors: ["#FAD7BE", "#EDB590"], texture: "fibres" },
    { name: "Deep Dermis", y: 200, colors: ["#F0B48F", "#DD9375"], texture: "weave" },
    { name: "SMAS layer", y: 265, colors: ["#EAB38E", "#BF765A"], texture: "fascia" },
    { name: "Muscle", y: 313, colors: ["#C7816D", "#975044"], texture: "muscle" }
  ];
  const boundaries = [
    "M92 70 Q124 64 158 69 T223 70 T286 69 T348 70",
    "M92 99 q12 -8 25 0 t25 0 t26 0 t25 0 t26 0 t27 0 t26 0 t25 0 t26 0 t25 0",
    "M92 167 C146 152 189 180 232 166 S307 174 348 164",
    "M92 232 C130 241 176 220 222 232 S300 219 348 233",
    "M92 291 C135 281 178 301 221 291 S300 300 348 290"
  ];
  const max = config.stops.at(-1).mm;
  const scaleLabels = [0, ...config.stops.map(stop => stop.mm)];
  const gradient = (name, stops, direction = 'x2="0" y2="1"') => `
    <linearGradient id="${id}-${name}" ${direction}>
      ${stops.map((color, i) => `<stop offset="${i/(stops.length-1)}" stop-color="${color}"/>`).join("")}
    </linearGradient>`;
  return `
    <svg class="tx-diagram" viewBox="0 0 520 348" role="img" aria-label="${config.diagramLabel}" fill="none">
      <defs>
        <clipPath id="${id}-tissue"><rect x="92" y="58" width="256" height="274" rx="14"/></clipPath>
        ${layers.map(({colors}, index) => gradient(`skin${index}`, colors)).join("")}
        ${gradient("probe", ["#AD9581", "#F0E2D1", "#FFFDF8", "#DFCCBA", "#A98C73"], 'x2="1" y2="0"')}
        ${gradient("metal", ["#855338", "#D39A6F", "#FFF0CB", "#D6A17E", "#845037"], 'x2="1" y2="0"')}
        ${gradient("band", ["#412B23", "#775443", "#543426"], 'x2="1" y2="0"')}
        ${gradient("light", ["#FFDCA6", "#FFF5CB", "#FFFDF2"])}
        <radialGradient id="${id}-halo">
          <stop stop-color="#fffde0"/><stop offset=".28" stop-color="#ffd092" stop-opacity=".95"/>
          <stop offset=".65" stop-color="var(--accent)" stop-opacity=".77"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${id}-fibres" width="94" height="32" patternUnits="userSpaceOnUse">
          <path d="M-6 10C22 26 45 -6 76 8T123 11M-8 23Q17 8 47 23T103 22" stroke="#fff4db" stroke-width="1.8"/>
          <path d="M-7 8Q12 -3 41 12T104 6M-8 29Q14 34 29 22T98 29" stroke="#b5624b" stroke-width=".9"/>
          <ellipse cx="42" cy="17" rx="3.5" ry="1.5" fill="#af634b" transform="rotate(-24 42 17)"/>
        </pattern>
        <pattern id="${id}-weave" width="84" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
          <path d="M-6 5C25 23 48 -8 91 9M-5 17Q18 2 41 16T90 13M-5 23C21 39 40 4 89 24" stroke="#fff1d4" stroke-width="2"/>
          <path d="M-8 13C25 29 53 -2 94 17M0 24Q24 8 45 23T84 23" stroke="#984932"/>
        </pattern>
        <pattern id="${id}-fascia" width="128" height="18" patternUnits="userSpaceOnUse">
          <path d="M-9 5Q22 -2 64 6T137 4M-7 14Q30 5 62 12T137 12" stroke="#ffddba" stroke-width="2.6"/>
          <path d="M-9 10Q22 2 64 11T137 9" stroke="#7c3721"/>
        </pattern>
        <pattern id="${id}-muscle" width="16" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
          <path d="M1 0V32M6 0V32" stroke="#f5bc9e" stroke-width="1.4"/>
          <path d="M12 0V32" stroke="#803b30" stroke-width="3"/>
        </pattern>
      </defs>
      ${layers.map(({name, detail, y, texture}, i) => {
        const stop = config.stops.find(stop => stop.layerIndex === i);
        const line = boundaries[i];
        // Subtract the next boundary so each layer can fade in independently.
        const below = boundaries[i + 1];
        const shape = `${line} V337 H92 Z` + (below ? ` ${below} V337 H92 Z` : "");
        return `
          <g class="tx-layer" style="--index:${i}" data-layer="${i}">
            <g clip-path="${ref("tissue")}" fill-rule="evenodd">
              <path d="${shape}" fill="${ref(`skin${i}`)}"/>
              ${texture ? `<path d="${shape}" fill="${ref(texture)}" opacity=".45"/>` :
                `<path d="M92 84 Q128 75 156 83 T220 83 T284 84 T348 82" stroke="#fff2ce" stroke-width="6" stroke-dasharray="8 3" opacity=".62"/>`}
              <path d="${shape}" class="tx-highlight" fill="var(--accent)"/>
              <path d="${line}" stroke="#fff4dd" stroke-width="2.2"/>
              <path d="${line}" stroke="#9f573d" stroke-opacity=".4"/>
            </g>
            <path class="tx-leader" d="M329 ${y}H377" stroke="currentColor" stroke-width="1" opacity=".65"/>
            <circle cx="329" cy="${y}" r="3" fill="currentColor"/>
            <text x="385" y="${y + (i === 4 ? 5 : -3)}" fill="currentColor">${name}</text>
            ${i === 4 ? "" : `<text class="tx-detail" x="385" y="${y+16}" fill="currentColor">${detail || (stop ? stop.mm.toFixed(1) + " mm" : "")}</text>`}
          </g>`;
      }).join("")}
      <g class="tx-ruler" stroke="currentColor">
        <path d="M73 70V265" stroke-opacity=".6"/>
        ${Array.from({length: 19}, (_, i) => {
          const y = surface + i * beamLength / 18;
          return `<path d="M${i % 6 ? 68 : 63} ${y}H73" stroke-opacity="${i % 6 ? .38 : .85}"/>`;
        }).join("")}
        ${scaleLabels.map(mm => `<text x="57" y="${surface+mm/max*beamLength+5}" text-anchor="end" stroke="none" fill="currentColor">${mm.toFixed(1)} mm</text>`).join("")}
        <g transform="translate(${rulerX} ${surface})">
          <g class="tx-tracker">
            <circle r="8" fill="#fff9ef" stroke="var(--accent)" stroke-width="1.5"/>
            <circle r="4.5" fill="#944723" stroke="none"/>
          </g>
        </g>
      </g>
      <g transform="translate(${beamX} ${surface})">
        <g class="tx-cone">
          <path d="M-66 0H66L0 195Z" fill="${ref("light")}" fill-opacity=".46" stroke="#ffefbc" stroke-width="2"/>
          <path d="M-40 0H40L0 195Z" fill="${ref("light")}" fill-opacity=".36"/>
          <path d="M-10 0H10L0 195Z" fill="#fff9de" opacity=".65"/>
          ${Array.from({length: 6}, (_, i) => `
            <path class="tx-wave" style="--index:${i}" d="M-62 7Q0 32 62 7" stroke="#fff" stroke-width="1.8" vector-effect="non-scaling-stroke"/>`).join("")}
        </g>
        <g class="tx-tracker tx-focus">
          <circle class="tx-bloom" r="39" fill="${ref("halo")}"/>
          <circle class="tx-pulse" r="27" fill="${ref("halo")}"/>
          <g class="tx-strands" stroke="#fff2c9" stroke-width="3.2" stroke-linecap="round">
            <path d="M-71 -4Q-52 -15 -35 -6T-11 -4M11 5Q29 12 42 4T73 2M-54 12Q-40 3 -31 9T-12 10M12 -9Q25 -16 39 -10T60 -11"/>
          </g>
          <circle r="11" stroke="white" stroke-opacity=".72" stroke-width="1.4"/>
          <circle r="6" fill="#fffef2" stroke="#b35029" stroke-width="2"/>
        </g>
      </g>
      <g transform="translate(${beamX} 0)">
        <path d="M-44 5H44V18Q44 23 58 28L69 33H-69L-58 28Q-44 23 -44 18Z" fill="${ref("probe")}"/>
        <rect x="-76" y="31" width="152" height="23" rx="8" fill="${ref("probe")}" stroke="#aa886d"/>
        <rect x="-76" y="42" width="152" height="9" rx="3" fill="${ref("band")}"/>
        <rect x="-69" y="51" width="138" height="15" rx="4" fill="${ref("metal")}"/>
        <path d="M-65 66H65" stroke="#ffc876" stroke-width="5" stroke-linecap="round"/>
        <path d="M-62 67H62" stroke="#fffad7" stroke-width="2" stroke-linecap="round"/>
        <rect x="-14" y="45" width="28" height="3" rx="1.5" fill="#ffe6ae"/>
      </g>
    </svg>`;
}

let explainerCount = 0;

class TreatmentExplainer extends HTMLElement {
  static observedAttributes = ["lang", "treatment"];
  prefix = `tx-${++explainerCount}`;

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    this.observer?.disconnect();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (this.isConnected && oldValue !== newValue && this.childElementCount) this.render();
  }

  render() {
    this.observer?.disconnect();
    const preset = treatmentConfigs[this.getAttribute("treatment")];
    if (!preset?.stops.length) {
      this.replaceChildren();
      return;
    }
    const config = { ...preset, ...preset[this.lang] };
    this.config = config;
    const { stops } = config;
    const id = this.prefix;
    const entered = this.classList.contains("tx-entered");
    this.style.setProperty("--accent", config.accent);
    this.innerHTML = `
      <div class="tx-copy">
        <p class="eyebrow">${config.eyebrow}</p>
        <h2 class="section-title">${config.title}</h2>
        <span class="tx-pill">${config.pill}</span>
        <p class="lead-copy">${config.copy}</p>
        <p class="tx-timeline">${config.timeline}</p>
      </div>
      <div class="tx-visual">
        <div class="tx-glass">
          ${skinDiagram(config, id)}
          <p class="tx-remodelling">${config.pulseCaption}</p>
        </div>
        <div class="tx-tabs" role="tablist" aria-label="${config.tabLabel}">
          ${stops.map((stop, i) => `
            <button type="button" role="tab" id="${id}-tab${i}" aria-controls="${id}-caption">
              <strong>${stop.mm.toFixed(1)} mm</strong><span>${stop.layer}</span>
            </button>`).join("")}
        </div>
        <div id="${id}-caption" class="tx-caption" role="tabpanel" aria-live="polite" aria-atomic="true"></div>
        <p class="tx-note">${config.footnote}</p>
      </div>
      ${faceMap(config, id)}`;

    this.tabs = Array.from(this.querySelectorAll('[role="tab"]'));
    this.tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => this.selectDepth(index));
      tab.addEventListener("keydown", event => {
        const count = this.tabs.length;
        const keyboard = {
          ArrowRight: (index + 1) % count,
          ArrowLeft: (index + count - 1) % count,
          Home: 0,
          End: count - 1
        };
        if (!Object.hasOwn(keyboard, event.key)) return;
        event.preventDefault();
        const next = keyboard[event.key];
        this.selectDepth(next);
        this.tabs[next].focus({ preventScroll: true });
      });
    });

    const dots = this.querySelectorAll(".tx-zone");
    const labels = this.querySelectorAll(".tx-zones li");
    const highlight = index => labels.forEach((label, i) => label.classList.toggle("tx-lit", i === index));
    let pinned = -1;
    dots.forEach((dot, i) => {
      dot.addEventListener("pointerenter", () => highlight(i));
      dot.addEventListener("pointerleave", () => highlight(pinned));
      dot.addEventListener("focus", () => highlight(i));
      dot.addEventListener("blur", () => highlight(pinned));
      dot.addEventListener("click", () => {
        pinned = pinned === i ? -1 : i;
        dots.forEach((button, j) => button.setAttribute("aria-pressed", String(j === pinned)));
        highlight(pinned);
      });
    });

    this.selectDepth(this.selected ?? stops.findIndex(stop => stop.mm === config.defaultDepth), false);
    if (entered || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.classList.add("tx-entered", "tx-ready");
      return;
    }
    const glass = this.querySelector(".tx-glass");
    this.observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        this.classList.add("tx-entered");
        this.observer.disconnect();
      }
    });
    this.observer.observe(glass);
  }

  selectDepth(index, userInitiated = true) {
    if (userInitiated) {
      // Respond immediately even if the initial layer reveal is still running.
      this.observer?.disconnect();
      this.classList.add("tx-entered", "tx-ready");
    }
    const { stops, captions } = this.config;
    if (!stops[index]) index = stops.length - 1;
    const stop = stops[index];
    const fraction = stop.mm / stops.at(-1).mm;
    this.selected = index;
    this.style.setProperty("--distance", `${fraction * beamLength}px`);
    this.style.setProperty("--fraction", fraction);
    this.tabs.forEach((tab, i) => {
      tab.tabIndex = i === index ? 0 : -1;
      tab.setAttribute("aria-selected", String(i === index));
    });
    const caption = this.querySelector(".tx-caption");
    caption.setAttribute("aria-labelledby", this.tabs[index].id);
    caption.textContent = captions?.[index] ?? stop.caption;
    this.querySelectorAll(".tx-layer").forEach((layer, i) => {
      layer.classList.toggle("tx-selected", i === stop.layerIndex);
    });
  }
}

customElements.define("treatment-explainer", TreatmentExplainer);
