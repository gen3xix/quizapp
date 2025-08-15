const questions = [
    {
        question: "What is the capital of France?" ,
        answers: ["Berlin","Madrid","Paris","Lisbon"],
        correct: 2
    },

        {
        question: "What language runs in the web browser?" ,
        answers: ["Java","Python","C","JavaScript"],
        correct: 3
    },


        {
        question: "The following are countries except" ,
        answers: ["Nigeria","Canada","Brazil","Abuja"],
        correct: 3
    }
];

let currentQuestionIndex =0;
let score = 0;
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtnEl = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");
const restartBtnEl = document.getElementById("restartBtn");

function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionEl.textContent=currentQuestion.question;

    currentQuestion.answers.forEach((answer,index) => {
        const btn = document.createElement("button");
        btn.textContent = answer;
        btn.classList.add("btn","answer-btn");
        btn.addEventListener("click", ()=> selectAnswer(index));
        answersEl.appendChild(btn);
    });
}


function resetState() {
    answersEl.innerHTML = "";
    nextBtnEl.style.display = "none";
}

function selectAnswer() {

}

showQuestion();