// Let the selected demo start before loading the media below the results.
function whenNear(element, load) {
  if (!("IntersectionObserver" in window)) return load();
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    load();
  }, {rootMargin: "600px 0px"});
  observer.observe(element);
}

// The film uses excerpt time. Case studies show one observation per second
// of playback and display the original (nonuniform) source timestamps.
function makePlayer(root, label, stampId) {
  const clock = t => [Math.floor(t / 60), Math.floor(t % 60)].map(n => String(n).padStart(2, "0")).join(":");
  root.innerHTML = `<div class="monitor">
    <video playsinline preload="none"></video>
    <span class="buffering" role="status" hidden>Loading…</span><span class="stamp"></span>
    <span class="unsupported" hidden>Video playback unavailable. Try a browser with WebM support.</span>
  </div>
  <div class="transport">
    <button type="button" class="toggle"></button>
    <input type="range" min="0" value="0">
    <output></output>
    <div class="sound" hidden>
      <button type="button" class="speaker">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">
          <path d="M3 9H7L12 5V19L7 15H3Z"/>
          <path class="waves" d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/>
          <path class="cross" d="M16 9L22 15M22 9L16 15"/>
        </svg>
      </button>
      <input type="range" min="0" max="1" value="0.75" step="0.05" aria-label="Volume">
    </div>
  </div>`;
  const video = root.querySelector("video");
  const isDemo = root.id === "movie-player";
  const buffering = root.querySelector(".buffering");
  if (isDemo) video.preload = "auto";
  else whenNear(root, () => { video.preload = "auto"; });
  const button = root.querySelector(".toggle");
  const range = root.querySelector("input");
  const stamp = root.querySelector(".stamp");
  const time = root.querySelector("output");
  const warning = root.querySelector(".unsupported");
  if (stampId) stamp.id = stampId;
  const sound = root.querySelector(".sound");
  range.setAttribute("aria-label",label + " timeline");
  const speaker = sound.querySelector(".speaker");
  const volume = sound.querySelector("input");
  let preferredVolume = volume.valueAsNumber;
  let muted = false;
  function updateAudio() {
    video.muted = sound.hidden || muted;
    video.volume = preferredVolume;
    volume.value = muted ? 0 : preferredVolume;
    volume.setAttribute("aria-valuetext",Math.round(volume.valueAsNumber*100)+"%");
    speaker.classList.toggle("muted",muted);
    speaker.title = muted ? "Unmute" : "Mute";
    speaker.setAttribute("aria-label",speaker.title);
  }
  speaker.onclick = () => {
    muted = !muted;
    updateAudio();
  };
  volume.oninput = () => {
    muted = volume.valueAsNumber===0;
    if (!muted) preferredVolume=volume.valueAsNumber;
    updateAudio();
  };
  let samples, paint, pending, end;
  function draw(pos) {
    const value = Math.max(0, Math.min(end, samples ? Math.floor(pos) : pos));
    const sec = samples ? samples[value] : value;
    const zone = samples && value < samples.length-4 ? "History" : "Recent";
    stamp.textContent = samples ? zone+"  /  "+clock(sec)+(sec%1 ? sec.toFixed(2).slice(-3) : "") : "";
    stamp.hidden = !samples;
    time.textContent = samples ? (value+1)+" / "+samples.length : clock(value)+" / "+clock(end);
    range.value = value;
    range.setAttribute("aria-valuetext",samples ? zone+" at "+sec+" seconds" : clock(value));
    if (paint) paint(value);
  }
  function toggleIcon() {
    const play = video.paused || video.ended;
    button.setAttribute("aria-label",(play ? "Play " : "Pause ")+label);
    button.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="'+
      (play ? "M5 2L18 10 5 18Z" : "M4 3H8V17H4ZM12 3H16V17H12Z")+'"/></svg>';
  }
  function applyPendingSeek() {
    if (pending === null || !video.readyState) return;
    const ranges = video.seekable;
    for (let i = 0; i < ranges.length; i++) {
      if (ranges.start(i) <= pending && pending <= ranges.end(i)) {
        video.removeAttribute("poster");
        video.currentTime = pending;
        pending = null;
        return;
      }
    }
  }
  function seek(t) {
    video.pause();
    video.preload = "auto";
    pending = t;
    applyPendingSeek();
    draw(t);
  }
  function load(name, times, render, initial=0, duration) {
    video.pause();
    samples = times;
    sound.hidden = !isDemo;
    updateAudio();
    video.setAttribute("aria-label",label + (sound.hidden ? " · silent replay" : " · replay with sound"));
    paint = render;
    end = times ? times.length-1 : duration;
    pending = initial || null;
    range.max = end;
    range.step = times ? 1 : .01;
    warning.hidden = true;
    buffering.hidden = isDemo;
    const url = "assets/" + name + ".webm";
    if (isDemo) video.poster = "assets/replay/" + name + "-0.jpg";
    video.src = isDemo ? url+"?v=stream10" : url;
    draw(initial);
    toggleIcon();
  }
  // A clip switch can leave the new timeline unseekable until more data arrives.
  for (const event of ["loadedmetadata", "progress", "loadeddata", "canplay", "canplaythrough"]) {
    video.addEventListener(event, applyPendingSeek);
  }
  video.addEventListener("loadeddata", () => { if (!video.seeking) buffering.hidden = true; });
  video.addEventListener("seeked", () => { buffering.hidden = true; });
  video.addEventListener("waiting", () => { buffering.hidden = video.paused; });
  for (const event of ["playing", "pause", "ended", "error"]) {
    video.addEventListener(event, () => { buffering.hidden = true; });
  }
  video.addEventListener("error", () => {warning.hidden = false;});
  video.addEventListener("timeupdate", () => {
    applyPendingSeek();
    if (pending === null) draw(video.currentTime);
  });
  video.addEventListener("ended", () => {draw(end);toggleIcon();});
  video.addEventListener("play", () => {
    if (video.paused) return;
    document.querySelectorAll("video").forEach(v => { if(v!==video) v.pause(); });
    toggleIcon();
  });
  video.addEventListener("playing", () => {
    if (!video.paused) video.removeAttribute("poster");
  });
  video.addEventListener("pause",toggleIcon);
  function play() {
    warning.hidden = true;
    if (video.error) video.load();
    video.play().catch(e => {
      if (e.name === "AbortError") return;
      buffering.hidden = true;
      warning.hidden = false;
    });
  }
  function toggle() {
    if (!video.paused) return video.pause();
    if (video.ended || video.currentTime>=end) seek(0);
    play();
  }
  button.addEventListener("click",toggle);
  video.addEventListener("click",toggle);
  range.addEventListener("input", () => seek(range.valueAsNumber));
  range.addEventListener("keydown", e => {
    if (!samples && ["ArrowLeft","ArrowRight"].includes(e.key)) {
      e.preventDefault();
      seek(Math.max(0,Math.min(end,range.valueAsNumber+(e.key==="ArrowLeft"?-1:1))));
    }
  });
  return {load, seek, play, pause:()=>video.pause()};
}

