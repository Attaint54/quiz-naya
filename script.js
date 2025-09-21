var quiz = [
  {
    question: "Who is the founder of Pakistan?",
    options: ["Quaid", "Altaf", "Atta", "Nawaz Sharif"],
    correctAnswer: "Quaid",
  },
  {
    question: "Capital of Pakistan?",
    options: ["Karachi", "Islamabad", "Lahore", "Quetta"],
    correctAnswer: "Islamabad",
  },
  {
    question: "Agar app sai niche ghari gir jai to sab sai pehle kon uthai ga?",
    options: ["Imran Khan", "Ali Amin Gandapur", "Shehbaz Sharif", "Altaf"],
    correctAnswer: "Imran Khan",
  },
];

var currentQuestion = 0;
var score = 0;
var correctCount = 0;
var wrongCount = 0;
var wrongQuestions = [];
var scoreElement = document.getElementById("score");

function renderQuestions() {
  if (currentQuestion >= quiz.length) {
    showResult();
    return;
  }

  var questionElement = document.getElementById("question");
  questionElement.innerHTML = quiz[currentQuestion].question;

  var quizOptions = document.getElementById("quizOption");
  quizOptions.innerHTML = "";

  for (var i = 0; i < quiz[currentQuestion].options.length; i++) {
    quizOptions.innerHTML += `<li onclick="checkCorrect(event, this)">${quiz[currentQuestion].options[i]}</li>`;
  }

  // disable Next button until option selected
  document.getElementById("nextBtn").disabled = true;
}

function goToNext() {
  currentQuestion++;
  renderQuestions();
}

function checkCorrect(event, element) {
  var options = document.querySelectorAll("#quizOption li");
  // Prevent multiple answers
  options.forEach(opt => opt.onclick = null);

  if (quiz[currentQuestion].correctAnswer == event.target.innerHTML) {
    event.target.style.backgroundColor = "green";
    event.target.style.color = "white";
    score += 10;
    correctCount++;
  } else {
    event.target.style.backgroundColor = "red";
    event.target.style.color = "white";
    wrongCount++;
    wrongQuestions.push(quiz[currentQuestion].question);
  }

  scoreElement.innerHTML = "Score: " + score;
  document.getElementById("nextBtn").disabled = false; // enable Next button
}

function showResult() {
  var questionElement = document.getElementById("question");
  var quizOptions = document.getElementById("quizOption");
  var nextBtn = document.getElementById("nextBtn");
  var restartBtn = document.getElementById("restartBtn");

  questionElement.innerHTML = "🎉 Quiz Finished!";
  quizOptions.innerHTML = "";
  nextBtn.style.display = "none";
  restartBtn.style.display = "inline-block";

  var resultMsg =
    "<br>Total Correct: " + correctCount +
    "<br>Total Wrong: " + wrongCount +
    "<br>Final Score: " + score + "<br>";

  if (correctCount > wrongCount) {
    resultMsg += "<br><span style='color:green; font-size:20px'>Bohat Ala ✅</span>";
  } else {
    resultMsg += "<br><span style='color:red; font-size:20px'>Agli dafa zarror pass ho gai ❌</span>";
  }

  // show wrong questions if any
  if (wrongQuestions.length > 0) {
    resultMsg += "<br><br><b>Wrong Questions:</b><ul>";
    for (var i = 0; i < wrongQuestions.length; i++) {
      resultMsg += "<li>" + wrongQuestions[i] + "</li>";
    }
    resultMsg += "</ul>";
  }

  scoreElement.innerHTML = resultMsg;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  correctCount = 0;
  wrongCount = 0;
  wrongQuestions = [];
  scoreElement.innerHTML = "Score: 0";
  document.getElementById("nextBtn").style.display = "inline-block";
  document.getElementById("restartBtn").style.display = "none";
  renderQuestions();
}

renderQuestions();