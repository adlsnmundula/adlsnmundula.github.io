const questions = [
    {
        question: "Qual o maior animal do mundo?",
        answers: [
            { text: "Gorila", correcto: false },
            { text: "Baleia", correcto: true },
            { text: "Elefante", correcto: false },
            { text: "Girafa", correcto: false },
        ]
    },
    {
        question: "Quem ganharia em uma luta",
        answers: [
            { text: "O membrana", correcto: false },
            { text: "O tio Osvaldo", correcto: false },
            { text: "O Prof Mfumo", correcto: false },
            { text: "A D.G.", correcto: true },
        ]
    },
    {
        question: "QUal a formula quimica da agua?",
        answers: [
            { text: "A-G-U-A", correcto: true },
            { text: "H2O", correcto: false },
            { text: "HHO", correcto: false },
            { text: "H2NaCl", correcto: false },
        ]
    },
    {
        question: "Qual o nome verdadeiro do Orochi?",
        answers: [
            { text: "Pai de familia", correcto: false },
            { text: "Orochi", correcto: true },
            { text: "Efraim", correcto: false },
            { text: "Homem da noite", correcto: false },
        ]
    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Proxima";
    showQuestion();
}
function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correcto) {
            button.dataset.correcto = answer.correcto;
        }
        button.addEventListener("click", selectAnswer);
    })
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild)     {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correcto === "true";  
    if (isCorrect) {
        selectedBtn.classList.add("correto");
        score++;
    } else {
        selectedBtn.classList.add("errado");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correcto === "true") {
            button.classList.add("correto");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `Tiveste apenas ${score} de ${questions.length}, seu/sua energumeno/a!`;
    nextButton.innerHTML = "Reiniciar";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    }else {
        startQuiz();
    }
});

startQuiz();
