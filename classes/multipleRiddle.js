import Riddle from "./riddle.js"

export default class MultipleRiddle extends Riddle {
    constructor(riddle, answers) {
        super(riddle);
        this.answers = answers;
    }
    checkAnswer(playerAnswer) {
        return this.answers[+playerAnswer - 1] === this.correctAnswer
    }
    async ask() {
        for (let i in this.answers) {
            this.taskDescription += '\n' + (+i + 1 + '. ' + this.answers[i]);
        }
        const ask = super.ask.bind(this)
        await ask()
    }
}

// const riddle = new MultipleRiddle({id:1, name:'math', taskDescription:'1+1', correctAnswer:'2'}, ['2', '3', '4']);
// console.log(riddle)

// console.log( await riddle.play()) 
