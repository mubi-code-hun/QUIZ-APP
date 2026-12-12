
// Quiz questions
const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Management Language",
      "Home Tool Markup Language"
    ],
    correct: 0
  },
  {
    question: "Which language is used to style web pages?",
    answers: ["HTML", "CSS", "Python", "Java"],
    correct: 1
  },
  {
    question: "Which language makes websites interactive?",
    answers: ["CSS", "HTML", "JavaScript", "SQL"],
    correct: 2
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: ["<!-- -->", "//", "**", "##"],
    correct: 1
  },
  {
    question: "Which HTML tag creates a link?",
    answers: ["<img>", "<p>", "<a>", "<h1>"],
    correct: 2
  }
];

// Get HTML elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

const questionNumber = document.getElementById("question-number");
const progressText = document.getElementById("progress-text");
const progress = document.getElementById("progress");

const scoreElement = document.getElementById("score");
const feedbackElement = document.getElementById("feedback");

// Quiz variables
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// Start quiz
startBtn.addEventListener("click", startQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  showQuestion();
}

// Display question
function showQuestion() {
  answered = false;
  nextBtn.disabled = true;
  nextBtn.textContent = "Next Question";

  answerButtons.innerHTML = "";

  const currentQuestion = questions[currentQuestionIndex];

  questionElement.textContent = currentQuestion.question;

  questionNumber.textContent =
    `Question ${currentQuestionIndex + 1}`;

  progressText.textContent =
    `${currentQuestionIndex + 1} / ${questions.length}`;

  progress.style.width =
    `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;
    button.classList.add("answer-btn");

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    answerButtons.appendChild(button);
  });
}

// Select an answer
function selectAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const currentQuestion = questions[currentQuestionIndex];
  const buttons = answerButtons.children;

  if (selectedIndex === currentQuestion.correct) {
    score++;
  }

  Array.from(buttons).forEach((button, index) => {
    button.disabled = true;

    if (index === currentQuestion.correct) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("wrong");
    }
  });

  nextBtn.disabled = false;
}

// Next question
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
});

// Display results
function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  scoreElement.textContent =
    `Your score: ${score} / ${questions.length}`;

  const percentage = (score / questions.length) * 100;

  if (percentage === 100) {
    feedbackElement.textContent = "Excellent! Perfect score!";
  } else if (percentage >= 60) {
    feedbackElement.textContent = "Good job! Keep learning!";
  } else {
    feedbackElement.textContent = "Keep practicing. You can do it!";
  }
}

// Restart quiz
restartBtn.addEventListener("click", startQuiz);
