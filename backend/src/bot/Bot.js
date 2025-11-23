const evaluate = require('../helpers/evaluate');
const findBestMove = require('../helpers/findBestMove')

class GameBot {

    constructor() {
        this.oponent = 'o'
        this.createNextBoard = this.playNextMove.bind(this);
    }

    playNextMove(currentBoard) {
        const nextMove = findBestMove(currentBoard);

        if(nextMove.col !== -1){
            currentBoard[nextMove.row][nextMove.col] = this.oponent;
        }

        const evalGame = evaluate(currentBoard);

        let winner = null;
        if (evalGame === 0 && nextMove.col === -1) {
            winner = "draw";
        }
        if (evalGame > 0) {
            winner = "player";
        }
        if (evalGame < 0) {
            winner = "oponent";
        }

        return { board: currentBoard, winner: winner };
    }
}

const gameBot = new GameBot();
module.exports = gameBot;

