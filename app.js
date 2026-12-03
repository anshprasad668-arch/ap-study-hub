const pages = ["homePage","subjectsPage","chaptersPage","chapterPage","playerPage","aboutPage","contactPage","privacyPage","termsPage"];
let currentSubject = null, currentChapter = null, currentLecture = null, currentLectureKey = "";
const $ = id => document.getElementById(id);
const PROGRESS_KEY = "ap_study_progress_v1";

// Storage is optional: private browsing or browser policies must not crash the app.
function readStorage(key, fallback = null) {
  try { const value = localStorage.getItem(key); return value === null ? fallback : value; }
  catch { return fallback; }
}
function writeStorage(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch { return false; }
}
function loadProgress() {
  try {
    const parsed = JSON.parse(readStorage(PROGRESS_KEY, "{}"));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch { return {}; }
}
let progress = loadProgress();
let enrolled = readStorage("ap_enrolled", "0") === "1";
let hlsInstance = null, holdTimer = null, holding = false, playerFailed = false;
let selectedPlaybackRate = 1;
function saveProgress() {
  if (!writeStorage(PROGRESS_KEY, JSON.stringify(progress))) {
    const status = $("playerStatus");
    if (status) status.textContent = "Progress could not be saved in this browser";
  }
}
function lectureKey(ch, i) { return `${currentSubject?.name || "subject"}::${ch.no}::${i}`; }
function getChapterConfig(subject, chapter) {
  const scopedKey = `${subject?.id || "subject"}:${chapter.no}`;
  return CHAPTER_LINKS[scopedKey] || CHAPTER_LINKS[chapter.no] || {};
}
function showPage(id) {
  pages.forEach(page => $(page)?.classList.toggle("active", page === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function setVideoMessage(title, message) {
  $("videoMessageTitle").textContent = title;
  $("videoMessageText").textContent = message;
}
function stopVideo() {
  clearTimeout(holdTimer); holding = false;
  if (hlsInstance) { hlsInstance.destroy(); hlsInstance = null; }
  const video = $("videoPlayer");
  video.pause(); video.removeAttribute("src"); video.load();
  selectedPlaybackRate = 1;
  video.playbackRate = 1;
  $("playbackRateSelect").value = "1";
  currentLecture = null; currentLectureKey = ""; playerFailed = false;
  $("videoFrame").classList.remove("has-video");
  $("videoEmpty").style.display = "flex";
  setVideoMessage("Lecture video link not added yet", "A video URL has not been configured for this lecture.");
  $("notesDrawer").hidden = true; $("notesFrame").src = "about:blank";
  $("qualitySelect").innerHTML = '<option value="auto">Auto</option>';
  $("qualitySelect").onchange = null;
  $("playerStatus").textContent = "▶ Ready to learn";
}
function goHome(){showPage("homePage");stopVideo();}
$("homeBrand").addEventListener("click",goHome); $("homeBtn").addEventListener("click",goHome);
document.querySelectorAll("[data-page]").forEach(link=>link.addEventListener("click",()=>{stopVideo();showPage(link.dataset.page);}));
$("batchStudyBtn").addEventListener("click",()=>{renderSubjects();showPage("subjectsPage");});
$("enrollBtn").addEventListener("click",()=>{enrolled=!enrolled;writeStorage("ap_enrolled",enrolled?"1":"0");updateEnroll();});
function updateEnroll(){ $("enrollBtn").textContent=enrolled?"Enrolled ✓":"Enroll  ♧";$("myBatchCount").textContent=enrolled?"1":"0";$("enrollBtn").classList.toggle("enrolled",enrolled);}
updateEnroll();
function setBatchTab(which){$("allBatchesTab").classList.toggle("active",which==="all");$("myBatchesTab").classList.toggle("active",which==="mine");$("batchGrid").hidden=which==="mine"&&!enrolled;$("myBatchEmpty").hidden=!(which==="mine"&&!enrolled);}
$("allBatchesTab").addEventListener("click",()=>setBatchTab("all"));$("myBatchesTab").addEventListener("click",()=>setBatchTab("mine"));
document.querySelectorAll("[data-back]").forEach(btn=>btn.addEventListener("click",()=>{if(btn.dataset.back==="chapterPage")stopVideo();showPage(btn.dataset.back);}));
function renderSubjects(){
  $("subjectGrid").innerHTML="";
  STUDY_CONTENT.subjects.forEach(subject=>{
    const card=document.createElement("button");card.className="subject-card";
    card.innerHTML=`<span class="subject-symbol">${subject.symbol}</span><b>${subject.name}</b><small>${subject.chapters.length?subject.chapters.length+" chapters · "+subject.chapters.reduce((sum,ch)=>sum+(ch.count||0),0)+(subject.placeholderLectures?" starter lecture slots":" lectures"):"Chapter links can be added"}${subject.book?`<br>${subject.book}`:""}</small><span class="subject-arrow">→</span>`;
    card.addEventListener("click",()=>openSubject(subject));$("subjectGrid").appendChild(card);
  });
}
function openSubject(subject){
  currentSubject=subject;$("subjectEyebrow").textContent=subject.name.toUpperCase();$("chaptersTitle").textContent=subject.name+" chapters";$("subjectBookMeta").textContent=subject.book?`${subject.book} · Choose a chapter to view its lectures and resources.`:"Choose a chapter to view its lectures, DPP and notes.";
  const list=$("chapterList");list.innerHTML="";
  if(!subject.chapters.length)list.innerHTML=`<div class="empty-state">Chapters for ${subject.name} have not been added yet. Add them in content.js.</div>`;
  subject.chapters.forEach(ch=>{
    const cfg=getChapterConfig(subject,ch), count=(cfg.lectures||[]).length;
    const done=(cfg.lectures||[]).filter((_,i)=>progress[lectureKey(ch,i)]).length;
    const complete=!!progress[`chapter::${subject.name}::${ch.no}`];
    const btn=document.createElement("button");btn.className="chapter-card";
    const detail=ch.poem?`<span class="chapter-subtitle">Paired poem: ${ch.poem}</span>`:ch.part?`<span class="chapter-subtitle">Ganita Manjari · Part ${ch.part}</span>`:"";
    btn.innerHTML=`<span class="chapter-number">${complete?"✓":String(ch.displayNo??ch.no).padStart(2,"0")}</span><span class="chapter-info"><b>${ch.title}</b>${detail}<small>${done}/${count} lectures completed${complete?" · Chapter completed":""}</small><span class="chapter-progress"><i style="width:${count?done/count*100:0}%"></i></span></span><span class="chapter-arrow">→</span>`;
    btn.addEventListener("click",()=>openChapter(ch));list.appendChild(btn);
  });
  showPage("chaptersPage");
}
function openChapter(ch){
  currentChapter=ch;const config=getChapterConfig(currentSubject,ch);
  $("chapterSubject").textContent=currentSubject.name.toUpperCase();$("chapterTitle").textContent=(ch.displayNo ?? ch.no)+". "+ch.title;
  const lectures=config.lectures||[];$("chapterMeta").textContent=[`${lectures.length} lecture${lectures.length===1?"":"s"}`, currentSubject.book, ch.poem?`Paired poem: ${ch.poem}`:null, ch.part?`Part ${ch.part}`:null].filter(Boolean).join(" · ");
  $("lectureCount").textContent=lectures.length+" lectures";
  const list=$("lectureList");list.innerHTML="";
  lectures.forEach((lecture,i)=>{
    const item=typeof lecture==="string"?{title:"Lecture "+(i+1),videoUrl:lecture,notesUrl:""}:lecture;
    const key=lectureKey(ch,i), done=!!progress[key];
    const row=document.createElement("div");row.className="lecture-item"+(done?" is-complete":"");
    row.innerHTML=`<div class="lecture-main"><button class="lecture-play" aria-label="Play ${item.title}">▶</button><span class="lecture-text"><b>${item.title}</b><small>${item.videoUrl?"Video available":"Video URL not added"} · ${done?"Completed":"Not completed"}</small></span><button class="watch-btn">Watch lecture</button><label class="lecture-check" title="Mark completed"><input type="checkbox" ${done?"checked":""}><span>✓</span></label></div><button class="lecture-notes ${item.notesUrl?"":"missing"}" type="button" ${item.notesUrl?"":"disabled"}>▤ &nbsp; ${item.notesUrl?"Lecture notes PDF":"Notes not added"}</button>`;
    const play=()=>openPlayer(item,key);
    row.querySelector(".lecture-play").addEventListener("click",play);row.querySelector(".watch-btn").addEventListener("click",play);
    row.querySelector(".lecture-check input").addEventListener("change",e=>{progress[key]=e.target.checked;saveProgress();openChapter(ch);});
    row.querySelector(".lecture-notes").addEventListener("click",()=>openPlayer(item,key,true));
    list.appendChild(row);
  });
  let chapterDone=$("chapterCompleteRow");
  if(!chapterDone){chapterDone=document.createElement("label");chapterDone.id="chapterCompleteRow";chapterDone.className="chapter-complete-row";$("chapterMeta").after(chapterDone);}
  const ckey=`chapter::${currentSubject.name}::${ch.no}`;
  chapterDone.innerHTML=`<input type="checkbox" id="chapterComplete" ${progress[ckey]?"checked":""}><span>Mark entire chapter as completed</span>`;
  $("chapterComplete").addEventListener("change",e=>{progress[ckey]=e.target.checked;saveProgress();openChapter(ch);});
  setResourceLink("dppLink",config.dppUrl,"DPP PDF URL not added for this chapter");showPage("chapterPage");
}
function setResourceLink(id,url,label){const a=$(id);a.href=url||"#";a.classList.toggle("disabled-resource",!url);a.onclick=e=>{if(!url){e.preventDefault();alert(label+". Add it in content.js.");}};}
function populateQuality(levels){
  const sel=$("qualitySelect");sel.innerHTML='<option value="auto">Auto</option>';
  [...levels].reverse().forEach((level,index)=>{const original=levels.length-1-index;const opt=document.createElement("option");opt.value=String(original);opt.textContent=(level.height?level.height+"p":"Level "+(original+1));sel.appendChild(opt);});
}
function showPlayerError(message) {
  if (playerFailed) return;
  playerFailed = true;
  const video = $("videoPlayer");
  video.pause();
  if (hlsInstance) { hlsInstance.destroy(); hlsInstance = null; }
  video.removeAttribute("src"); video.load();
  $("videoFrame").classList.remove("has-video");
  $("videoEmpty").style.display = "flex";
  setVideoMessage("Unable to play this lecture", message);
  $("playerStatus").textContent = "⚠ Playback unavailable";
}

function openPlayer(item, key, showNotes = false) {
  currentLecture = item; currentLectureKey = key; playerFailed = false;
  $("playerChapter").textContent = (currentChapter.displayNo ?? currentChapter.no) + ". " + currentChapter.title;
  $("playerTitle").textContent = item.title;
  $("lectureComplete").checked = !!progress[key];
  $("notesToggle").disabled = !item.notesUrl;
  $("notesToggle").classList.toggle("disabled", !item.notesUrl);
  $("playerNotesLink").href = item.notesUrl || "#";
  $("notesFrame").src = item.notesUrl || "about:blank";
  $("notesDrawer").hidden = !showNotes;
  $("notesToggle").querySelector("span").textContent = showNotes ? "−" : "＋";

  const video = $("videoPlayer");
  if (hlsInstance) { hlsInstance.destroy(); hlsInstance = null; }
  video.pause(); video.removeAttribute("src"); video.load();
  selectedPlaybackRate = 1;
  video.playbackRate = 1;
  $("playbackRateSelect").value = "1";
  $("qualitySelect").innerHTML = '<option value="auto">Auto</option>';
  $("qualitySelect").onchange = null;
  $("videoFrame").classList.remove("has-video");

  if (!item.videoUrl) {
    $("videoEmpty").style.display = "flex";
    setVideoMessage("Lecture video link not added yet", "This lecture is listed, but its video URL has not been added.");
    $("playerStatus").textContent = "Video link not available";
  } else {
    $("videoEmpty").style.display = "none";
    $("videoFrame").classList.add("has-video");
    $("playerStatus").textContent = "Connecting to lecture stream…";

    const isHls = /\.m3u8($|\?)/i.test(item.videoUrl);
    if (isHls && window.Hls && Hls.isSupported()) {
      let recoveries = 0;
      hlsInstance = new Hls({
        capLevelToPlayerSize: true,
        startLevel: -1,
        enableWorker: true,
        lowLatencyMode: false,
        maxBufferLength: 30,
        maxMaxBufferLength: 60,
        backBufferLength: 30,
        manifestLoadingTimeOut: 20000,
        manifestLoadingMaxRetry: 4,
        manifestLoadingRetryDelay: 1000,
        levelLoadingMaxRetry: 4,
        fragLoadingMaxRetry: 6,
        fragLoadingRetryDelay: 1000
      });
      hlsInstance.loadSource(item.videoUrl);
      hlsInstance.attachMedia(video);
      hlsInstance.on(Hls.Events.MANIFEST_PARSED, (_event, data) => {
        if (playerFailed) return;
        populateQuality(data.levels || []);
        $("playerStatus").textContent = "▶ Stream ready · Press play to start";
      });
      hlsInstance.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal || playerFailed || !hlsInstance) return;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && recoveries < 2) {
          recoveries += 1;
          $("playerStatus").textContent = "Connection interrupted · Reconnecting…";
          hlsInstance.startLoad();
        } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR && recoveries < 2) {
          recoveries += 1;
          $("playerStatus").textContent = "Recovering video playback…";
          hlsInstance.recoverMediaError();
        } else {
          showPlayerError("The stream could not be loaded. Check your connection or try again later.");
        }
      });
    } else if (isHls && video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native HLS playback for Safari and compatible browsers.
      video.src = item.videoUrl;
      video.load();
      $("playerStatus").textContent = "▶ Stream ready · Press play to start";
    } else {
      video.src = item.videoUrl;
      video.load();
      $("playerStatus").textContent = "▶ Video ready · Press play to start";
    }
  }

  showPage("playerPage");
  if (showNotes && item.notesUrl) $("notesDrawer").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

