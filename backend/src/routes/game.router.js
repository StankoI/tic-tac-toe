const express = require('express');
const router = express.Router();

const GameController = require('../controllers/game.controller');
const gameController = new GameController();

router.post('/play-next-move',gameController.playNextMove)

module.exports = router;