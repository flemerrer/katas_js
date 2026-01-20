export default class Quizz {
    constructor(questions = []) {
        this.questions = questions;
        this.currentStep = 1;
        this.score = 0;
    }
}