$("lectureComplete").addEventListener("change",e=>{if(!currentLectureKey)return;progress[currentLectureKey]=e.target.checked;saveProgress();$("playerStatus").textContent=e.target.checked?"✓ Lecture completed":"Lecture marked incomplete";});
$("notesToggle").addEventListener("click",()=>{if(!currentLecture?.notesUrl)return;const drawer=$("notesDrawer");drawer.hidden=!drawer.hidden;$("notesToggle").querySelector("span").textContent=drawer.hidden?"＋":"−";if(!drawer.hidden)drawer.scrollIntoView({behavior:"smooth",block:"nearest"});});
$("fullscreenBtn").addEventListener("click",async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if($("videoFrame").requestFullscreen)await $("videoFrame").requestFullscreen();else $("videoPlayer").webkitEnterFullscreen?.();}catch(e){alert("Full-screen is not available in this browser.");}});
const video=$("videoPlayer");
$("playbackRateSelect").addEventListener("change", event => {
  const rate = Number(event.target.value);
  if (!Number.isFinite(rate) || rate <= 0) return;
  selectedPlaybackRate = rate;
  video.playbackRate = rate;
  const label = rate === 1 ? "1×" : `${rate}×`;
  $("playerStatus").textContent = `Playback speed set to ${label}`;
});
function togglePlayback(){if(video.paused)video.play().catch(()=>{});else video.pause();}
document.addEventListener("keydown",e=>{
  if(!$("playerPage").classList.contains("active"))return;
  const tag=document.activeElement?.tagName;if(["INPUT","SELECT","TEXTAREA","BUTTON"].includes(tag))return;
  if(e.code==="Space"){e.preventDefault();togglePlayback();}
  else if(e.key==="ArrowRight"){e.preventDefault();video.currentTime=Math.min(video.duration||Infinity,video.currentTime+5);}
  else if(e.key==="ArrowLeft"){e.preventDefault();video.currentTime=Math.max(0,video.currentTime-5);}
  else if(e.key.toLowerCase()==="f"){$("fullscreenBtn").click();}
  else if(e.key==="ArrowUp"){e.preventDefault();video.volume=Math.min(1,video.volume+.05);}
  else if(e.key==="ArrowDown"){e.preventDefault();video.volume=Math.max(0,video.volume-.05);}
});
function startHold(e){if(e.target.closest("button,select,a,input"))return;holding=true;holdTimer=setTimeout(()=>{if(holding&&!video.paused){video.playbackRate=2;$("holdSpeed").classList.add("visible");}},220);}
function endHold(){
  holding = false;
  clearTimeout(holdTimer);
  if (video.playbackRate !== selectedPlaybackRate) video.playbackRate = selectedPlaybackRate;
  $("holdSpeed").classList.remove("visible");
}
$("videoFrame").addEventListener("pointerdown",startHold);["pointerup","pointerleave","pointercancel"].forEach(ev=>$("videoFrame").addEventListener(ev,endHold));
video.addEventListener("play",()=>$("playerStatus").textContent="▶ Playing");
video.addEventListener("pause",()=>$("playerStatus").textContent="Ⅱ Paused");
video.addEventListener("ended",()=>{$("playerStatus").textContent="✓ Lecture finished";if(currentLectureKey){progress[currentLectureKey]=true;saveProgress();$("lectureComplete").checked=true;}});
video.addEventListener("waiting",()=>{if(currentLecture?.videoUrl&&!playerFailed)$("playerStatus").textContent="Loading video…";});
video.addEventListener("playing",()=>{if(!playerFailed)$("playerStatus").textContent="▶ Playing";});
video.addEventListener("error",()=>{if(currentLecture?.videoUrl&&!playerFailed)showPlayerError("The video host returned a playback error. Please retry in a moment.");});
$("videoFrame").addEventListener("contextmenu",event=>event.preventDefault());
renderSubjects();
