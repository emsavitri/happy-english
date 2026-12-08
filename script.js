const $ = (selector) => document.querySelector(selector);
const lessonArea = $("#learningArea");
const lessonContent = $("#lessonContent");
let completed = JSON.parse(localStorage.getItem("happyCompleted") || "[]");
let stars = Number(localStorage.getItem("happyStars") || 0);
let textSize = 17;
let currentItems = [];
let currentIndex = 0;
let quizQuestion = 0;
let quizScore = 0;

const lessons = {
  alphabet: [
    ["A","Apple","Apel","🍎"],["B","Ball","Bola","⚽"],["C","Cat","Kucing","🐱"],
    ["D","Dog","Anjing","🐶"],["E","Elephant","Gajah","🐘"],["F","Fish","Ikan","🐟"],
    ["G","Giraffe","Jerapah","🦒"],["H","House","Rumah","🏠"],["I","Ice cream","Es krim","🍦"],
    ["J","Juice","Jus","🧃"],["K","Kite","Layang-layang","🪁"],["L","Lion","Singa","🦁"],
    ["M","Moon","Bulan","🌙"],["N","Nest","Sarang","🪺"],["O","Orange","Jeruk","🍊"],
    ["P","Pencil","Pensil","✏️"],["Q","Queen","Ratu","👑"],["R","Rabbit","Kelinci","🐰"],
    ["S","Sun","Matahari","☀️"],["T","Tree","Pohon","🌳"],["U","Umbrella","Payung","☂️"],
    ["V","Van","Mobil van","🚐"],["W","Water","Air","💧"],["X","Xylophone","Xilofon","🎼"],
    ["Y","Yo-yo","Yoyo","🪀"],["Z","Zebra","Zebra","🦓"]
  ],
  vocabulary: [
    ["Cat","Kucing","🐱"],["Dog","Anjing","🐶"],["Book","Buku","📘"],["Pencil","Pensil","✏️"],
    ["Apple","Apel","🍎"],["Banana","Pisang","🍌"],["Sun","Matahari","☀️"],["Flower","Bunga","🌼"]
  ],
  numbers: [["One","Satu","1️⃣"],["Two","Dua","2️⃣"],["Three","Tiga","3️⃣"],["Four","Empat","4️⃣"],["Five","Lima","5️⃣"],["Six","Enam","6️⃣"],["Seven","Tujuh","7️⃣"],["Eight","Delapan","8️⃣"],["Nine","Sembilan","9️⃣"],["Ten","Sepuluh","🔟"]],
  greetings: [["Hello!","Halo!","👋"],["Good morning!","Selamat pagi!","🌞"],["Good afternoon!","Selamat siang!","🌤️"],["Good evening!","Selamat sore/malam!","🌆"],["Thank you!","Terima kasih!","💛"],["Goodbye!","Sampai jumpa!","👋"]]
};

