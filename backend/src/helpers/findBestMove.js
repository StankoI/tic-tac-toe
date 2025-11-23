const minmax = require('./minmax');
const Move = require('../models/move');

const OPONENT = 'o'

const findBestMove = (board) => {

    let bestMove = new Move(-1, -1);
    
    let bestVal = 1000;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {

            if (board[i][j] === '_') {

                board[i][j] = OPONENT;

                let moveVal = minmax(board, 0, true, -1000, 1000);

                board[i][j] = '_';

                if (moveVal < bestVal) {
                    bestMove.row = i;
                    bestMove.col = j;
                    bestVal = moveVal;
                }
            }
        }
    }

    return bestMove;
}

module.exports = findBestMove;