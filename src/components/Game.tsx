import { useState } from "react";
import Board from "./Board";

export default function Game() {
    const [squares, setSquares] = useState<(string | null)[]>(
        Array(9).fill(null)
    );
    const [isXNext, setIsXNext] = useState(true);
    const [winner, setWinner] = useState("")

    const currentPlayer = isXNext? "X":"O"

    function checkSquareTaken(index: number): Boolean {
        return squares[index] != null
    }

    function isCombAWinner(comb: number[], currentPlayer: string): Boolean {
        return squares[comb[0]] == currentPlayer &&
                squares[comb[1]] == currentPlayer &&
                squares[comb[2]] == currentPlayer
    }

    function checkForWinner(currentPlayer: string): Boolean {
        const winningCombinations: number[][] = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6]
        ];

        return winningCombinations.some((combination) => isCombAWinner(combination,currentPlayer))
    }

    function handleSquareClick(index: number) {
        if(checkSquareTaken(index)) {
            alert("this square is taken...")
        } else {
            setSquares(() => {
                const copy: (string | null)[] = [...squares];
                copy[index] = currentPlayer;
                return copy;
            })

            if(checkForWinner(currentPlayer)) {
                alert(`${currentPlayer} is the winner!`)
                setWinner(currentPlayer)
            }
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
