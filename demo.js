// Clues use zero-based replay indices and the appendix crops in 1008 × 560 source pixels.
const cases = [
  {
    label: "Hat rack",
    clue: { frame: 10, box: [620, 15, 820, 555] },
    description: "Changing the caption from a hat rack to a shelf changes the answer from C to B.",
    source: "OVO-Bench · Backward Tracing",
    question: "Where can the person put their hat?",
    captions: ["The historical caption describes hats on a stand.", "The altered caption puts the hats on a shelf."],
    correct: "C. On the hat rack",
    other: "B. On the shelf",
    margins: [8.625, -2.75, 18.875, -6.25]
  },
  {
    label: "Taking out trash",
    clue: { frame: 15, box: [410, 185, 610, 505] },
    description: "Reversing the action in the caption makes the reader confuse removing a bag with putting one into the bin.",
    source: "OVO-Bench · Real-Time Visual Perception",
    question: "What is the woman doing with the trash bag?",
    captions: ["The caption says she removes a filled trash bag from the bin.", "The altered caption says she puts the bag into the bin."],
    correct: "A. Taking the trash out of the bin",
    other: "B. Throwing something into the bin",
    margins: [5, -11, -7, -0.5]
  },
  {
    label: "Opening word",
    clue: { frame: 0, box: [425, 220, 580, 335] },
    description: "The reader recalls “in” after the word disappears. Substituting “farm” in the caption changes its answer.",
    source: "StreamingBench · Real-Time Visual Understanding",
    question: "Which word first appeared on screen?",
    captions: ["The opening caption records the word “in”.", "The altered caption substitutes “farm” for “in”."],
    correct: "C. In",
    other: "B. Farm",
    margins: [10.5, -10.25, 15.875, -7.5]
  },
  {
    label: "Shirt color",
    clue: { frame: 0, box: [395, 185, 705, 510] },
    description: "Changing “dark t-shirt” to “white t-shirt” in the first caption shifts the reader’s answer from dark navy blue to white.",
    source: "StreamingBench · Real-Time Visual Understanding",
    question: "What color is the shirt of the man seen at the start?",
    captions: ["The historical caption describes the man wearing a dark shirt.", "The altered caption describes him wearing a white shirt."],
    correct: "B. Dark navy blue",
    other: "C. White",
    margins: [13.75, -15.625, 17.125, -14.25]
  }
];
const conditionNames = ["Original captions", "Edited captions", "Visual history", "Recent frames only"];
const byId = id => document.getElementById(id);
const write = (id, value) => { byId(id).textContent = value; };
let activeCase = 0;

function buttons(id, labels, onSelect) {
  labels.forEach((label, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => onSelect(index));
    byId(id).append(button);
  });
}

function select(id, index) {
  [...byId(id).children].forEach((button, position) => button.setAttribute("aria-pressed", index === position));
}

function showCondition(index) {
  select("conditions", index);
  const example = cases[activeCase];
  const evidence = [
    ...example.captions,
    "The reader receives earlier images plus the four recent frames.",
    "The reader receives the four recent frames."
  ];
  const margin = example.margins[index];
  const correct = margin > 0;
  const sign = correct ? "+" : "−";
  const semanticClass = correct ? "positive" : "negative";
  write("case-evidence", evidence[index]);
  write("case-answer", correct ? example.correct : example.other);
  write("case-margin", (correct ? "Correct" : "Incorrect") + " · " + sign + Math.abs(margin) + " logit margin");
  byId("case-answer").className = semanticClass;
  const bar = byId("margin-bar");
  bar.className = semanticClass;
  bar.style.left = (50 + Math.min(margin, 0) * 2.5) + "%";
  bar.style.width = (Math.abs(margin) * 2.5) + "%";
}

