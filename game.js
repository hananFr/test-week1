import MultipleRiddle from "./classes/multipleRiddle.js";
import Player from "./classes/player.js";
import Riddle from "./classes/riddle.js";
import { allRiddles } from "./riddles/allRiddles.js";
import rl, { measuringTime } from "./utils.js";

export async function game(){
    const player = new Player(await rl('Name:'))
    const riddles = allRiddles.map(riddle => {
        if('answers' in riddle){
            return new MultipleRiddle(riddle, riddle.answers);
        }
        return new Riddle(riddle)
    });
    for (let riddle of riddles){
        const time = await measuringTime(riddle.ask.bind(riddle));
        player.times.push(time);
    }
    player.showstats()
}