// Frame replays advance one sample per second. Source clips use the original
// time base. Keep the selected evidence and the play/pause state across views.
function makeCasePlayer(root, label, stampId) {
  const player = makePlayer(root, label, stampId);
  const video = root.querySelector("video");
  const bar = document.createElement("div");
  bar.className = "case-views";
  bar.innerHTML = `<div role="group" aria-label="${label} playback view">
    <button type="button"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1h6v6H1zm8 0h6v6H9zM1 9h6v6H1zm8 0h6v6H9z"/></svg>Model Frames</button>
    <button type="button"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1l12 7-12 7z"/></svg>Video</button>
  </div><small></small>`;
  root.prepend(bar);
  const [frames, source] = bar.querySelectorAll("button");
  const info = bar.querySelector("small");
  let name, times, clip, render, inVideo, position;

  // Use only observations already visible at this point in the source.
  function frameAt(t) {
    let i = 0;
    while (i + 1 < times.length && times[i + 1] <= t + 0.0005) i++;
    return i;
  }
  function show(asVideo, index, resume) {
    inVideo = asVideo;
    frames.setAttribute("aria-pressed", String(!inVideo));
    source.setAttribute("aria-pressed", String(inVideo));
    info.textContent = inVideo ? clip.rate + " fps source" : (times.length - 4) + " history · 4 recent";
    const paint = value => {
      position = value;
      if (render) render(inVideo ? frameAt(value) : value);
    };
    if (inVideo) player.load("cases/" + name, null, paint, times[index], clip.duration);
    else player.load(name, times, paint, index);
    if (resume) player.play();
  }
  function changeMode(asVideo) {
    if (!clip || inVideo === asVideo) return;
    const current = video.readyState >= 2 && !video.seeking ? video.currentTime : position;
    const index = inVideo ? frameAt(current) : Math.min(times.length - 1, Math.floor(current));
    show(asVideo, index, !video.paused && !video.ended);
  }
  frames.onclick = () => changeMode(false);
  source.onclick = () => changeMode(true);
  return {
    load(key, stamps, media, onFrame, initial = 0) {
      name = key;
      times = stamps;
      clip = media;
      render = onFrame;
      source.hidden = !clip;
      frames.disabled = !clip;
      show(false, initial, false);
    },
    seek(i) { player.seek(inVideo ? times[i] : i); }
  };
}

