const cases = [
  {
    label: "Hat rack",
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
  ["trash",[0,4.14,7.24,11.38,14.48,18.62,21.72,25.86,28.96,33.13,36.24,40.37,43.48,47.61,50.72,54.85,55.89,56.92,57.96,58.99]],
  ["word",[0,1.05,2.1,3.15,4.22,5.27,6.32,7.37,8.42,9.47,10.53,11.58,12.63,13.68,14.73,15.78,16.85,17.9,18.95,20]],
  ["shirt",[0,3.13,6.26,9.34,12.47,15.6,18.73,21.86,24.98,28.07,31.2,34.33,37.45,40.58,43.67,46.8,47.84,48.88,49.92,50.97]]
];
function showCase(index) {
  examplePlayer.load(...samples[index]);
  activeCase = index;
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
  metricColumn.value = String([13,12,2,3,1,3][index]);
  if (index < 2) populateModels();
  setView(view);
}
// Use published cells for every view, including missing values and rounding.
const models = [byId("model-a"), byId("model-b")];
let readerSize = "8B";
let view = "table";
function populateModels() {
  const rows = benchmarks[tableIndex];
  models.forEach((select, i) => {
    const names = rows.map(({cells, group}, j) =>
      new Option(group === "SimpleStream" ? "SimpleStream · " + cells[0] : cells[0], j));
    select.replaceChildren(...names);
    select.selectedIndex = rows.findIndex(({group,cells}) => i === 0
      ? cells[0] === "StreamDuo-" + readerSize
      : group === "SimpleStream" && cells[0].includes(readerSize));
    select.dataset.previous = select.value;
  });
}

function drawComparison() {
  const config = tables[tableIndex];
  const pair = models.map(select => benchmarks[tableIndex][select.selectedIndex].cells);
  const rows = byId("deltas").tBodies[0];
  rows.replaceChildren();
  const axes = [];
  const labels = [...config.columns, config.total];
  labels.forEach((name, i) => {
    const average = name === "Avg." || name === "ALL";
    const values = pair.map(cells => cells[2 + i]);
    const [a,b] = values.map(Number);
    const row = rows.insertRow();
    const label = config.tasks[i] || "Overall";
    row.append(columnTag(average ? label : name, {scope:"row", title:label}));
    values.forEach(v => row.insertCell().textContent = v);
    const delta = row.insertCell();
    const diff = Math.round((a - b) * 100) / 100;
    delta.textContent = Number.isFinite(diff) ? (diff > 0 ? "+" : "") + diff.toFixed(2) : "–";
    if (diff) delta.className = diff > 0 ? "positive" : "negative";
    if (average) row.className = "average";
    else axes.push({name, scores:[a,b]});
  });
  drawRadar(axes);
}

function drawRadar(axes) {
  const chart = byId("radar");
  chart.replaceChildren();
  function add(tag, attrs) {
    const node = document.createElementNS(chart.namespaceURI, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    chart.append(node);
    return node;
  }
  function point(i, radius) {
    const angle = 2 * Math.PI * i / axes.length;
    return [Math.sin(angle) * radius, -Math.cos(angle) * radius];
  }
  for (const r of [31,62,93,124]) {
    add("polygon", {points:axes.map((_, i) => point(i, r)).join(" "), class:"ring"});
  }
  axes.forEach(({name}, i) => {
    const [x2,y2] = point(i,124);
    const [x,y] = point(i,146);
    add("line", {x1:0, y1:0, x2, y2});
    add("text", {x, y, "text-anchor":"middle", "dominant-baseline":"middle"}).textContent = name;
  });
  let missing = "";
  for (const j of [1,0]) {
    const points = axes.map(({scores}, i) => Number.isFinite(scores[j]) ? point(i, 1.24 * scores[j]) : null);
    const cls = j ? "model-b" : "model-a";
    if (points.includes(null)) {
      missing = j === 0 ? "A" : "B";
      points.forEach((p,i) => {
        const next = points[(i + 1) % points.length];
        if (p && next) add("line", {x1:p[0],y1:p[1],x2:next[0],y2:next[1],class:cls});
      });
    } else add("polygon", {points:points.join(" "), class:cls});
    points.forEach((p,i) => {
      if (!p) return;
      const dot = add("circle", {cx:p[0],cy:p[1],r:3.1,class:cls});
      const title = document.createElementNS(chart.namespaceURI,"title");
      title.textContent = axes[i].name + " · " + (j ? "B" : "A") + " " + axes[i].scores[j] + "%";
      dot.append(title);
    });
  }
  byId("scale-note").textContent = "Task accuracy (%) · 25 points per ring" +
    (missing ? " · Model " + missing + " reports only overall accuracy." : "");
}
models.forEach(select => select.addEventListener("change", () => {
  const other = models.find(m => m !== select);
  if (select.value === other.value) other.value = select.dataset.previous;
  models.forEach(m => m.dataset.previous = m.value);
  drawComparison();
}));

function setView(mode) {
  const main = tableIndex < 2;
  view = mode === "compare" && !main ? "table" : mode;
  byId("compare-mode").hidden = !main;
  for (const key of ["table","chart","compare"]) {
    byId(key + "-mode").setAttribute("aria-pressed", String(view === key));
  }
  byId("bars").hidden = byId("metric-choice").hidden = view !== "chart";
  byId("comparison").hidden = view !== "compare";
  byId("scores").parentElement.hidden = view !== "table";
  document.querySelector(".swipe").hidden = view !== "table";
  byId("rank-note").hidden = view !== "table" || !main;
  if (view === "chart") drawBars();
  if (view === "compare") drawComparison();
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
for (const mode of ["table","compare","chart"]) {
  byId(mode + "-mode").addEventListener("click", () => setView(mode));
}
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
function compareReaders(size) {
  readerSize = size;
  if (tableIndex < 2) {
    populateModels();
    if (view === "compare") drawComparison();
  }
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
