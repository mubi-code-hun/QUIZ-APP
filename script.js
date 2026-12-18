
const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language"
    ],
    correct: 0,
    hint: "It is the standard language used to create web pages."
  },
  {
    question: "Which language is used to style web pages?",
    answers: ["HTML", "CSS", "Python", "Java"],
    correct: 1,
    hint: "It controls colours, layouts and fonts."
  },
  {
    question: "Which language makes websites interactive?",
    answers: ["CSS", "HTML", "JavaScript", "SQL"],
    correct: 2,
    hint: "It is commonly used to add functionality to websites."
  },
  {
    question: "Which HTML tag creates a heading?",
    answers: ["<p>", "<h1>", "<img>", "<br>"],
    correct: 1,
    hint: "It starts with the letter h and a number."
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: ["//", "<!-- -->", "##", "**"],
    correct: 0,
    hint: "It uses two forward slashes."
  }
];

let currentQuestion = 0;
let selectedAnswer = null;
let userResponses = [];
let fiftyUsed = false;
let hintUsed = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const progressElement = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const nextButton = document.getElementById("next-btn");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");

const hintButton = document.getElementById("hint-btn");
const fiftyButton = document.getElementById("fifty-btn");
const hintText = document.getElementById("hint-text");
const restartButton = document.getElementById("restart-btn");

function displayQuestion() {
  selectedAnswer = null;
  hintUsed = false;

  const question = questions[currentQuestion];

  questionElement.textContent = question.question;

  progressElement.textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  progressFill.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  answersElement.innerHTML = "";

  feedbackElement.textContent = "";
  hintText.textContent = "";

  hintButton.disabled = false;
  fiftyButton.disabled = fiftyUsed;

  scoreElement.textContent = `Score: ${userResponses.filter(
    (answer, index) => answer === questions[index].correct
  ).length}`;

  nextButton.disabled = true;
  nextButton.style.display = "inline-block";
  restartButton.hidden = true;

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;
    button.classList.add("answer-btn");

    button.addEventListener("click", () => {
      selectedAnswer = index;

      document.querySelectorAll(".answer-btn").forEach(btn => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
      nextButton.disabled = false;
    });

    answersElement.appendChild(button);
  });

  nextButton.textContent =
    currentQuestion === questions.length - 1
      ? "Finish Quiz"
      : "Next Question";
}

// Hint feature
hintButton.addEventListener("click", () => {
  if (hintUsed) return;

  hintText.textContent = "Hint: " + questions[currentQuestion].hint;

  hintUsed = true;
  hintButton.disabled = true;
});

// 50/50 lifeline feature
fiftyButton.addEventListener("click", () => {
  if (fiftyUsed) return;

  const correctAnswer = questions[currentQuestion].correct;

  const wrongButtons = Array.from(
    document.querySelectorAll(".answer-btn")
  ).filter((button, index) => index !== correctAnswer);

  wrongButtons.slice(0, 2).forEach(button => {
    button.style.display = "none";
  });

  fiftyUsed = true;
  fiftyButton.disabled = true;
});

// Next question and scoring
nextButton.addEventListener("click", () => {
  if (selectedAnswer === null) return;

  userResponses[currentQuestion] = selectedAnswer;

  if (selectedAnswer === questions[currentQuestion].correct) {
    feedbackElement.textContent = "Correct answer!";
    feedbackElement.style.color = "green";
  } else {
    feedbackElement.textContent = "Incorrect answer!";
    feedbackElement.style.color = "red";
  }

  scoreElement.textContent = `Score: ${userResponses.filter(
    (answer, index) => answer === questions[index].correct
  ).length}`;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    displayQuestion();
  } else {
    showResults();
  }
});

// Display final results
function showResults() {
  const score = userResponses.filter(
    (answer, index) => answer === questions[index].correct
  ).length;

  questionElement.textContent = "Quiz Completed!";

  progressElement.textContent = "You have answered all questions.";

  progressFill.style.width = "100%";

  answersElement.innerHTML = "";

  hintButton.style.display = "none";
  fiftyButton.style.display = "none";
  hintText.textContent = "";

  feedbackElement.textContent =
    `Your score: ${score} out of ${questions.length}`;

  scoreElement.textContent =
    `Final Score: ${score}/${questions.length}`;

  nextButton.style.display = "none";
  restartButton.hidden = false;
}

// Restart quiz
restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  selectedAnswer = null;
  userResponses = [];
  fiftyUsed = false;
  hintUsed = false;

  hintButton.style.display = "inline-block";
  fiftyButton.style.display = "inline-block";

  displayQuestion();
});

displayQuestion();