(() => {
  const movie = {
    name:"pilot", moments:[3, 10, 16.6, 26, 31], fact:"white headphones",
    clue:16.6, recent:29.8, end:33,
    clips:[
      [5.32, "A man in a grey jacket and light blue shirt is inside a helicopter, …"],
      [13.84, "… a fishing boat visible below in rough seas."],
      [21.28, "… another man with a beard and a leather jacket wearing white headphones is seated in the pilot’s seat, …"],
      [28.76, "A weathered fishing boat navigates turbulent seas under an overcast sky …"]
    ]
  };
  const stories = [{
      "name": "finals", moments:[2, 6, 13, 19, 23], fact:"THOMPSON",
      "label": "Curry · 2022 NBA Finals",
      "recent": 22,
      "end": 25,
      "clue": 6,
      "clips": [
          [
              4,
              "A basketball player in a blue and yellow jersey is seen bending over …"
          ],
          [
              10,
              "… another player in a blue jersey with \"THOMPSON\" and number 11 stands nearby …"
          ],
          [
              15,
              "… a Golden State Warriors player wearing jersey number 30 is seen bending over with his head down …"
          ],
          [
              21,
              "… a Golden State Warriors player is seen gesturing while standing near the sideline as the game clock ticks down."
          ]
      ],
      "intro": "Watch who walks past Stephen Curry before the camera cuts to the Warriors’ celebration.",
      "question": "What name was printed above number 11 on the blue jersey near the seated player, and what are the players in blue doing now?",
      "answer": "The name \"THOMPSON\" was printed above number 11 on the blue jersey, and the players in blue are celebrating their victory by huddling together and being surrounded by reporters and cameras.",
      "recentAnswer": "The name \"JAMES\" was printed above number 11, and the players in blue are celebrating their championship victory."
  }, {
    ...movie, label:"The Secret Life of Walter Mitty",
    intro:"Watch the pilot in the cockpit before the camera cuts to the fishing boat.",
    question:"What was the helicopter pilot wearing on his ears?",
    recentAnswer:"Based on the provided images, it is not possible to determine what the helicopter pilot was wearing on his ears.",
    answer:"Based on the recent observations, the helicopter pilot was wearing white headphones."
  }];
  const get = id => document.getElementById(id);
  const player = makePlayer(get("movie-player"),"Demo");
  const format = t => t.toFixed(2).replace(/0+$/,"").replace(/\.$/,"")+" s";
  // Emphasize a verbatim phrase only after revealing the recorded answer.
  function highlight(node, phrase, replay) {
    const text = node.textContent;
    const start = text.indexOf(phrase);
    if (start < 0) return;
    const mark = document.createElement("mark");
    mark.textContent = phrase;
    const part = replay ? document.createElement("button") : mark;
    if (replay) {
      part.type = "button";
      part.title = get("watch-clue").textContent;
      part.setAttribute("aria-label", phrase + " · " + part.title);
      part.onclick = replay;
      part.append(mark);
    }
    node.replaceChildren(text.slice(0, start), part, text.slice(start + phrase.length));
  }
  function selectStory(i) {
    player.pause();
    [...get("stories").children].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    const item = stories[i];
    get("opening").textContent = item.intro;
    get("watch-clue").textContent="Replay the clue at "+format(item.clue)+" ↻";
    const back = get("back-to-answer");
    back.hidden = true;
    const expand = get("show-all");
    function showAll(all) {
      expand.setAttribute("aria-expanded", String(all));
      expand.textContent = all ? "Collapse" : "All captions";
      get("clips").classList.toggle("expanded", all);
    }
    showAll(false);
    expand.onclick = () => showAll(expand.getAttribute("aria-expanded") !== "true");
    get("watch-clue").onclick=()=>{
      player.seek(item.clue);
      player.play();
      get("movie-player").parentElement.scrollIntoView({block:"center"});
    };
    get("query-time").textContent = "Question at "+format(item.end);
    get("query").textContent = item.question;
    const moments = item.moments.map((time, index) => {
      const button = document.createElement("button");
      button.type = "button";
      const image = document.createElement("img");
      image.alt = "";
      image.src = "assets/replay/" + item.name + "-" + (index + 1) + ".jpg";
      const label = document.createElement("span");
      label.textContent = format(time);
      button.append(image, label);
      button.setAttribute("aria-label", "Jump to " + format(time));
      button.onclick = () => player.seek(time);
      return button;
    });
    get("moments").replaceChildren(...moments);
    const lines = item.clips.map(([when],index)=>{
      const btn = document.createElement("button");
      btn.type="button";
      btn.innerHTML="<b></b><span></span>";
      btn.firstChild.textContent=format(when);
      btn.onclick=()=>player.seek(when);
      btn.title = "Jump to caption at " + format(when);
      return btn;
    });
    get("clips").replaceChildren(...lines);
    get("present").textContent="Recent frames  ·  "+format(item.recent)+" – "+format(item.end);
    get("present").onclick=()=>player.seek(item.recent);
    back.onclick = () => {
      player.seek(item.end);
      get("with").querySelector("button")?.focus({preventScroll:true});
      get("answers").scrollIntoView({block:"center"});
    };
    get("reveal").onclick = () => {
      const show = get("answers").hidden;
      back.hidden = true;
      player.seek(show ? item.end : 0);
      get(show ? "answers" : "movie-player").scrollIntoView({block:show ? "nearest" : "center"});
    };
    let lastClip = -1;
    player.load(item.name,null,t=>{
      const completed = item.clips.filter(([when]) => t >= when).length;
      const stage = completed + Number(t >= item.recent) + Number(t >= item.end);
      if (stage === lastClip) return;
      lastClip = stage;
      const moment = t >= item.recent ? item.clips.length : Math.min(completed, item.clips.length - 1);
      moments.forEach((button, i) => button.setAttribute("aria-pressed", String(i === moment)));
      item.clips.forEach(([when,excerpt],idx)=>{
        const known=t>=when;
        const b=lines[idx];
        b.lastChild.textContent=known ? excerpt : "Clip " + (idx+1);
        if (t >= item.end) highlight(b.lastChild, item.fact);
        b.classList.toggle("ready",known);
        // In the compact notebook, show the supporting clip alongside the final answer.
        b.classList.toggle("featured", t >= item.end ? excerpt.includes(item.fact) : idx === Math.max(0, completed - 1));
        b.setAttribute("aria-pressed",String(known && t < (item.clips[idx+1]?.[0] ?? item.recent)));
      });
      get("written").textContent=completed+" / "+lines.length+" clips";
      get("present").setAttribute("aria-pressed",String(t>=item.recent));
      get("answers").hidden=t<item.end;
      get("with").textContent = item.answer;
      get("without").textContent = item.recentAnswer;
      if (t >= item.end) {
        back.hidden = true;
        highlight(get("with"), item.fact, () => {
          get("watch-clue").click();
          back.hidden = false;
          back.focus({preventScroll:true});
        });
        if (item.name === "finals") highlight(get("without"), "JAMES");
      }
      get("reveal").textContent=t<item.end ? "Compare answers →" : "Back to start";
    },0,item.end);
  }
  if (stories.length>1) {
    get("stories").hidden=false;
    stories.forEach(({label},i)=>{
      const b=document.createElement("button");
      b.textContent=label;
      b.onclick=()=>selectStory(i);
      get("stories").append(b);
    });
  }
  const requested = new URLSearchParams(location.search).get("demo");
  selectStory(Math.max(0, stories.findIndex(item=>item.name===requested)));
})();
