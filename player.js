// The film uses excerpt time. Case studies show one observation per second
// of playback and display the original (nonuniform) source timestamps.
function makePlayer(root, label, stampId) {
  const clock = t => [Math.floor(t / 60), Math.floor(t % 60)].map(n => String(n).padStart(2, "0")).join(":");
  root.innerHTML = `<div class="monitor">
    <video playsinline preload="metadata"></video><span class="stamp"></span>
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
  function seek(t) {
    video.pause();
    if (video.readyState) video.currentTime = t;
    else pending = t;
    draw(t);
  }
  function load(name, times, render, initial=0, duration) {
    video.pause();
    samples = times;
    sound.hidden = !!times || name==="okc";
    updateAudio();
    video.setAttribute("aria-label",label + (sound.hidden ? " · silent replay" : " · replay with sound"));
    paint = render;
    end = times ? times.length-1 : duration;
    pending = initial;
    range.max = end;
    range.step = times ? 1 : .01;
    warning.hidden = true;
    const url = "assets/" + name + ".webm";
    video.src = url.startsWith("blob:") || times ? url : url+"?v=sound9";
    draw(initial);
    toggleIcon();
  }
  video.addEventListener("loadedmetadata", () => {
    if (pending !== null) video.currentTime = pending;
    pending = null;
  });
  video.addEventListener("error", () => {warning.hidden = false;});
  video.addEventListener("timeupdate", () => {
    if (pending === null) draw(video.currentTime);
  });
  video.addEventListener("ended", () => {draw(end);toggleIcon();});
  video.addEventListener("play", () => {
    document.querySelectorAll("video").forEach(v => { if(v!==video) v.pause(); });
    toggleIcon();
  });
  video.addEventListener("pause",toggleIcon);
  function play() {
    video.play().catch(e => { if (e.name !== "AbortError") warning.hidden=false; });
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

(() => {
  const movie = {
    name:"pilot", title:"The Secret Life of Walter Mitty", youtube:"xab5GLFZCKQ&t=254s",
    clue:16.6, format:"33 s · 25 fps · sound", recent:29.8, end:33,
    clips:[
      [5.32, "A man in a grey jacket and light blue shirt is inside a helicopter, …"],
      [13.84, "… a fishing boat visible below in rough seas."],
      [21.28, "… another man with a beard and a leather jacket wearing white headphones is seated in the pilot’s seat, …"],
      [28.76, "A weathered fishing boat navigates turbulent seas under an overcast sky …"]
    ]
  };
  const stories = [{
      "name": "finals",
      "label": "Curry · 2022 NBA Finals",
      "title": "Game 6 · CCTV Sports",
      "url": "https://sports.cctv.com/2022/06/17/VIDEjRpxlglq9HJMi3DeR6E7220617.shtml",
      "format": "25 s · 25 fps · sound",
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
      "original": [
          "A basketball player in a blue and yellow jersey is seen bending over, then raising his arms and smiling, while another player in a similar jersey is visible in front of him, with a scoreboard showing GS 103, BOS 90, and 4.2 seconds remaining in the 4th quarter.",
          "In the NBA Finals Game 6, a Golden State Warriors player wearing jersey number 35 is seen crouching on the court while another player in a blue jersey with \"THOMPSON\" and number 11 stands nearby, and a third player in a blue jersey with number 3 is also visible.",
          "In the fourth quarter of an NBA Finals game, a Golden State Warriors player wearing jersey number 30 is seen bending over with his head down while a referee gestures nearby on the court.",
          "In the fourth quarter of an NBA Finals game, with 3.2 seconds remaining and the score at 103-90, a Golden State Warriors player is seen gesturing while standing near the sideline as the game clock ticks down."
      ],
      "intro": "As the final seconds tick away, Stephen Curry sits on the court. Watch who walks past him before the broadcast cuts to the Warriors’ celebration.",
      "question": "What name was printed above number 11 on the blue jersey near the seated player, and what are the players in blue doing now?",
      "answer": "The name \"THOMPSON\" was printed above number 11 on the blue jersey, and the players in blue are celebrating their victory by huddling together and being surrounded by reporters and cameras.",
      "recentAnswer": "The name \"JAMES\" was printed above number 11, and the players in blue are celebrating their championship victory.",
      "note": "At 6 s, THOMPSON is visible above 11. The second caption retains this detail but misreads the seated player’s number as 35. The final four frames show the celebration."
  }, {
    ...movie, label:"The Secret Life of Walter Mitty",
    intro:"Watch the scene move from the cockpit to the sea. Each caption appears once the model has seen the last sample in its clip.",
    question:"What was the helicopter pilot wearing on his ears?",
    recentAnswer:"Based on the provided images, it is not possible to determine what the helicopter pilot was wearing on his ears.",
    answer:"Based on the recent observations, the helicopter pilot was wearing white headphones.",
    note:"Caption excerpts and first sentences of recorded answers. The third caption records the white headphones."
  }];
  const get = id => document.getElementById(id);
  const player = makePlayer(get("movie-player"),"Demo");
  const format = t => t.toFixed(2).replace(/0+$/,"").replace(/\.$/,"")+" s";
  function selectStory(i) {
    player.pause();
    [...get("stories").children].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    const item = stories[i];
    get("opening").textContent = item.intro;
    get("movie-source").textContent = item.title+" ↗";
    get("movie-source").href = item.url || "https://www.youtube.com/watch?v="+item.youtube;
    get("movie-format").textContent = item.format;
    get("audio-source").hidden = item.name!=="pilot";
    get("watch-clue").textContent="Replay the clue at "+format(item.clue)+" ↻";
    get("watch-clue").onclick=()=>{
      player.seek(item.clue);
      player.play();
    };
    const details=get("raw-memory");
    details.open=false;
    details.hidden=!item.original;
    details.querySelector("ol").replaceChildren(...(item.original || []).map(text=>{
      const li=document.createElement("li");
      li.textContent=text;
      return li;
    }));
    get("query-time").textContent = "Question at "+format(item.end);
    get("query").textContent = item.question;
    get("without").textContent = item.recentAnswer;
    get("with").textContent = item.answer;
    get("playback-note").textContent = "Training-free StreamDuo · Qwen3-VL-8B reader. "+item.note;
    const lines = item.clips.map(([when],index)=>{
      const btn = document.createElement("button");
      btn.type="button";
      btn.innerHTML="<b></b><span></span>";
      btn.firstChild.textContent=format(when);
      btn.onclick=()=>player.seek(when);
      btn.lastChild.textContent="Clip "+(index+1)+" · Jump to caption";
      return btn;
    });
    get("clips").replaceChildren(...lines);
    get("present").textContent="Recent frames  ·  "+format(item.recent)+" – "+format(item.end);
    get("present").onclick=()=>player.seek(item.recent);
    get("reveal").onclick=()=>player.seek(get("answers").hidden ? item.end : 0);
    let lastClip = -1;
    player.load(item.name,null,t=>{
      const stage = item.clips.filter(([when])=>t>=when).length + Number(t>=item.recent) + Number(t>=item.end);
      if (stage===lastClip) return;
      lastClip=stage;
      let count=0;
      item.clips.forEach(([when,excerpt],idx)=>{
        const known=t>=when;
        if (known) count++;
        const b=lines[idx];
        b.lastChild.textContent=known ? excerpt : "Clip "+(idx+1)+" · Jump to caption";
        b.classList.toggle("ready",known);
        b.setAttribute("aria-pressed",String(known && t < (item.clips[idx+1]?.[0] ?? item.recent)));
      });
      get("written").textContent=count+" / "+lines.length+" clips";
      get("present").setAttribute("aria-pressed",String(t>=item.recent));
      get("answers").hidden=t<item.end;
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
