
const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks and Text Markup Language",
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
    question: "Which HTML tag creates a heading?",
    answers: ["<p>", "<h1>", "<img>", "<br>"],
    correct: 1
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: ["//", "<!-- -->", "##", "**"],
    correct: 0
  }
];

let currentQuestion = 0;
let selectedAnswer = null;
let userResponses = [];

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const progressElement = document.getElementById("progress");
const nextButton = document.getElementById("next-btn");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");

function displayQuestion() {
  selectedAnswer = null;

  const question = questions[currentQuestion];

  questionElement.textContent = question.question;
  progressElement.textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  answersElement.innerHTML = "";
  feedbackElement.textContent = "";
  scoreElement.textContent = `Score: ${userResponses.filter((answer, index) =>
    answer === questions[index].correct
  ).length}`;

  nextButton.disabled = true;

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

  scoreElement.textContent = `Score: ${userResponses.filter((answer, index) =>
    answer === questions[index].correct
  ).length}`;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    displayQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  const score = userResponses.filter((answer, index) =>
    answer === questions[index].correct
  ).length;

  questionElement.textContent = "Quiz Completed!";
  progressElement.textContent = "You have answered all questions.";

  answersElement.innerHTML = "";

  feedbackElement.textContent =
    `Your score: ${score} out of ${questions.length}`;

  scoreElement.textContent =
    `Final Score: ${score}/${questions.length}`;

  nextButton.style.display = "none";
}

displayQuestion();
