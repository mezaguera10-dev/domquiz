const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlink Text Management Language",
      "Home Tool Markup Language"
    ],
    correct: 0
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets"
    ],
    correct: 1
  },
  {
    question: "Which language is used to make web pages interactive?",
    answers: [
      "HTML",
      "CSS",
      "JavaScript",
      "SQL"
    ],
    correct: 2
  },
  {
    question: "Which keyword can declare a variable in JavaScript?",
    answers: [
      "var",
      "let",
      "const",
      "All of the above"
    ],
    correct: 3
  },
  {
    question: "Which method selects an HTML element by its ID?",
    answers: [
      "querySelectorAll()",
      "getElementById()",
      "getElementsByClassName()",
      "createElement()"
    ],
    correct: 1
  }
];

// Récupérer les éléments HTML
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const scoreElement = document.getElementById("score");
const nextButton = document.getElementById("next");
const questionNumber = document.querySelector(".question-number");

// Variables
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

// Fonction pour afficher une question
function showQuestion() {

  const q = questions[currentQuestion];

  questionElement.textContent = q.question;

  questionNumber.textContent =
    `Question ${currentQuestion + 1}/${questions.length}`;

  answersElement.innerHTML = "";

  selectedAnswer = null;

  // Créer les boutons des réponses
  q.answers.forEach((answer, index) => {

    const button = document.createElement("button");

    button.classList.add("answer");

    button.textContent = answer;

    // Sélectionner une seule réponse
    button.addEventListener("click", () => {

      selectedAnswer = index;

      // Retirer la sélection précédente
      const allButtons = answersElement.querySelectorAll(".answer");

      allButtons.forEach(btn => {
        btn.classList.remove("selected");
      });

      // Ajouter la sélection actuelle
      button.classList.add("selected");

      // Afficher la réponse choisie
      scoreElement.textContent = "Selected: " + answer;

    });

    answersElement.appendChild(button);

  });

}

// Bouton Suivant
nextButton.addEventListener("click", () => {

  // Vérifier si une réponse est sélectionnée
  if (selectedAnswer === null) {

    alert("Please select an answer!");

    return;
  }

  // Vérifier si la réponse est correcte
  if (selectedAnswer === questions[currentQuestion].correct) {

    score++;

  }

  // Passer à la question suivante
  currentQuestion++;

  // Mettre à jour le score
  if (currentQuestion < questions.length) {

    showQuestion();

    scoreElement.textContent = "Score: " + score;

  } else {

    // Afficher le résultat final
    questionElement.textContent = "Quiz Completed!";

    questionNumber.textContent = "Finished";

    answersElement.innerHTML = "";

    scoreElement.textContent =
      "Final Score: " + score + "/" + questions.length;

    nextButton.style.display = "none";

  }

});

// Démarrer le quiz
showQuestion();