const evaluate = require('./evaluate')
const isMovesLeft = require('./isMovesLeft');

const player = 'x';
const oponent = 'o';

const minmax = (board, depth, isMax, alpha, beta) => {

    let score = evaluate(board);

    if (score === -10) {
        return score + depth;
    }

    if (score === 10) {
        return score - depth;
    }

    if (isMovesLeft(board) === false) {
        return 0;
    }


    if (isMax) {
        let best = -1000;

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {

                if (board[i][j] === '_') {
                    board[i][j] = player;

                    let value = minmax(board, depth + 1, !isMax, alpha, beta);

                    board[i][j] = '_';

                    best = Math.max(value, best);
                    alpha = Math.max(alpha, best);

                    if (beta <= alpha) {
                        break;
                    }

                }
            }

            if (beta <= alpha) {
                break;
            }
        }
        return best;
    }
    else {
        let best = 1000;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {

                if (board[i][j] === '_') {
                    board[i][j] = oponent;

                    let value = minmax(board, depth + 1, !isMax, alpha, beta);
                    board[i][j] = '_';

                    best = Math.min(value, best)
                    beta = Math.min(beta, best);

                    if (beta <= alpha) {
                        break;
                    }
                }
            }

            if (beta <= alpha) {
                break;
            }
        }

        return best;
    }
}

module.exports = minmax;