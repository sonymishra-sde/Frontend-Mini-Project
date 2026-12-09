const questions = [
  { question: "Which HTML element is used to link an external CSS file?", options: ["<style>", "<css>", "<link>", "<script>"], answer: 2, explanation: "The <link> element connects an external stylesheet." },
  { question: "Which keyword declares a block-scoped variable in JavaScript?", options: ["var", "let", "define", "dim"], answer: 1, explanation: "let declares a block-scoped variable." },
  { question: "Which CSS property changes text colour?", options: ["font-style", "background", "text-color", "color"], answer: 3, explanation: "The color property sets the text colour." },
  { question: "What does DOM stand for?", options: ["Document Object Model", "Data Output Method", "Digital Ordinance Model", "Document Oriented Mode"], answer: 0, explanation: "DOM means Document Object Model." },
  { question: "Which method selects an element by its ID?", options: ["queryAll()", "getElementById()", "getClass()", "selectId()"], answer: 1, explanation: "document.getElementById() selects an element by ID." }
];

const questionEl = document.querySelector("#question");
const numberEl = document.querySelector("#question-number");
const answersEl = document.querySelector("#answers");
const feedbackEl = document.querySelector("#feedback");
const scoreEl = document.querySelector("#score");
const nextBtn = document.querySelector("#next-btn");
const progressFill = document.querySelector("#progress-fill");

let current = 0;
let score = 0;
let answered = false;

function showQuestion() {
  answered = false;
  const item = questions[current];
  numberEl.textContent = `Question ${current + 1} of ${questions.length}`;
  questionEl.textContent = item.question;
  answersEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.disabled = true;
  nextBtn.textContent = current === questions.length - 1 ? "See results" : "Next question";
  progressFill.style.width = `${(current / questions.length) * 100}%`;

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = option;
    button.addEventListener("click", () => chooseAnswer(index, button));
    answersEl.append(button);
  });
}

function chooseAnswer(selected, selectedButton) {
  if (answered) return;
  answered = true;
  const item = questions[current];
  const buttons = [...answersEl.children];
  buttons.forEach(button => button.disabled = true);
  buttons[item.answer].classList.add("correct");

  if (selected === item.answer) {
    score++;
    feedbackEl.textContent = `Correct! ${item.explanation}`;
  } else {
    selectedButton.classList.add("wrong");
    feedbackEl.textContent = `Not quite. ${item.explanation}`;
  }
  scoreEl.textContent = `Score: ${score}`;
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  if (current < questions.length - 1) {
    current++;
    showQuestion();
  } else {
    progressFill.style.width = "100%";
    questionEl.textContent = `You scored ${score} out of ${questions.length}!`;
    numberEl.textContent = "Quiz completed";
    answersEl.innerHTML = "";
    feedbackEl.textContent = score === questions.length ? "Perfect score. Excellent work!" : "Keep practising — you can try again.";
    nextBtn.textContent = "Restart quiz";
    nextBtn.disabled = false;
    nextBtn.onclick = () => {
      current = 0;
      score = 0;
      scoreEl.textContent = "Score: 0";
      nextBtn.onclick = null;
      showQuestion();
    };
  }
});

showQuestion();
