import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./styles.module.css";
import { GrClose, GrGrommet } from "react-icons/gr";

const EMPTY_BOARD = [
    ["_", "_", "_"],
    ["_", "_", "_"],
    ["_", "_", "_"],
];

const Board = () => {
    const [board, setBoard] = useState(() => {
        if (typeof window !== "undefined") {
            const saved = sessionStorage.getItem("tic-tac-toe-board");
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed) && parsed.length === 3) {
                        return parsed;
                    }
                } catch (e) {
                    console.error("Invalid board in sessionStorage", e);
                }
            }
        }
        return EMPTY_BOARD;
    });

    const [isWaitingResponse, setIsWaitingResponse] = useState(false);
    const [isGameOver, setIsGameOver] = useState(false);
    const [error, setError] = useState(null);
    const [winner, setWinner] = useState(null);

    useEffect(() => {
        if (typeof window !== "undefined") {
            sessionStorage.setItem("tic-tac-toe-board", JSON.stringify(board));
        }
    }, [board]);

    const handleCellClick = (rowIndex, colIndex) => {
        if (isWaitingResponse || isGameOver) return;

        if (board[rowIndex][colIndex] !== "_") return;

        const newBoard = board.map((row, r) =>
            row.map((cell, c) => {
                if (r === rowIndex && c === colIndex) {
                    return "x";
                }
                return cell;
            })
        );

        setBoard(newBoard);
        setIsWaitingResponse(true);
        setError(null);

        sendBoardToServer(newBoard);
    };

    const sendBoardToServer = async (currentBoard) => {
        try {
            const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/play-next-move`, {
                currentBoard,
            });

            const { board, winner } = response.data;

            if (winner) {
                if (Array.isArray(board) && board.length > 0) {
                    setBoard(board);
                }
                setWinner(winner);
                setIsGameOver(true);
                setIsWaitingResponse(false);
                return;
            }

            setBoard(board);
            setIsWaitingResponse(false);
        } catch (err) {
            console.error(err);
            setError("Възникна грешка при комуникацията със сървъра.");
            setIsGameOver(true);
            setIsWaitingResponse(false);
        }
    };

    const handleNewGame = () => {
        setBoard(EMPTY_BOARD);
        setIsGameOver(false);
        setIsWaitingResponse(false);
        setError(null);
        setWinner(null);
    };

    const renderCellContent = (value) => {
        if (value === "x") return <GrClose className={styles.icon} />;
        if (value === "o" || value === "о") return <GrGrommet className={styles.icon} />;
        return null;
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Tic-Tac-Toe</h2>

            <div
                className={`${styles.boardWrapper} ${isWaitingResponse ? styles.boardDisabled : ""
                    }`}
            >
                <div className={styles.board}>
                    {board.map((row, rowIndex) =>
                        row.map((cell, colIndex) => {
                            const key = `${rowIndex}-${colIndex}`;
                            const isClickable =
                                !isWaitingResponse &&
                                !isGameOver &&
                                board[rowIndex][colIndex] === "_";

                            return (
                                <button
                                    key={key}
                                    className={styles.cell}
                                    onClick={() => handleCellClick(rowIndex, colIndex)}
                                    disabled={!isClickable}
                                >
                                    {renderCellContent(cell)}
                                </button>
                            );
                        })
                    )}
                </div>

                {isWaitingResponse && (
                    <div className={styles.overlay}>
                        <span>Ход на противника...</span>
                    </div>
                )}
            </div>

            {winner && (
                <div className={styles.winner}>
                    Победител: {winner}
                </div>
            )}

            {isGameOver && (
                <div className={styles.controls}>
                    <button className={styles.newGameButton} onClick={handleNewGame}>
                        New Game
                    </button>
                </div>
            )}

            {error && <div className={styles.error}>{error}</div>}
        </div>
    );
};

export default Board;
