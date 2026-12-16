
const questions = [
    {
        question: "Which language is used to structure web pages?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        answer: "HTML"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style System",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which is the largest ocean in the world?",
        options: ["Indian", "Atlantic", "Arctic", "Pacific"],
        answer: "Pacific"
    },
    {
        question: "How many days are there in a leap year?",
        options: ["364", "365", "366", "367"],
        answer: "366"
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "int", "string", "define"],
        answer: "var"
    },
    {
        question: "What is the capital of Japan?",
        options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
        answer: "Tokyo"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<p>"],
        answer: "<a>"
    },
    {
        question: "What is 12 × 8?",
        options: ["84", "92", "96", "108"],
        answer: "96"
    },
    {
        question: "Which device is used to input text into a computer?",
        options: ["Monitor", "Printer", "Keyboard", "Speaker"],
        answer: "Keyboard"
    }
];

const questionNumber = document.getElementById("questionNumber");
const timerDisplay = document.getElementById("timer");
const progress = document.getElementById("progress");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const restartBtn = document.getElementById("restartBtn");

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let answered = false;

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    timerDisplay.textContent = timeLeft;

    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            checkAnswer(null);
        }
    }, 1000);
}

function loadQuestion() {
    answered = false;

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    questionElement.textContent = current.question;

    optionsContainer.innerHTML = "";
    feedback.textContent = "";
    nextBtn.disabled = true;

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.classList.add("option");
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(option);
        });

        optionsContainer.appendChild(button);
    });

    startTimer();
}

function checkAnswer(selectedOption) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const correctAnswer = questions[currentQuestion].answer;
    const optionButtons = document.querySelectorAll(".option");

    optionButtons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }

        if (button.textContent === selectedOption &&
            selectedOption !== correctAnswer) {
            button.classList.add("wrong");
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
        feedback.textContent = "Correct answer! Great job! 🌸";
        feedback.style.color = "#398653";
    } else if (selectedOption === null) {
        feedback.textContent = "Time's up! ⏰";
        feedback.style.color = "#b45363";
    } else {
        feedback.textContent = "Not quite! Keep going! 💜";
        feedback.style.color = "#b45363";
    }

    nextBtn.disabled = false;
}

function showResult() {
    clearInterval(timerInterval);

    quizBox.hidden = true;
    resultBox.hidden = false;

    finalScore.textContent = `${score} / ${questions.length}`;

    if (score === questions.length) {
        resultMessage.textContent = "Perfect score! You're amazing! 🌟";
    } else if (score >= 7) {
        resultMessage.textContent = "Great work! Keep blooming! 🌸";
    } else if (score >= 4) {
        resultMessage.textContent = "Good effort! Keep learning! 💜";
    } else {
        resultMessage.textContent = "Keep practicing. You've got this! 🌱";
    }
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    resultBox.hidden = true;
    quizBox.hidden = false;

    loadQuestion();
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

loadQuestion();