const examplePlayer = makePlayer(byId("case-player"), "Case study");
const samples = [
  ["hat",[0,7,13,20,26,33,40,46,53,59,66,73,79,86,92,99,100,101,102,103]],
  ["trash",[0,4.137,7.241,11.378,14.481,18.619,21.722,25.859,28.962,33.133,36.236,40.374,43.477,47.614,50.717,54.855,55.889,56.924,57.958,58.992]],
  ["word",[0,1.05,2.1,3.15,4.217,5.267,6.317,7.367,8.417,9.467,10.533,11.583,12.633,13.683,14.733,15.783,16.85,17.9,18.95,20]],
  ["shirt",[0,3.128,6.256,9.343,12.471,15.599,18.727,21.855,24.983,28.07,31.198,34.326,37.454,40.582,43.669,46.797,47.839,48.882,49.925,50.968]]
];
const casePlayer = byId("case-player");
const caseVideo = casePlayer.querySelector("video");
const clueButton = byId("case-clue");
const clueBox = document.createElement("span");
clueBox.className = "clue-box";
clueBox.hidden = true;
clueBox.setAttribute("role", "img");
casePlayer.querySelector(".monitor").append(clueBox);

let clueRequested = false;
function updateClue() {
  const { frame } = cases[activeCase].clue;
  clueBox.hidden = !clueRequested || caseVideo.seeking || caseVideo.readyState < 2 ||
    Math.floor(caseVideo.currentTime) !== frame;
}

function clearClue() {
  clueRequested = false;
  clueBox.hidden = true;
  const { frame } = cases[activeCase].clue;
  const seconds = Number(samples[activeCase][1][frame].toFixed(2));
  clueButton.textContent = "Show the clue at " + seconds + " s ↻";
}

clueButton.onclick = () => {
  if (clueRequested) return clearClue();
  const { frame, box } = cases[activeCase].clue;
  const [left, top, right, bottom] = box;
  examplePlayer.seek(frame);
  clueBox.style.inset = [top / 560, 1 - right / 1008, 1 - bottom / 560, left / 1008]
    .map(fraction => fraction * 100 + "%").join(" ");
  clueBox.setAttribute("aria-label", cases[activeCase].captions[0]);
  clueRequested = true;
  updateClue();
  clueButton.textContent = "Hide highlight";
  casePlayer.scrollIntoView({block: "nearest"});
};
caseVideo.addEventListener("loadeddata", updateClue);
caseVideo.addEventListener("seeked", updateClue);
caseVideo.addEventListener("play", () => { if (!caseVideo.paused) clearClue(); });
casePlayer.querySelector(".transport > input").addEventListener("input", clearClue);

function showCase(index) {
  activeCase = index;
  clearClue();
  examplePlayer.load(...samples[index]);
  const asset = ["case_ovo_backward", "case_ovo_realtime", "case_streamingbench", "case_streamingbench_color"][index];
  byId("case-link").href = byId("case-art").src = "assets/" + asset + ".png";
  byId("case-art").alt = cases[index].question;
  write("case-title", cases[index].label + ".");
  write("case-description", cases[index].description);
  select("cases", index);
  write("case-source", cases[index].source);
  write("case-question", cases[index].question);
  showCondition(0);
}

buttons("cases", cases.map(example => example.label), showCase);
buttons("conditions", conditionNames, showCondition);
showCase(0);

