import Quizz from "./Quizz.js"
import Question from "./Question.js"

const q1 = new Question("Who is Thomas Anderson ?", [{answer:"The Matrix protagonist", isTrue: true}, {answer:"A mediocre movie director", isTrue: false}, {answer:"A famous danish writer", isTrue: false}])
const q2 = new Question("When did Columbus reach the Americas ?", [{answer:"12 october 1492", isTrue: true}, {answer:"11 september 1491", isTrue: false}, {answer:"13 august 1493", isTrue: false}])
const q3 = new Question("Who is the father of Eric Cartman ?", [{answer:"Jack Tenorman", isTrue: true}, {answer:"John Malkovich", isTrue: false}, {answer:"One of the South Park Cows", isTrue: false}])
// const q4 = new Question("", [{answer:"", isTrue: true}, {answer:"", isTrue: false}, {answer:"", isTrue: false}])
const quizz = new Quizz([q1, q2, q3])

const quizzCard = document.getElementById("quizz")
const questionPrompt = document.getElementById("prompt")
const core = document.getElementById("core")
const answersList = quizzCard.querySelector("ol")
const score = document.getElementById("score")
const quizzDuration = quizz.questions.length

if ( quizzDuration > 0 && quizz.currentStep <= quizzDuration) {
    printQuestion(1)
}

function checkAnswer(answer) {
    if (answer.isTrue) {
        quizz.score++
        score.textContent = quizz.score
    }
    quizz.currentStep++
    if (quizz.currentStep <= quizzDuration) {
        answersList.textContent = ""
        core.classList.add("delay")
        setTimeout(() => printQuestion(quizz.currentStep), 250)

    } else {
        core.textContent = "Terminé !"
        const node = document.createElement("button")
        quizzCard.querySelector("#quizz > p").classList.add("underline")
        score.textContent += `/${quizzDuration}`
        node.textContent = `retour`
        node.addEventListener("click", () => window.location.reload())
        document.getElementById("quizz").insertAdjacentElement("beforeend", node)
    }
}

function printQuestion(id) {
    const currentQuestion = quizz.questions[id-1]
    questionPrompt.textContent = currentQuestion.question

    const answers = currentQuestion.answers
    shuffle(answers)

    answers.forEach((answer) => {
        const node = document.createElement("li")
        node.textContent = `${answer.answer}`
        node.addEventListener("click", () => {
            console.log(quizz)
            checkAnswer(answer);
        })
        answersList.insertAdjacentElement("beforeend", node)
    })
    core.classList.remove("delay")
}

// From Stack Overflow
function shuffle(array) {
    let currentIndex = array.length;

    // While there remain elements to shuffle...
    while (currentIndex !== 0) {
        // Pick a remaining element...
        let randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // And swap it with the current element.
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex], array[currentIndex]];
    }
}
