
/* =========================
   DARK MODE
========================= */

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const dark = document.body.classList.contains("dark-mode");

  themeButton.textContent = dark
    ? "☀ Light mode"
    : "☾ Dark mode";
});


/* =========================
   PERSONAL QUIZ
========================= */

const questions = [
  {
    question: "What is Hiba studying?",
    options: [
      "Business and Marketing",
      "English Studies",
      "Computer Science"
    ],
    answer: 1
  },

  {
    question: "Which band is part of Hiba's music collection?",
    options: [
      "Sonic Youth",
      "One Direction",
      "Coldplay"
    ],
    answer: 0
  },

  {
    question: "Which film is one of Hiba's favourites?",
    options: [
      "Titanic",
      "Almost Famous",
      "The Notebook"
    ],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const quizBox = document.querySelector(".quiz-box");

function renderQuiz() {
  quizBox.innerHTML = `
    <div class="quiz-header">
      <span id="question-number"></span>
      <span id="score"></span>
    </div>

    <div class="progress-track">
      <div id="progress-bar"></div>
    </div>

    <h3 id="question"></h3>

    <div id="options" class="options"></div>

    <p id="feedback" aria-live="polite"></p>

    <button id="next-btn" class="primary-btn" disabled>
      Next question →
    </button>
  `;

  document.getElementById("next-btn")
    .addEventListener("click", nextQuestion);

  loadQuestion();
}

function loadQuestion() {
  answered = false;

  const question = questions[currentQuestion];

  document.getElementById("question-number").textContent =
    `QUESTION 0${currentQuestion + 1} / 03`;

  document.getElementById("score").textContent =
    `SCORE: ${score}`;

  document.getElementById("question").textContent =
    question.question;

  document.getElementById("progress-bar").style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  document.getElementById("feedback").textContent = "";

  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "quiz-option";
    button.textContent = option;

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    optionsContainer.appendChild(button);
  });

  document.getElementById("next-btn").disabled = true;
  document.getElementById("next-btn").textContent = "Next question →";
}

function checkAnswer(selected) {
  if (answered) return;

  answered = true;

  const correct = questions[currentQuestion].answer;

  const buttons = document.querySelectorAll(".quiz-option");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === correct) {
      button.classList.add("correct");
    } else if (index === selected) {
      button.classList.add("wrong");
    }
  });

  if (selected === correct) {
    score++;
    document.getElementById("feedback").textContent =
      "Yesss! You got it right! ♡";
  } else {
    document.getElementById("feedback").textContent =
      "Oops! Not quite. Keep going! ✿";
  }

  document.getElementById("score").textContent =
    `SCORE: ${score}`;

  document.getElementById("next-btn").disabled = false;

  if (currentQuestion === questions.length - 1) {
    document.getElementById("next-btn").textContent =
      "See my results ✨";
  }
}

function nextQuestion() {
  if (!answered) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  let message;

  if (score === 3) {
    message = "You're basically Hiba's biggest fan. Certified bestie! ♡";
  } else if (score === 2) {
    message = "Not bad! You know Hiba pretty well!";
  } else {
    message = "Time to explore the website again, bestie!";
  }

  quizBox.innerHTML = `
    <div style="text-align:center; padding:20px 5px;">
      <div style="font-size:50px;">✿</div>
      <h3>That's a wrap!</h3>
      <p style="margin:15px 0; color:var(--accent);">
        You scored ${score} out of 3!
      </p>
      <p style="font-size:13px; line-height:1.8; margin-bottom:25px;">
        ${message}
      </p>
      <button class="primary-btn" id="replay-btn">
        Play again ↻
      </button>
    </div>
  `;

  document.getElementById("replay-btn").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    renderQuiz();
  });
}

renderQuiz();