const tables = [
  {
    name: "OVO-Bench", finding: "Main results on OVO-Bench.",
    note: "At 8B, adding caption memory to four recent frames improves Backward Tracing accuracy by 6.73 percentage points over SimpleStream. Duo Supervision adds another 5.70 points. Avg. gives equal weight to Real-Time Visual Perception and Backward Tracing.",
    columns: ["OCR", "ACR", "ATR", "STU", "FPD", "OJR", "Avg.", "EPM", "ASI", "HLD", "Avg."],
    tasks: ["Optical Character Recognition", "Action Recognition", "Attribute Recognition", "Spatial Understanding", "Future Prediction", "Object Recognition", "Real-Time average", "Episodic Memory", "Action Sequence Identification", "Hallucination Detection", "Backward average"],
    groups: [["Real-Time Visual Perception", 7], ["Backward Tracing", 4]],
    total: "Avg."
  },
  {
    name: "StreamingBench", finding: "Detailed results on StreamingBench.",
    note: "On the Real-Time Visual Understanding subset, StreamDuo achieves 82.67% accuracy at 4B and 83.31% at 8B, exceeding SimpleStream by 2.33 and 2.85 percentage points, respectively.",
    columns: ["OP", "CR", "CS", "ATP", "EU", "TR", "PR", "SU", "ACP", "CT"],
    tasks: ["Object Perception", "Causal Reasoning", "Clips Summarization", "Attribute Perception", "Event Understanding", "Text-Rich Understanding", "Prospective Reasoning", "Spatial Understanding", "Action Perception", "Counting"],
    groups: [["Real-Time Visual Understanding", 10]],
    total: "ALL"
  },
  {name: "Input ablation", finding: "Historical memory representation and Duo Supervision.",
   note: "All three settings use the same four recent frames. With Duo Supervision, caption memory yields the highest OVO-Bench accuracy at both model sizes, outperforming visual memory by 7.80 percentage points at 8B.",
   headers: ["Inference input", "Training-free", "+ Duo Supervision", "Gain (pp)"]},
  {name: "Efficiency", finding: "Answer-stage efficiency and latency on a 360-second OVO-Bench sample.",
   note: "With captions precomputed, StreamDuo-8B averages 0.68 s per answer over ten runs, compared with 0.65 s for SimpleStream-8B using four frames. TTFT denotes time to first token.",
   headers: ["Method", "Context tokens", "TTFT (s)", "QA (s)"]},
  {name: "Teacher ablation", finding: "Teacher supervision.",
   note: "At 8B, separate History and Realtime teachers improve accuracy over a single joint teacher by 2.25 percentage points on OVO-Bench and 1.60 points on StreamingBench.",
   headers: ["Teacher", "OVO-Bench", "StreamingBench"]},
  {name: "Backbones", finding: "Generalization across backbones.",
   note: "Duo Supervision improves OVO-Bench accuracy across all 11 Qwen and InternVL backbones, with gains ranging from 0.19 to 4.79 percentage points.",
   headers: ["Backbone", "Training-free", "+ Duo Supervision", "Gain (pp)"]}
];

function columnTag(text, attributes = {}) {
  const cell = document.createElement("th");
  cell.textContent = text;
  for (const [name, value] of Object.entries(attributes)) cell.setAttribute(name, value);
  return cell;
}

function showTable(index) {
  const config = tables[index];
  write("finding", config.finding);
  write("table-number", "Table " + (index + 1));
  byId("rank-note").hidden = Boolean(config.headers);
  byId("tasks").parentElement.hidden = Boolean(config.headers);
  select("benchmarks", index);
  const { note, columns, tasks, groups, total } = config;
  write("metric", note);
  const table = byId("scores");
  table.tHead.replaceChildren();
  table.classList.toggle("compact", Boolean(config.headers));
  if (config.headers) {
    table.tHead.insertRow().append(...config.headers.map(label => columnTag(label, { scope: "col" })));
  } else {
  const groupRow = table.tHead.insertRow();
  groupRow.append(columnTag("Model", { rowspan: 2, scope: "col" }));
  groupRow.append(columnTag("Video input", { rowspan: 2, scope: "col" }));
  groups.forEach(([label, count]) => groupRow.append(columnTag(label, { colspan: count, scope: "colgroup" })));
  groupRow.append(columnTag(total, { rowspan: 2, scope: "col" }));
  const columnRow = table.tHead.insertRow();
  columnRow.append(...columns.map((label, position) => columnTag(label, { scope: "col", title: tasks[position] })));

  const glossary = byId("tasks");
  glossary.replaceChildren(...columns.map((label, position) => {
    const pair = document.createElement("div");
    const term = document.createElement("dt");
    const meaning = document.createElement("dd");
    term.textContent = label;
    meaning.textContent = tasks[position];
    pair.append(term, meaning);
    return pair;
  }));

  }
  const body = table.tBodies[0];
  body.replaceChildren();
  let lastGroup = "Reference";
  for (const { group, cells, ranks } of benchmarks[index]) {
    if (group !== lastGroup) {
      const groupTitle = body.insertRow();
      groupTitle.className = "group";
      const header = columnTag("", { colspan: cells.length });
      const groupLabel = document.createElement("span");
      groupLabel.textContent = group;
      header.append(groupLabel);
      groupTitle.append(header);
      lastGroup = group;
    }
    const row = body.insertRow();
    if (group === "StreamDuo") row.className = cells[0].includes("w/o") ? "base" : "ours";
    if (config.headers && ["+ Caption memory", "StreamDuo-8B", "Duo Supervision"].includes(cells[0])) row.className = "ours";
    cells.forEach((value, position) => {
      const cell = position === 0 ? columnTag(value, { scope: "row" }) : document.createElement("td");
      cell.textContent = value;
      cell.className = ranks[position] || "";
      row.append(cell);
    });
  }
  table.parentElement.scrollLeft = 0;
  setupChart(index);

}

