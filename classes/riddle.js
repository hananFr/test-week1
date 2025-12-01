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
    async measuringTime(fn) {
        const start = new Date().getTime()
        await fn()
        const end = new Date().getTime();
        return ((end - start) / 1000).toFixed(2);
    }
    async play() {
        return await this.measuringTime(this.ask.bind(this))
    }
}
// const riddle = new Riddle({id:1, name:'math', taskDescription:'1+1', correctAnswer:'2'});

// riddle.ask()