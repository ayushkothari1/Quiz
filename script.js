const quizData = [
  {
    question: "What is the capital of India?",
    options: ["Delhi", "Mumbai", "Hyderabad", "Lucknow"],
    answer: "Delhi",
  },
  {
    question: "What is the capital of France?",
    options: ["Paris", "Rome", "Berlin", "Madrid"],
    answer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars",
  },
  {
    question: "Who wrote the Ramayana?",
    options: ["Valmiki", "Kalidasa", "Tulsidas", "Vyasa"],
    answer: "Valmiki",
  },
  {
    question: "Which is the largest ocean in the world?",
    options: [
      "Atlantic Ocean",
      "Indian Ocean",
      "Pacific Ocean",
      "Arctic Ocean",
    ],
    answer: "Pacific Ocean",
  },
  {
    question: "What is 5 + 7?",
    options: ["10", "11", "12", "13"],
    answer: "12",
  },
  {
    question: "Which animal is called the King of the Jungle?",
    options: ["Tiger", "Elephant", "Lion", "Leopard"],
    answer: "Lion",
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "Carbon Dioxide",
  },
  {
    question: "Which is the national bird of India?",
    options: ["Peacock", "Parrot", "Sparrow", "Crow"],
    answer: "Peacock",
  },
  {
    question: "How many days are there in a week?",
    options: ["5", "6", "7", "8"],
    answer: "7",
  },
];

let score = 0;
const questionEl = document.querySelector(".question");
const nextEl = document.querySelector(".primary");
const optionEL = document.querySelector(".options");
const currentQNo = document.querySelector("#qIndex");
let currenNo = 0;
function quizload() {
  questionEl.textContent = quizData[currenNo].question;
  currentQNo.textContent = currenNo + 1;
  optionEL.innerHTML = "";
  quizData[currenNo].options.forEach((option) => {
    const button = document.createElement("button");
    button.classList.add("option");
    button.textContent = option;
    button.addEventListener("click", () => {
      checkAnswer(option, button);
    });
    optionEL.appendChild(button);
  });
}
function checkAnswer(selectOpion, button) {
  const correctAnswer = quizData[currenNo].answer;
  const allButtons = document.querySelectorAll(".option");
  if (selectOpion === correctAnswer) {
    score++;
  }
  console.log(score);

  allButtons.forEach((btn) => {
    btn.disabled = true;

    if (btn.textContent === correctAnswer) {
      btn.style.backgroundColor = "green";
      btn.style.color = "white";
    }
    if (btn.textContent === selectOpion && selectOpion !== correctAnswer) {
      btn.style.backgroundColor = "red";
      btn.style.color = "white";
    } else {
    }
  });
}
nextEl.addEventListener("click", () => {
  currenNo++;
  if (currenNo < quizData.length) {
    quizload();
  } else {
    optionEL.innerHTML = "";
    currentQNo.textContent = "";
  }
});

quizload();

nextEl.addEventListener("click", () => {
  if (currenNo < quizData.length) {
    quizload();
  } else {
    questionEl.textContent = "Quiz Finished and your score is " + score;

    optionEL.innerHTML = "";
    currentQNo.textContent = "";

    // hide next button
    nextEl.style.display = "none";
  }
});