function saveProgress() {
  localStorage.setItem("happyCompleted", JSON.stringify(completed));
  localStorage.setItem("happyStars", String(stars));
  updateProgress();
}
function updateProgress() {
  $("#starCount").textContent = stars;
  $("#progressText").textContent = `Kamu sudah menyelesaikan ${completed.length} dari 6 aktivitas.`;
  $("#progressFill").style.width = `${Math.min(completed.length / 6 * 100, 100)}%`;
  $("#progressBar").setAttribute("aria-valuenow", completed.length);
}
function finishLesson(key) {
  if (!completed.includes(key)) { completed.push(key); stars += 3; saveProgress(); }
}
function speak(text) {
  if (!("speechSynthesis" in window)) { alert("Maaf, fitur suara belum tersedia di browser ini."); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US"; utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}
function showFlashcard(key, title) {
  currentItems = lessons[key]; currentIndex = 0;
  $("#lessonTitle").textContent = title;
  renderFlashcard(key);
}
function renderFlashcard(key) {
  const item = currentItems[currentIndex];
  const isAlphabet = key === "alphabet";
  const english = isAlphabet ? `${item[0]} is for ${item[1]}` : item[0];
  const translation = isAlphabet ? `${item[1]} berarti ${item[2]}` : item[1];
  lessonContent.innerHTML = `
    <div class="flashcard">
      <div class="big-emoji" role="img" aria-label="${item[1]}">${item[isAlphabet ? 3 : 2]}</div>
      <p class="word">${isAlphabet ? item[0] + " — " + item[1] : item[0]}</p>
      <p class="translation">${translation}</p>
      <p>Materi ${currentIndex + 1} dari ${currentItems.length}</p>
      <div class="action-row">
        <button class="action-btn" id="hearWord" type="button">🔊 Dengarkan</button>
        <button class="action-btn alt" id="nextWord" type="button">${currentIndex === currentItems.length - 1 ? "Selesai ✓" : "Berikutnya →"}</button>
      </div>
    </div>`;
  $("#hearWord").addEventListener("click", () => speak(english));
  $("#nextWord").addEventListener("click", () => {
    if (currentIndex < currentItems.length - 1) { currentIndex++; renderFlashcard(key); }
    else { finishLesson(key); lessonContent.innerHTML = `<div class="flashcard"><div class="big-emoji">🎉</div><h3>Hebat! Kamu sudah selesai!</h3><p>Kamu mendapatkan 3 bintang (pertama kali menyelesaikan materi ini).</p><button class="action-btn" id="again" type="button">Belajar lagi</button></div>`; $("#again").addEventListener("click",()=>showFlashcard(key,title)); }
  });
}
function openLesson(key) {
  lessonArea.hidden = false;
  lessonArea.scrollIntoView({behavior:"smooth",block:"start"});
  if (lessons[key]) {
    const names = {alphabet:"Alphabet",vocabulary:"Vocabulary",numbers:"Numbers",greetings:"Greetings"};
    showFlashcard(key,names[key]);
  } else if (key === "game") startGame();
  else if (key === "quiz") startQuiz();
}
function startGame() {
  $("#lessonTitle").textContent = "Matching Game";
  const pairs = [["🐱","Cat"],["🍎","Apple"],["🐶","Dog"],["📘","Book"]];
  let index = 0, score = 0;
  function render() {
    if (index >= pairs.length) {
      finishLesson("game");
      lessonContent.innerHTML = `<div class="flashcard"><div class="big-emoji">🏅</div><h3>Permainan selesai!</h3><p>Jawaban benar: ${score} dari ${pairs.length}.</p><button class="action-btn" id="playAgain">Main lagi</button></div>`;
      $("#playAgain").addEventListener("click",startGame); return;
    }
    const [emoji,answer] = pairs[index];
    const options = [answer, ...pairs.filter(p=>p[1]!==answer).map(p=>p[1]).slice(0,3)].sort(()=>Math.random()-.5);
    lessonContent.innerHTML = `<div class="flashcard"><div class="big-emoji">${emoji}</div><h3>Kata Bahasa Inggris yang cocok?</h3><p>Pasangan ${index+1} dari ${pairs.length}</p><div class="choice-grid">${options.map(o=>`<button class="choice-btn" data-answer="${o}">${o}</button>`).join("")}</div><p class="feedback" id="gameFeedback" aria-live="polite"></p></div>`;
    lessonContent.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>{
      if (btn.dataset.answer===answer) { score++; $("#gameFeedback").textContent="Benar! Great job! ⭐"; }
      else $("#gameFeedback").textContent=`Belum tepat. Jawabannya ${answer}. Tidak apa-apa, ayo lanjut!`;
      lessonContent.querySelectorAll("[data-answer]").forEach(b=>b.disabled=true);
      const next=document.createElement("button"); next.className="action-btn"; next.textContent="Lanjut →"; next.style.marginTop="12px"; next.addEventListener("click",()=>{index++;render();}); lessonContent.querySelector(".flashcard").append(next);
    }));
  }
  render();
}
function startQuiz() {
  $("#lessonTitle").textContent = "Kuis Ceria";
  const questions = [
    {q:"Apa arti kata Apple?",e:"🍎",opts:["Apel","Bola","Buku"],a:"Apel"},
    {q:"Mana yang berarti kucing?",e:"🐱",opts:["Dog","Cat","Fish"],a:"Cat"},
    {q:"Apa bahasa Inggris dari angka dua?",e:"2️⃣",opts:["One","Three","Two"],a:"Two"},
    {q:"Apa arti Hello?",e:"👋",opts:["Halo","Terima kasih","Sampai jumpa"],a:"Halo"}
  ];
  quizQuestion=0; quizScore=0;
  function render() {
    if (quizQuestion>=questions.length) {
      finishLesson("quiz");
      lessonContent.innerHTML=`<div class="flashcard"><div class="big-emoji">🏆</div><h3>Kuis selesai!</h3><p>Skormu ${quizScore} dari ${questions.length}. Terus berlatih, ya!</p><button class="action-btn" id="retryQuiz">Ulangi kuis</button></div>`;
      $("#retryQuiz").addEventListener("click",startQuiz); return;
    }
    const q=questions[quizQuestion];
    lessonContent.innerHTML=`<div class="flashcard"><p>Pertanyaan ${quizQuestion+1} dari ${questions.length}</p><div class="big-emoji">${q.e}</div><h3>${q.q}</h3><div class="choice-grid">${q.opts.map(o=>`<button class="choice-btn" data-choice="${o}">${o}</button>`).join("")}</div><p class="feedback" id="quizFeedback" aria-live="polite"></p></div>`;
    lessonContent.querySelectorAll("[data-choice]").forEach(btn=>btn.addEventListener("click",()=>{
      const correct=btn.dataset.choice===q.a;
      if(correct) quizScore++;
      $("#quizFeedback").textContent=correct?"Benar! Kamu hebat! ⭐":`Belum tepat. Jawaban yang benar: ${q.a}.`;
      lessonContent.querySelectorAll("[data-choice]").forEach(b=>b.disabled=true);
      const next=document.createElement("button"); next.className="action-btn"; next.textContent="Pertanyaan berikutnya →"; next.style.marginTop="12px"; next.addEventListener("click",()=>{quizQuestion++;render();}); lessonContent.querySelector(".flashcard").append(next);
    }));
  }
  render();
}

document.querySelectorAll("[data-lesson]").forEach(btn=>btn.addEventListener("click",()=>openLesson(btn.dataset.lesson)));
$("#closeLesson").addEventListener("click",()=>{lessonArea.hidden=true; $("#materi").scrollIntoView({behavior:"smooth"});});
$("#largerText").addEventListener("click",()=>{textSize=Math.min(25,textSize+2);document.documentElement.style.setProperty("--base-size",textSize+"px");});
$("#smallerText").addEventListener("click",()=>{textSize=Math.max(14,textSize-2);document.documentElement.style.setProperty("--base-size",textSize+"px");});
$("#contrastToggle").addEventListener("click",()=>{const active=document.body.classList.toggle("high-contrast");$("#contrastToggle").setAttribute("aria-pressed",String(active));});
$("#readPage").addEventListener("click",()=>speak("Selamat datang di Happy English. Yuk belajar Bahasa Inggris. Pilih kegiatan yang ingin kamu pelajari."));
$("#year").textContent=new Date().getFullYear();
updateProgress();
