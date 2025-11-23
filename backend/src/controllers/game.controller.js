const Bot = require('../bot/Bot')

class GameController {
    playNextMove(req, res) {
        try {
            const { currentBoard } = req.body;
            const {board, winner} = Bot.playNextMove(currentBoard);

            res.json({
                board: board,
                winner: winner
            })
        }
        catch (err) {
            console.log(err);
        }
    }
}

module.exports = GameController;