// Keep chart and table on the same metric and preserve published precision.
const metricColumn = byId("metric-column");
let tableIndex = 0;
function setupChart(index) {
  tableIndex = index;
  const table = tables[index];
  const labels = table.headers ? table.headers.slice(1) : [...table.tasks, table.total];
  const offset = table.headers ? 1 : 2;
  metricColumn.replaceChildren(...labels.map((label,i) => new Option(label,i + offset)));
  metricColumn.value = String([13,12,2,3,1,2][index]);
  displayChart(byId("chart-mode").getAttribute("aria-pressed") === "true");
}
function displayChart(show) {
  byId("table-mode").setAttribute("aria-pressed", String(!show));
  byId("chart-mode").setAttribute("aria-pressed", String(show));
  byId("bars").hidden = byId("metric-choice").hidden = !show;
  byId("scores").parentElement.hidden = show;
  document.querySelector(".swipe").hidden = show;
  byId("rank-note").hidden = show || !!tables[tableIndex].headers;
  if (show) drawBars();
}
function drawBars() {
  const column = Number(metricColumn.value);
  const rows = benchmarks[tableIndex].map(({cells,group}) => ({
    label: [2,4].includes(tableIndex) ? group + " · " + cells[0] : cells[0],
    original: cells[column],
    value: Number(cells[column].replaceAll(",", "")),
    highlight: group === "StreamDuo" || ["+ Caption memory","Duo Supervision","StreamDuo-8B"].includes(cells[0])
  }));
  const reported = rows.filter(row => Number.isFinite(row.value));
  const lower = tableIndex === 3;
  const gain = [2,5].includes(tableIndex) && column === 3;
  const max = lower || gain ? Math.max(...reported.map(row => row.value)) : 100;
  const note = document.createElement("p");
  note.textContent = (lower ? "Lower is better." : "Higher is better.") +
    (reported.length < rows.length ? " Entries without a reported score are omitted." : "");
  const list = document.createElement("ol");
  list.setAttribute("aria-label",metricColumn.selectedOptions[0].text);
  reported.sort((a,b) => lower ? a.value-b.value : b.value-a.value);
  for (const row of reported) {
    const item = document.createElement("li");
    if (row.highlight) item.className = "highlight";
    const name = document.createElement("span");
    name.textContent = row.label;
    const track = document.createElement("div");
    const fill = document.createElement("div");
    fill.style.width = (100*row.value/max) + "%";
    track.append(fill);
    const label = document.createElement("b");
    label.textContent = row.original + (lower ? (column===1 ? "" : " s") : gain ? " pp" : "%");
    item.append(name,track,label);
    list.append(item);
  }
  byId("bars").replaceChildren(note,list);
}
metricColumn.addEventListener("change",drawBars);
byId("table-mode").addEventListener("click",()=>displayChart(false));
byId("chart-mode").addEventListener("click",()=>displayChart(true));
document.querySelector(".view-controls").hidden = false;

