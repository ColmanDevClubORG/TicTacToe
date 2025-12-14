import { useState } from "react";
import Board from "./Board";

export default function Game() {
    const [squares, setSquares] = useState<(string | null)[]>(
        Array(9).fill(null)
    );
    const [isXNext, setIsXNext] = useState(true);
    const currentPlayer = isXNext? "X":"O"

    function checkSquareTaken(index: number): Boolean {
        return squares[index] != null
    }

    function handleSquareClick(index: number) {
        if(checkSquareTaken(index)) {
            alert("this square is taken...")
        } else {
            squares[index] = currentPlayer
            setIsXNext(!isXNext)
        }
    }

    return (
        <div className="game-container">
            <h1>Tic Tac Toe</h1>

            <Board squares={squares} onSquareClick={handleSquareClick} />
            <p>Next Player: {isXNext ? "X" : "O"}</p>

        </div>
    );
}
