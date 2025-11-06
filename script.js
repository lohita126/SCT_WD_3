const quizData = [
  {
    question: "What does HTML stand for?",
    a: "HyperText Markup Language",
    b: "Home Tool Markup Language",
    c: "Hyper Transfer Markup Language",
    d: "Hyperlinks and Text Markup Language",
    correct: "a",
  },
  {
    question: "Which language is used to style web pages?",
    a: "HTML",
    b: "CSS",
    c: "Python",
    d: "C++",
    correct: "b",
  },
  {
    question: "Which is not a JavaScript framework?",
    a: "React",
    b: "Angular",
    c: "Vue",
    d: "Django",
    correct: "d",
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    a: "//",
    b: "/* */",
    c: "#",
    d: "<!-- -->",
    correct: "a",
  },
  {
    question: "What year was JavaScript launched?",
    a: "1995",
    b: "1996",
    c: "1994",
    d: "2000",
    correct: "a",
  },
];

const quiz = document.getElementById("quiz");
const answerEls = document.querySelectorAll(".answer");
const questionEl = document.getElementById("question");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

let currentQuiz = 0;
let score = 0;

// Load the first question
loadQuiz();

function loadQuiz() {
  deselectAnswers();
  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = currentQuizData.question;
  a_text.innerText = currentQuizData.a;
  b_text.innerText = currentQuizData.b;
  c_text.innerText = currentQuizData.c;
  d_text.innerText = currentQuizData.d;
}

// Deselect all answers
function deselectAnswers() {
  answerEls.forEach((answerEl) => (answerEl.checked = false));
}

// Get selected answer
function getSelected() {
  let answer;
  answerEls.forEach((answerEl) => {
    if (answerEl.checked) {
      answer = answerEl.id;
    }
  });
  return answer;
}

// When user clicks Next button
submitBtn.addEventListener("click", () => {
  const answer = getSelected();

  if (answer) {
    if (answer === quizData[currentQuiz].correct) {
      score++;
    }
    currentQuiz++;

    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      quiz.innerHTML = `
        <h2>🎉 You scored ${score}/${quizData.length} correct answers!</h2>
        <p>Great job! Want to play again?</p>
        <button onclick="location.reload()">Restart 🔁</button>
      `;
    }
  } else {
    alert("Please select an answer before continuing!");
  }
});
