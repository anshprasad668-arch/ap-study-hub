const pages = ["homePage","subjectsPage","chaptersPage","chapterPage","playerPage"];
let currentSubject = null;
let currentChapter = null;
let enrolled = false;
const $ = id => document.getElementById(id);

function showPage(id) {
  pages.forEach(p => $(p).classList.toggle("active", p === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function stopVideo() {
  const v = $("videoPlayer"); v.pause(); v.removeAttribute("src"); v.load();
  $("videoFrame").classList.remove("has-video"); $("videoEmpty").style.display = "block";
}
function goHome(){ showPage("homePage"); stopVideo(); }
$("homeBrand").addEventListener("click", goHome);
$("homeBtn").addEventListener("click", goHome);
$("batchStudyBtn").addEventListener("click", () => { renderSubjects(); showPage("subjectsPage"); });
$("enrollBtn").addEventListener("click", () => {
  enrolled = !enrolled;
  $("enrollBtn").textContent = enrolled ? "Enrolled ✓" : "Enroll  ♧";
  $("myBatchCount").textContent = enrolled ? "1" : "0";
  $("enrollBtn").classList.toggle("enrolled", enrolled);
});
function setBatchTab(which) {
  $("allBatchesTab").classList.toggle("active", which === "all");
  $("myBatchesTab").classList.toggle("active", which === "mine");
  $("batchGrid").hidden = which === "mine" && !enrolled;
  $("myBatchEmpty").hidden = !(which === "mine" && !enrolled);
}
$("allBatchesTab").addEventListener("click", () => setBatchTab("all"));
$("myBatchesTab").addEventListener("click", () => setBatchTab("mine"));
document.querySelectorAll("[data-back]").forEach(btn => btn.addEventListener("click", () => {
  if(btn.dataset.back === "chapterPage") stopVideo();
  showPage(btn.dataset.back);
}));

function renderSubjects(){
  $("subjectGrid").innerHTML = "";
  STUDY_CONTENT.subjects.forEach(subject => {
    const card = document.createElement("button"); card.className = "subject-card";
    card.innerHTML = `<span class="subject-symbol">${subject.symbol}</span><b>${subject.name}</b><small>${subject.chapters.length ? subject.chapters.length + " chapters available" : "Chapter links can be added"}</small><span class="subject-arrow">→</span>`;
    card.addEventListener("click", () => openSubject(subject)); $("subjectGrid").appendChild(card);
  });
}
function openSubject(subject){
  currentSubject = subject; $("subjectEyebrow").textContent = subject.name.toUpperCase();
  $("chaptersTitle").textContent = subject.name + " chapters";
  const list = $("chapterList"); list.innerHTML = "";
  if(!subject.chapters.length) list.innerHTML = `<div class="empty-state">Chapters for ${subject.name} have not been added yet. Add them in content.js.</div>`;
  subject.chapters.forEach(ch => {
    const btn = document.createElement("button"); btn.className = "chapter-card";
    btn.innerHTML = `<span class="chapter-number">${String(ch.no).padStart(2,"0")}</span><span class="chapter-info"><b>${ch.title}</b><small>${ch.count ? ch.count + " lectures" + (ch.revision ? " + revision" : "") : "Lecture links to be added"}</small></span><span class="chapter-arrow">→</span>`;
    btn.addEventListener("click", () => openChapter(ch)); list.appendChild(btn);
  });
  showPage("chaptersPage");
}
function openChapter(ch){
  currentChapter = ch; const config = CHAPTER_LINKS[ch.no] || {};
  $("chapterSubject").textContent = currentSubject.name.toUpperCase();
  $("chapterTitle").textContent = ch.no + ". " + ch.title;
  $("chapterMeta").textContent = (ch.count ? ch.count + " lectures" + (ch.revision ? " + revision" : "") : "Lecture list") + " · AARAMBH 26-27";
  const lectures = config.lectures || []; $("lectureCount").textContent = lectures.length + " lectures";
  const list = $("lectureList"); list.innerHTML = "";
  lectures.forEach((lecture, i) => {
    const item = typeof lecture === "string" ? { title: "Lecture " + (i+1), videoUrl: lecture, notesUrl: "" } : lecture;
    const row = document.createElement("div"); row.className = "lecture-item";
    row.innerHTML = `<div class="lecture-main"><button class="lecture-play" aria-label="Play ${item.title}">▶</button><span class="lecture-text"><b>${item.title}</b><small>${item.videoUrl ? "Video link added" : "Video URL not added"}</small></span><button class="watch-btn">Watch</button></div><a class="lecture-notes ${item.notesUrl ? "" : "missing"}" href="${item.notesUrl || "#"}" target="_blank" rel="noopener">▤ &nbsp; ${item.notesUrl ? "Open lecture notes PDF ↗" : "Notes PDF URL not added"}</a>`;
    const play = () => openPlayer(item.title, item.videoUrl || "");
    row.querySelector(".lecture-play").addEventListener("click", play);
    row.querySelector(".watch-btn").addEventListener("click", play);
    row.querySelector(".lecture-notes").addEventListener("click", e => {
      if(!item.notesUrl){ e.preventDefault(); alert("Add the notes PDF URL for " + item.title + " in content.js."); }
    });
    list.appendChild(row);
  });
  setResourceLink("dppLink", config.dppUrl, "DPP PDF URL not added for this chapter");
  showPage("chapterPage");
}
function setResourceLink(id, url, label){
  const a = $(id); a.href = url || "#"; a.classList.toggle("disabled-resource", !url);
  a.onclick = e => { if(!url){e.preventDefault();alert(label + ". Add it in content.js.");} };
}
function openPlayer(title, url){
  $("playerChapter").textContent = currentChapter.no + ". " + currentChapter.title;
  $("playerTitle").textContent = title;
  const v = $("videoPlayer");
  if(url){ $("videoEmpty").style.display = "none"; $("videoFrame").classList.add("has-video"); v.src = url; v.load(); }
  else { v.pause(); v.removeAttribute("src"); v.load(); $("videoFrame").classList.remove("has-video"); $("videoEmpty").style.display = "block"; }
  showPage("playerPage");
}
$("fullscreenBtn").addEventListener("click", async () => {
  try { if(document.fullscreenElement) await document.exitFullscreen(); else await $("videoFrame").requestFullscreen(); }
  catch(e){ alert("Full-screen is not available in this browser."); }
});
renderSubjects();
