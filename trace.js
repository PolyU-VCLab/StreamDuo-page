// Recorded decoder-layer margins from the paper's Figure 3, layers 24–36.
(() => {
  const series = [
    {name:"Caption memory", color:"#305b88", answer:"D", text:"In the closet with other shirts.",
      evidence:"The earlier captions mention a closet containing hanging clothes."},
    {name:"Visual memory", color:"#526a36", answer:"D", text:"In the closet with other shirts.",
      evidence:"The reader sees sampled historical frames, including the closet at 8 s."},
    {name:"Recent only", color:"#a54319", answer:"C", text:"On the dresser in the bathroom.",
      evidence:"The four recent frames show no closet. The earlier evidence is missing."},
    {name:"Edited captions", color:"#a12b3b", answer:"B", text:"On the dresser in the bedroom.",
      evidence:"Both captions now describe a dresser containing folded shirts. The recent frames stay fixed."}
  ];
  const margins = [
  [
    1.3125,
    1.78125,
    1.6875,
    0.5
  ],
  [
    7.75,
    6.5625,
    -0.4375,
    -5.125
  ],
  [
    4.8125,
    4.75,
    -0.5,
    -5.21875
  ],
  [
    4.0625,
    4.375,
    -0.3125,
    -4.75
  ],
  [
    4.59375,
    4.25,
    -0.3125,
    -4.34375
  ],
  [
    1.5625,
    1.5,
    -1.625,
    -5.34375
  ],
  [
    8.0625,
    4.8125,
    -2.875,
    -7.5
  ],
  [
    7.25,
    3.9375,
    -2.375,
    -7.0
  ],
  [
    11.4375,
    8.0,
    0.8125,
    -11.34375
  ],
  [
    9.875,
    6.875,
    -1.75,
    -10.0625
  ],
  [
    11.125,
    7.3125,
    -2.4375,
    -7.0625
  ],
  [
    8.4375,
    6.0,
    -1.6875,
    -5.5625
  ],
  [
    11.25,
    4.875,
    -2.25,
    -6.25
  ]
];
  const get = id => document.getElementById(id);
  const times = [0,5,8,11,12,17,20,23,24,25,26,27];
  const ns = "http://www.w3.org/2000/svg";
  function svg(tag,attrs) {
    const el = document.createElementNS(ns,tag);
    for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
    return el;
  }

  // Viewports into the original paper artwork. The paper enlarges the 8 s frame.
  function photo(i) {
    const [x,y,w] = i === 2 ? [261.2,55.2,121.5] : i < 8 ?
      [14.6+43.36*(i%4),58.45+37.7*Math.floor(i/4),40.3] :
      [429.85+58.96*(i%2),58.48+34.17*Math.floor((i-8)/2),55.9];
    const frame = svg("svg",{viewBox:[x,y,w,w*9/16].join(" "),"aria-hidden":"true"});
    frame.append(svg("image",{width:566.929,height:266.457,preserveAspectRatio:"none"}));
    return frame;
  }
  const frames = get("filmstrip");
  const trace = makeCasePlayer(get("trace-player"), "Closet", "stamp");
  times.forEach((t,i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", (i<8 ? "History" : "Recent frame") + " at " + t + " seconds");
    b.append(photo(i));
    b.addEventListener("click",()=>trace.seek(i));
    frames.append(b);
  });
  whenNear(frames, () => {
    frames.querySelectorAll("image").forEach(image => image.setAttribute("href","assets/trace.jpg"));
  });
  trace.load("closet", times, {duration:28, rate:1}, i => {
    [...frames.children].forEach((b,j) => b.setAttribute("aria-pressed", String(i===j)));
  }, 2);
  frames.addEventListener("keydown",e=>{
    if(!["ArrowRight","ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const i = [...frames.children].indexOf(e.target);
    const next = frames.children[(i+(e.key==="ArrowRight"?1:-1)+times.length)%times.length];
    next.focus(); next.click();
  });

  const plot = get("trace-plot");
  const X = i => 35 + 35*i;
  const Y = n => 96 - n*6.7;
  for (const v of [-10,-5,0,5,10]) {
    plot.append(svg("line",{x1:35,x2:455,y1:Y(v),y2:Y(v),stroke:v?"#ded5d0":"#968b92"}));
  }
  // Fixed Arial tick labels share the same viewBox as the interactive traces.
  plot.append(svg("image",{href:"assets/trace-ticks.svg",width:480,height:207,"aria-hidden":"true"}));
  const paths = series.map(({color},i)=>{
    const path=svg("polyline",{points:margins.map((r,j)=>X(j)+","+Y(r[i])).join(" "),fill:"none",
      stroke:color,"stroke-width":2.5,"stroke-linejoin":"round","stroke-dasharray":["none","8 5","2 4","10 4 2 4"][i]});
    plot.append(path);
    return path;
  });
  const cursor=svg("line",{y1:5,y2:181,stroke:"#847980","stroke-dasharray":"3 3"});
  const dot=svg("circle",{r:5,stroke:"#ffffff","stroke-width":2});
  plot.append(cursor,dot);
  const slider=get("layer");
  const edits = document.querySelectorAll(".intervention button");
  const paired = get("margin-pair").querySelectorAll("b");
  const signed = value => (value > 0 ? "+" : "") + value;
  let active=0;
  function readLayer() {
    const i=Number(slider.value)-24;
    const value=margins[i][active];
    get("logit").textContent=signed(value);
    paired[0].textContent=signed(margins[i][0]);
    paired[1].textContent=signed(margins[i][3]);
    get("layer-id").textContent=slider.value;
    slider.setAttribute("aria-valuetext","Layer "+slider.value+", margin "+get("logit").textContent);
    cursor.setAttribute("x1",X(i));cursor.setAttribute("x2",X(i));
    dot.setAttribute("cx",X(i));dot.setAttribute("cy",Y(value));dot.setAttribute("fill",series[active].color);
  }
  slider.addEventListener("input",readLayer);
  function point(e) {
    const pt = new DOMPoint(e.clientX,e.clientY).matrixTransform(plot.getScreenCTM().inverse());
    slider.value = Math.round((pt.x-35)/35)+24;
    readLayer();
  }
  plot.addEventListener("pointerdown",e=>{plot.setPointerCapture(e.pointerId);point(e)});
  plot.addEventListener("pointermove",e=>{if(e.buttons===1)point(e)});
  const choices=get("trace-choices");
  function choose(i) {
    active=i;
    edits.forEach((b,j) => b.setAttribute("aria-pressed", String(i === (j ? 3 : 0))));
    const s=series[i];
    get("trace").style.setProperty("--series",s.color);
    [...choices.children].forEach((b,j)=>b.setAttribute("aria-pressed",String(j===i)));
    paths.forEach((path,j)=>path.setAttribute("opacity",i===j?1:.46));
    plot.insertBefore(paths[i],cursor);
    get("prediction").textContent=s.answer+" · "+s.text;
    get("verdict").textContent=s.answer==="D"?"Correct":"Incorrect";
    get("reason").textContent=s.evidence;
    readLayer();
  }
  series.forEach((s,i)=>{
    const b=document.createElement("button");
    b.textContent=s.name;
    b.style.setProperty("--line-color",s.color);
    b.addEventListener("click",()=>choose(i));
    choices.append(b);
  });
  edits[0].onclick=()=>choose(0);
  edits[1].onclick=()=>choose(3);
  choose(0);
  get("trace").hidden=false;

})();
