// 1. Create an array of quiz questions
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
        question: "Which language is used to style web pages?",
        answers: ["HTML", "Python", "CSS", "SQL"],
        correct: 2
    },
    {
        question: "Which keyword declares a variable that can be reassigned?",
        answers: ["const", "let", "return", "function"],
        correct: 1
    },
    {
        question: "What does DOM stand for?",
        answers: [
            "Data Object Management",
            "Digital Order Model",
            "Document Orientation Method",
            "Document Object Model"
        ],
        correct: 3
    },
    {
        question: "Which method selects an HTML element by its ID?",
        answers: [
            "getElementById()",
            "addEventListener()",
            "push()",
            "parseInt()"
        ],
        correct: 0
    }
];

// 2. Select HTML elements
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const scoreElement = document.getElementById("score");
const nextButton = document.getElementById("next");
const questionNumber = document.querySelector(".question-number");

// 3. Initialise quiz variables
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// 4. Display the current question
function displayQuestion() {

    selectedAnswer = null;

    const currentQuestion = questions[currentQuestionIndex];

    questionElement.textContent = currentQuestion.question;

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    answersElement.innerHTML = "";

    currentQuestion.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.classList.add("answer");

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        answersElement.appendChild(button);
    });

    nextButton.textContent =
        currentQuestionIndex === questions.length - 1
            ? "Finish"
            : "Next";
}

// 5. Handle answer selection
function selectAnswer(index, button) {

    const answerButtons =
        answersElement.querySelectorAll(".answer");

    answerButtons.forEach((answerButton) => {
        answerButton.classList.remove("selected");
    });

    button.classList.add("selected");

    selectedAnswer = index;
}

// 6. Handle the Next button
nextButton.addEventListener("click", () => {

    // Restart the quiz if completed
    if (currentQuestionIndex >= questions.length) {
        restartQuiz();
        return;
    }

    // Prevent moving forward without selecting an answer
    if (selectedAnswer === null) {
        alert("Please select an answer before continuing.");
        return;
    }

    // Check whether the selected answer is correct
    if (selectedAnswer === questions[currentQuestionIndex].correct) {
        score++;
    }

    // Update the displayed score
    scoreElement.textContent = `Score: ${score}`;

    // Move to the next question
    currentQuestionIndex++;

    // Check whether more questions are available
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResult();
    }
});

// 7. Display the final result
function showResult() {

    questionElement.textContent = "Quiz Completed!";

    questionNumber.textContent = "Final Result";

    answersElement.innerHTML = "";

    const result = document.createElement("p");

    result.textContent =
        `You scored ${score} out of ${questions.length}.`;

    answersElement.appendChild(result);

    scoreElement.textContent =
        `Score: ${score}/${questions.length}`;

    nextButton.textContent = "Restart Quiz";
}

// 8. Restart the quiz
function restartQuiz() {

    currentQuestionIndex = 0;

    score = 0;

    selectedAnswer = null;

    scoreElement.textContent = "Score: 0";

    displayQuestion();
}

// 9. Start the quiz
displayQuestion();