const viewer = byId("viewer");
for (const link of document.querySelectorAll(".enlarge")) {
  link.addEventListener("click", event => {
    if (!viewer.showModal || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    const image = viewer.querySelector("img");
    image.toggleAttribute("data-panel", Boolean(link.closest(".data-panels")));
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    viewer.showModal();
    image.parentElement.scrollTo(0, 0);
  });
}
viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });

buttons("benchmarks", tables.map(table => table.name), showTable);
document.querySelectorAll("[data-bench]").forEach(link => link.addEventListener("click", () => showTable(Number(link.dataset.bench))));
showTable(0);

// Use the same table rows for the first-screen comparison and the full results.
const sizes = document.querySelector(".sizes");
let readerSize = "8B";
function compareReaders(size) {
  readerSize = size;
  const name = "StreamDuo-" + size;
  for (const button of sizes.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.textContent === size));
  }
  write("reader", "Qwen3-VL-" + size);
  for (const link of document.querySelectorAll(".scores a")) {
    const rows = benchmarks[Number(link.dataset.bench)];
    const cells = (group, label) => rows.find(row =>
      row.group === group && row.cells[0] === label).cells;
    const duo = cells("StreamDuo", name);
    const simple = cells("SimpleStream", "Qwen3-VL-" + size + " + 4f");
    if (link.dataset.bench === "0") {
      // Table 1 starts with the method and video input, then the two track groups.
      const realtime = 1 + tables[0].groups[0][1];
      const backward = realtime + tables[0].groups[1][1];
      byId("tracks").querySelectorAll("div").forEach((row, i) => {
        const column = i === 0 ? backward : realtime;
        row.children[1].textContent = simple[column] + " → " + duo[column];
        row.querySelector("b").textContent = "+" + (duo[column] - simple[column]).toFixed(2) + " pp";
        row.style.setProperty("--base", simple[column] + "%");
        row.style.setProperty("--total", duo[column] + "%");
      });
    }
    const result = duo.at(-1);
    const baseline = simple.at(-1);
    const gain = Number(result) - Number(baseline);
    const unit = document.createElement("small");
    unit.textContent = "%";
    link.querySelector("strong").replaceChildren(result, unit);
    link.lastElementChild.textContent = (gain > 0 ? "+" : "") + gain.toFixed(2) + " pp";
    link.setAttribute("aria-label", name + " on " + link.firstElementChild.textContent +
      ", " + result + "%, gain of " + gain.toFixed(2) + " percentage points over " +
      "SimpleStream-" + size + " with four recent frames (" + baseline + "%). View table.");
  }
}
for (const button of sizes.querySelectorAll("button")) {
  button.addEventListener("click", () => {
    if (readerSize === button.textContent) return;
    compareReaders(button.textContent);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".scores strong").forEach(el =>
        el.animate([{opacity:.35,transform:"translateY(4px)"},{opacity:1,transform:"none"}], {duration:220}));
    }
  });
}
compareReaders("8B");
sizes.hidden = false;
document.querySelector(".comparison-note").hidden = false;

byId("tracks").hidden = false;

// Keep the section marker in sync with scrolling and direct links.
const sections = new Map([...document.querySelectorAll("nav a")].map(link =>
  [document.querySelector(link.hash), link]));
let currentSection;
function markSection() {
  const threshold = Math.max(105, innerHeight * .25);
  let current;
  for (const [section, link] of sections) {
    const {top, bottom} = section.getBoundingClientRect();
    if (top <= threshold && bottom > threshold) current = link;
  }
  if (current === currentSection) return;
  currentSection?.removeAttribute("aria-current");
  current?.setAttribute("aria-current", "location");
  currentSection = current;
}
window.addEventListener("scroll", markSection, {passive:true});
window.addEventListener("resize", markSection);
window.addEventListener("load", markSection);
markSection();
