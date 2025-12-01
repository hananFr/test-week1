export default class Player {
    constructor(name){
        this.name = name;
        this.times = [];
    }

    showstats(){
        const total = this.times.reduce((total, val) => total+=+val, 0);
        const avg = total / this.times.length
        console.log(`Total time: ${total.toFixed(2)}`);
        console.log(`Avg time: ${avg.toFixed(2)}`);
    } 
}