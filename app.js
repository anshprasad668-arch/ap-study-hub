const pages = ["homePage","subjectsPage","chaptersPage","chapterPage","livePage","playerPage","project45Page","aboutPage","contactPage","privacyPage","termsPage"];
let currentSubject = null, currentChapter = null, currentLecture = null, currentLectureKey = "";
let activeBatch = "aarambh";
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
  const chapterNo = chapter && chapter.no != null ? chapter.no : "unknown";
  const scopedKey = `${subject?.id || "subject"}:${chapterNo}`;
  const fallback = activeBatch === "abhay"
    ? { lectures: [{title:"Lecture 1",videoUrl:"",notesUrl:""},{title:"Lecture 2",videoUrl:"",notesUrl:""}], dppUrl:"" }
    : { lectures: [], dppUrl:"" };
  const source = activeBatch === "abhay" ? ABHAY_CHAPTER_LINKS : CHAPTER_LINKS;
  const config = source?.[scopedKey] ?? source?.[chapterNo] ?? fallback;
  return config && typeof config === "object" ? config : fallback;
}
function showPage(id) {
  const target = pages.includes(id) ? id : "homePage";
  document.body.classList.toggle("home-mode", target === "homePage");
  pages.forEach(page => { const node = $(page); if (node) node.classList.toggle("active", page === target); });
  // Scrolling is cosmetic; a browser that does not support smooth options must not block navigation.
  try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch { window.scrollTo(0, 0); }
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
$("batchStudyBtn").addEventListener("click",()=>{document.body.classList.add("abhay-theme");activeBatch="aarambh";$("abhayTools").hidden=true;$("subjectEyebrow").textContent="AARAMBH 26-27";renderSubjects();showPage("subjectsPage");});
$("abhayStudyBtn").addEventListener("click",()=>{document.body.classList.add("abhay-theme");activeBatch="abhay";$("abhayTools").hidden=false;$("subjectEyebrow").textContent="9TH ABHAY BATCH 2027";renderSubjects();showPage("subjectsPage");});
function renderLiveSessions(targetId){
  const target=$(targetId); if(!target)return; target.innerHTML="";
  const sessions=ABHAY_BATCH_CONFIG.liveSessions||[];
  sessions.forEach((session,i)=>{
    const card=document.createElement("article");card.className="live-session-card";
    const ready=!!(session.streamUrl||(!i&&ABHAY_BATCH_CONFIG.liveStreamUrl));
    card.innerHTML=`<div class="live-session-top"><span class="live-pulse"></span><b>${session.title||`Live Class ${i+1}`}</b><span class="live-status">${ready?"STREAM READY":"COMING SOON"}</span></div><p>${[session.subject,session.date,session.time].filter(Boolean).join(" · ")||"Subject, date and time will be announced."}</p><button class="live-join-btn" ${ready?"":"data-soon=1"}>${ready?"Join live class":"Coming Soon"} →</button>`;
    card.querySelector("button").addEventListener("click",()=>{const url=session.streamUrl||(i===0?ABHAY_BATCH_CONFIG.liveStreamUrl:"");if(url)window.location.assign(url);else alert("Coming Soon! The live class stream has not been added yet.");});
    target.appendChild(card);
  });
}
function showAbhayLive(){renderLiveSessions("liveSessionList");showPage("livePage");}
$("abhayLiveBtn").addEventListener("click",showAbhayLive);
$("abhayLiveOption").addEventListener("click",showAbhayLive);
$("project45OpenBtn").addEventListener("click",openProject45);
$("project45ImageLink").addEventListener("click",e=>{e.preventDefault();openProject45();});
$("live45OpenBtn").addEventListener("click",openProject45);
$("live45ImageLink").addEventListener("click",e=>{e.preventDefault();openProject45();});
$("live45TopBtn").addEventListener("click",()=>{stopVideo();openProject45();});
$("project45BackBtn").addEventListener("click",()=>showPage("homePage"));
$("project45ReloadBtn").addEventListener("click",()=>{const frame=$("project45Frame");frame.src="about:blank";setTimeout(()=>{frame.src="https://elitepromax.ai.studio/batch/6b016719ce8b46bda2b9af5f";},30);});
function openProject45(){
  const frame=$("project45Frame");
  if(frame.src==="about:blank" || !frame.src.includes("elitepromax.ai.studio")) frame.src="https://elitepromax.ai.studio/batch/6b016719ce8b46bda2b9af5f";
  showPage("project45Page");
}

// The weekly timetable feature was removed. Two plain image tags are kept in index.html for optional batch images.

$("enrollBtn").addEventListener("click",()=>{enrolled=!enrolled;writeStorage("ap_enrolled",enrolled?"1":"0");updateEnroll();});
function updateEnroll(){ $("enrollBtn").textContent=enrolled?"Enrolled ✓":"Enroll  ♧";$("myBatchCount").textContent=enrolled?"1":"0";$("enrollBtn").classList.toggle("enrolled",enrolled);}
updateEnroll();
function setBatchTab(which){$("allBatchesTab").classList.toggle("active",which==="all");$("myBatchesTab").classList.toggle("active",which==="mine");$("batchGrid").hidden=which==="mine"&&!enrolled;$("myBatchEmpty").hidden=!(which==="mine"&&!enrolled);}
$("allBatchesTab").addEventListener("click",()=>setBatchTab("all"));$("myBatchesTab").addEventListener("click",()=>setBatchTab("mine"));
document.querySelectorAll("[data-back]").forEach(btn=>btn.addEventListener("click",()=>{if(btn.dataset.back==="chapterPage")stopVideo();showPage(btn.dataset.back);}));
function getAvailableSubjects() {
  const source = Array.isArray(STUDY_CONTENT?.subjects) ? STUDY_CONTENT.subjects : [];
  const subjects = activeBatch === "abhay"
    ? [...source, {id:"it-ai",name:"IT & AI",symbol:"✦",placeholderLectures:true,chapters:[{no:"it-ai",title:"IT & AI Lectures",count:2}]}]
    : source;
  // English and Hindi are available in AARAMBH, but intentionally hidden in Abhay batch only.
  const visibleSubjects = activeBatch === "abhay"
    ? subjects.filter(subject => !["english", "hindi"].includes(String(subject?.id || "").toLowerCase()))
    : subjects;
  return visibleSubjects.filter(subject => subject && typeof subject === "object").map(subject => ({
    ...subject,
    id: String(subject.id || subject.name || "subject"),
    name: String(subject.name || "Subject"),
    symbol: String(subject.symbol || "📘"),
    chapters: Array.isArray(subject.chapters) ? subject.chapters.filter(ch => ch && typeof ch === "object") : []
  }));
}
function renderSubjects(){
  const grid = $("subjectGrid");
  if (!grid) return;
  grid.replaceChildren();
  const subjects = getAvailableSubjects();
  if (!subjects.length) {
    const empty = document.createElement("p"); empty.className = "empty-state";
    empty.textContent = "Subjects are temporarily unavailable. Please try again shortly.";
    grid.appendChild(empty); return;
  }
  subjects.forEach(subject => {
    const card = document.createElement("button"); card.type = "button"; card.className = "subject-card";
    const total = subject.chapters.reduce((sum, ch) => sum + (Number(ch.count) || 0), 0);
    const detail = subject.id === "it-ai" ? "2 lecture slots · Notes" : subject.chapters.length
      ? `${subject.chapters.length} chapters · ${total}${subject.placeholderLectures ? " starter lecture slots" : " lectures"}`
      : "Chapter links can be added";
    card.innerHTML = `<span class="subject-symbol"></span><b></b><small></small><span class="subject-arrow">→</span>`;
    card.querySelector(".subject-symbol").textContent = subject.symbol;
    card.querySelector("b").textContent = subject.name;
    card.querySelector("small").textContent = detail + (subject.book ? ` · ${subject.book}` : "");
    card.addEventListener("click", () => {
      try { openSubject(subject); }
      catch (error) {
        console.error("Subject navigation error:", error);
        const msg = document.createElement("p"); msg.className = "empty-state"; msg.setAttribute("role", "alert");
        msg.textContent = `Unable to open ${subject.name}. Please try again.`;
        grid.prepend(msg);
      }
    });
    grid.appendChild(card);
  });
}
function openSubject(subject){
  if (!subject || typeof subject !== "object") return;
  currentSubject = { ...subject, chapters: Array.isArray(subject.chapters) ? subject.chapters : [] };
  if (activeBatch === "abhay" && currentSubject.id === "it-ai") { openChapter(currentSubject.chapters[0]); return; }
  const name = currentSubject.name || "Subject";
  $("subjectEyebrow").textContent = name.toUpperCase();
  $("chaptersTitle").textContent = `${name} chapters`;
  $("subjectBookMeta").textContent = currentSubject.book
    ? `${currentSubject.book} · Choose a chapter to view its lectures and resources.`
    : "Choose a chapter to view its lectures, DPP and notes.";
  const list = $("chapterList");
  if (!list) throw new Error("Chapter list container is missing from index.html");
  list.replaceChildren();
  if (!currentSubject.chapters.length) {
    const empty = document.createElement("div"); empty.className = "empty-state";
    empty.textContent = `Chapters for ${name} have not been added yet.`; list.appendChild(empty);
  }
  currentSubject.chapters.forEach(ch => {
    const cfg = getChapterConfig(currentSubject, ch);
    const lectures = Array.isArray(cfg.lectures) ? cfg.lectures : [];
    const done = lectures.filter((_, i) => !!progress[lectureKey(ch, i)]).length;
    const complete = !!progress[`chapter::${name}::${ch.no}`];
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "chapter-card";
    const detail = ch.poem ? `Paired poem: ${ch.poem}` : ch.part ? `Ganita Manjari · Part ${ch.part}` : "";
    btn.innerHTML = `<span class="chapter-number"></span><span class="chapter-info"><b></b><small></small><span class="chapter-progress"><i></i></span></span><span class="chapter-arrow">→</span>`;
    btn.querySelector(".chapter-number").textContent = complete ? "✓" : String(ch.displayNo ?? ch.no ?? "–").padStart(2, "0");
    btn.querySelector(".chapter-info b").textContent = String(ch.title || "Untitled chapter");
    btn.querySelector(".chapter-info small").textContent = `${detail ? detail + " · " : ""}${done}/${lectures.length} lectures completed${complete ? " · Chapter completed" : ""}`;
    btn.querySelector(".chapter-progress i").style.width = `${lectures.length ? done / lectures.length * 100 : 0}%`;
    btn.addEventListener("click", () => {
      try { openChapter(ch); }
      catch (error) { console.error("Chapter navigation error:", error); const note = document.createElement("div"); note.className = "empty-state"; note.textContent = "This chapter is temporarily unavailable. Please try another chapter."; list.prepend(note); }
    });
    list.appendChild(btn);
  });
  showPage("chaptersPage");
}
function openChapter(ch){
  if (!currentSubject || !ch || typeof ch !== "object") throw new Error("Subject or chapter data is missing");
  currentChapter=ch;const config=getChapterConfig(currentSubject,ch);
  $("chapterSubject").textContent=currentSubject.name.toUpperCase();$("chapterTitle").textContent=currentSubject.id==="it-ai"?"IT & AI":(ch.displayNo ?? ch.no)+". "+ch.title;
  if(currentSubject.id==="it-ai"){$("dppLink").querySelector("b").textContent="Notes";$("dppLink").querySelector("small").textContent="Batch notes · PDF";}
  else {$("dppLink").querySelector("b").textContent="DPP";$("dppLink").querySelector("small").textContent="Daily Practice Problems · PDF";}
  const lectures=config.lectures||[];$("chapterMeta").textContent=[`${lectures.length} lecture${lectures.length===1?"":"s"}`, currentSubject.book, ch.poem?`Paired poem: ${ch.poem}`:null, ch.part?`Part ${ch.part}`:null].filter(Boolean).join(" · ");
  $("lectureCount").textContent=lectures.length+" lectures";
  const list=$("lectureList");list.innerHTML="";
  lectures.forEach((lecture,i)=>{
    const item=typeof lecture==="string"?{title:"Lecture "+(i+1),videoUrl:lecture,notesUrl:""}:(lecture&&typeof lecture==="object"?lecture:{title:"Lecture "+(i+1),videoUrl:"",notesUrl:""});
    const key=lectureKey(ch,i), done=!!progress[key];
    const row=document.createElement("div");row.className="lecture-item"+(done?" is-complete":"");
    row.innerHTML=`<div class="lecture-main"><button class="lecture-play" aria-label="Play ${item.title}">▶</button><span class="lecture-text"><b>${item.title}</b><small>${item.videoUrl?"Video available":(activeBatch==="abhay"?"Coming Soon":"Video URL not added")} · ${done?"Completed":"Not completed"}</small></span><button class="watch-btn">Watch lecture</button><label class="lecture-check" title="Mark completed"><input type="checkbox" ${done?"checked":""}><span>✓</span></label></div><button class="lecture-notes ${item.notesUrl?"":"missing"}" type="button">▤ &nbsp; ${item.notesUrl?"Lecture notes PDF":(activeBatch==="abhay"?"Notes · Coming Soon":"Notes not added")}</button>`;
    const play=()=>{
      // YouTube lectures open directly on YouTube; stream URLs use the built-in player.
      if (item.videoUrl && /(?:youtube\.com\/watch\?v=|youtu\.be\/)/i.test(item.videoUrl)) {
        const opened = window.open(item.videoUrl, "_blank", "noopener,noreferrer");
        if (!opened) window.location.href = item.videoUrl;
        return;
      }
      openPlayer(item,key);
    };
    row.querySelector(".lecture-play").addEventListener("click",play);row.querySelector(".watch-btn").addEventListener("click",play);
    row.querySelector(".lecture-check input").addEventListener("change",e=>{progress[key]=e.target.checked;saveProgress();openChapter(ch);});
    row.querySelector(".lecture-notes").addEventListener("click",()=>{if(!item.notesUrl && activeBatch==="abhay"){alert("Coming Soon! Notes will be added here.");return;}if(item.notesUrl)openPlayer(item,key,true);else alert("Notes URL not added yet.");});
    list.appendChild(row);
  });
  let chapterDone=$("chapterCompleteRow");
  if(!chapterDone){chapterDone=document.createElement("label");chapterDone.id="chapterCompleteRow";chapterDone.className="chapter-complete-row";$("chapterMeta").after(chapterDone);}
  const ckey=`chapter::${currentSubject.name}::${ch.no}`;
  chapterDone.innerHTML=`<input type="checkbox" id="chapterComplete" ${progress[ckey]?"checked":""}><span>Mark entire chapter as completed</span>`;
  $("chapterComplete").addEventListener("change",e=>{progress[ckey]=e.target.checked;saveProgress();openChapter(ch);});
  setResourceLink("dppLink",config.dppUrl,activeBatch==="abhay"?"Coming Soon! The chapter DPP has not been uploaded yet.":"DPP PDF URL not added for this chapter");
  $("chapterLivePanel").hidden=activeBatch!=="abhay"; if(activeBatch==="abhay")renderLiveSessions("chapterLiveList"); showPage("chapterPage");
}
function setResourceLink(id,url,label){const a=$(id);a.href=url||"#";a.classList.toggle("disabled-resource",!url);a.onclick=e=>{if(!url){e.preventDefault();alert(activeBatch==="abhay"?"Coming Soon! This resource has not been uploaded yet.":label+". Add it in content.js.");}};}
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
    setVideoMessage(activeBatch==="abhay"?"Coming Soon":"Lecture video link not added yet", activeBatch==="abhay"?"This lecture will be available here once its stream URL is added.":"This lecture is listed, but its video URL has not been added.");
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
