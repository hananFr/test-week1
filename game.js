import Player from "./classes/player";
import rl from "./utils";

async function game(){
    const player = new Player(await rl('Name:'))

}