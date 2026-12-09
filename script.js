const lessons = {
  matriks: {
    title: "Matriks",
    body: `<p><strong>Pengertian:</strong> Matriks adalah susunan bilangan yang disusun dalam baris dan kolom serta ditulis di antara tanda kurung.</p>
      <p><strong>Ordo matriks:</strong> Ordo menyatakan banyak baris × banyak kolom. Matriks dengan 2 baris dan 3 kolom memiliki ordo 2 × 3.</p>
      <p><strong>Contoh:</strong></p>
      <div class="example-box">A = [ [1, 2], [3, 4] ]<br>Ordo matriks A adalah 2 × 2. Elemen baris pertama kolom kedua adalah 2.</div>
      <p class="mt-3"><strong>Penjumlahan:</strong> Dua matriks dapat dijumlahkan jika ordonya sama. Jumlahkan elemen yang posisinya bersesuaian.</p>`
  },
  fungsi: {
    title: "Komposisi Fungsi",
    body: `<p><strong>Pengertian:</strong> Komposisi fungsi adalah penggabungan dua fungsi atau lebih sehingga menghasilkan fungsi baru.</p>
      <p><strong>Notasi:</strong> (f ∘ g)(x) = f(g(x)), artinya masukkan hasil fungsi g ke dalam fungsi f.</p>
      <div class="example-box"><strong>Contoh:</strong> Jika f(x) = 2x + 1 dan g(x) = x + 3, maka:<br>(f ∘ g)(x) = f(x + 3)<br>= 2(x + 3) + 1<br>= <strong>2x + 7</strong>.</div>
      <p class="mt-3">Ingat, urutan komposisi perlu diperhatikan karena (f ∘ g) belum tentu sama dengan (g ∘ f).</p>`
  },
  statistika: {
    title: "Statistika: Mean, Median, dan Modus",
    body: `<p><strong>Mean (rata-rata):</strong> Jumlah seluruh data dibagi banyaknya data.</p>
      <p><strong>Median:</strong> Nilai tengah setelah data diurutkan. Jika banyak data genap, median adalah rata-rata dari dua nilai tengah.</p>
      <p><strong>Modus:</strong> Nilai yang paling sering muncul.</p>
      <div class="example-box"><strong>Contoh data:</strong> 2, 3, 3, 4, 8<br>Mean = (2 + 3 + 3 + 4 + 8) ÷ 5 = 4<br>Median = 3<br>Modus = 3</div>`
  }
};
const lessonPanel = document.getElementById("lessonPanel");
document.querySelectorAll("[data-topic]").forEach(button => {
  button.addEventListener("click", () => {
    const lesson = lessons[button.dataset.topic];
    document.getElementById("lessonTitle").textContent = lesson.title;
    document.getElementById("lessonBody").innerHTML = lesson.body;
    lessonPanel.hidden = false;
    lessonPanel.scrollIntoView({behavior:"smooth", block:"nearest"});
  });
});
document.getElementById("closeLesson").addEventListener("click", () => lessonPanel.hidden = true);

const questions = [
  {q:"Matriks yang memiliki 2 baris dan 3 kolom mempunyai ordo ...", options:["2 × 2","2 × 3","3 × 2","3 × 3"], answer:1, explain:"Ordo ditulis sebagai banyak baris × banyak kolom, yaitu 2 × 3."},
  {q:"Jika f(x) = 2x + 1 dan g(x) = x + 3, nilai (f ∘ g)(1) adalah ...", options:["7","8","9","10"], answer:2, explain:"g(1) = 4, lalu f(4) = 2(4) + 1 = 9."},
  {q:"Modus dari data 2, 3, 3, 4, 8 adalah ...", options:["2","3","4","8"], answer:1, explain:"Modus adalah nilai yang paling sering muncul. Angka 3 muncul dua kali."}
];
let current = 0, score = 0, chosen = false;
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const nextButton = document.getElementById("nextQuestion");
const feedback = document.getElementById("feedback");
function renderQuestion(){
  chosen = false;
  const item = questions[current];
  document.getElementById("progressText").textContent = `Soal ${current+1} dari ${questions.length}`;
  document.getElementById("progressBar").style.width = `${((current+1)/questions.length)*100}%`;
  questionText.textContent = item.q;
  answerOptions.innerHTML = "";
  feedback.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = current === questions.length-1 ? "Lihat Hasil →" : "Selanjutnya →";
  item.options.forEach((option,index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.textContent = `${String.fromCharCode(65+index)}. ${option}`;
    button.addEventListener("click", () => selectAnswer(index));
    answerOptions.appendChild(button);
  });
}
function selectAnswer(index){
  if(chosen) return;
  chosen = true;
  const item = questions[current];
  const buttons = [...answerOptions.children];
  buttons.forEach((button,i) => {
    button.disabled = true;
    if(i === item.answer) button.classList.add("correct");
    if(i === index && index !== item.answer) button.classList.add("wrong");
  });
  if(index === item.answer){score++;feedback.textContent = "Benar! " + item.explain;}
  else {feedback.textContent = "Belum tepat. " + item.explain;}
  nextButton.disabled = false;
}
nextButton.addEventListener("click", () => {
  if(current < questions.length-1){current++;renderQuestion();}
  else{
    document.getElementById("quizArea").hidden = true;
    document.getElementById("quizResult").hidden = false;
    document.getElementById("scoreText").textContent = `Kamu menjawab benar ${score} dari ${questions.length} soal. ${score === 3 ? "Hebat, semua jawaban benar!" : "Terus berlatih dan coba lagi, ya!"}`;
  }
});
document.getElementById("restartQuiz").addEventListener("click", () => {
  current=0;score=0;
  document.getElementById("quizArea").hidden=false;
  document.getElementById("quizResult").hidden=true;
  renderQuestion();
});
renderQuestion();

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => backToTop.classList.toggle("show", window.scrollY > 500));
backToTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
document.querySelectorAll(".navbar .nav-link").forEach(link => link.addEventListener("click", () => {
  const menu = document.getElementById("navMenu");
  if(menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));
