const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language",
            "Hyper Tool Multi Language"
        ],
        answer: "Hyper Text Markup Language"
    },

    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which property is used to change the background color in CSS?",
        options: [
            "color",
            "bgcolor",
            "background-color",
            "backgroundImage"],
        answer: "background-color"
    },

    {
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["Number", "String", "Boolean", "Character"],
        answer: "Character"
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        options: ["style", "class", "font", "styles"],
        answer: "style"
    }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = Array(quizData.length).fill(null);

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const backBtn = document.getElementById("back-btn");
const errorEl = document.getElementById("error");
const scoreEl = document.getElementById("score");
const questionNumberEl = document.getElementById("question-number"); // NEW

function loadQuestion() {
    errorEl.textContent = "";
    const currentQuiz = quizData[currentQuestion];

    // Show question number
    questionNumberEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;

    questionEl.textContent = currentQuiz.question;
    optionsEl.innerHTML = "";

    currentQuiz.options.forEach(option => {
        const li = document.createElement("li");
        li.innerHTML = `<input type="radio" name="option" value="${option}"> ${option}`;
        optionsEl.appendChild(li);
    });

    // Restore previously selected answer if exists
    if (userAnswers[currentQuestion]) {
        const selectedInput = document.querySelector(`input[value="${userAnswers[currentQuestion]}"]`);
        if (selectedInput) selectedInput.checked = true;
    }

    // Disable back button on first question
    backBtn.disabled = currentQuestion === 0;
}


nextBtn.addEventListener("click", () => {
    const selectedOption = document.querySelector('input[name="option"]:checked');
    if (!selectedOption) {
        errorEl.textContent = "Please select an answer!";
        return;
    }

    userAnswers[currentQuestion] = selectedOption.value;

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        // Calculate score
        score = userAnswers.reduce((acc, answer, idx) => {
            return acc + (answer === quizData[idx].answer ? 1 : 0);
        }, 0);

        questionEl.textContent = "Quiz Completed!";
        optionsEl.innerHTML = "";
        nextBtn.style.display = "none";
        backBtn.style.display = "none";
        scoreEl.textContent = `Your Score: ${score} / ${quizData.length}`;
    }
});

backBtn.addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
});

// Load first question
loadQuestion();
