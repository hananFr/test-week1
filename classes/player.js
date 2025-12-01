class riddle {
    constructor(id, name, taskDescription, correctAnswer) {
        this.id = id;
        this.name = name;
        this.taskDescription = taskDescription;
        this.correctAnswer = correctAnswer;
        this.resolved = false;
    }
    display() {
        console.log(this.taskDescription.description)
    }

    checkAnswer(playerAnswer){
        this.resolved = playerAnswer === this.correctAnswer
        
    }
}