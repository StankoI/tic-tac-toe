require("dotenv").config();
const express = require("express");
const cors = require('cors');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL
}));

const PORT = process.env.PORT || 3000;

app.use(express.json());

const gameRouter = require('./routes/game.router');

app.use('/api', gameRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
