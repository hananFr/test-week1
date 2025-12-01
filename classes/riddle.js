import rl from "../utils.js";

export default class Riddle {
    constructor({ id, name, taskDescription, correctAnswer }) {
        this.id = id;
        this.name = name;
        this.taskDescription = taskDescription;
        this.correctAnswer = correctAnswer;
    }

    display() {
        console.log(this.taskDescription.description)
    }

    checkAnswer(playerAnswer) {
        return playerAnswer === this.correctAnswer;
    }
    
    async ask() {
        let resolved = false
        while (!resolved) {
            const playerAnswer = await rl(this.taskDescription);
            resolved = this.checkAnswer(playerAnswer)
        }
    }    
}
