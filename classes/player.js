export default class Player {
    constructor(name){
        this.name = name;
        this.times = [];
    }

    showstats(){
        const total = this.times.reduce((total, val) => total+=val);
        const avg = total / this.times.length
        console.log(`Total time: ${total}`);
        console.log(`Avg time: ${avg}`);
    }
    
}