import { use, useEffect, useState } from "react";
import Board from "./Board";

export default function Game() {
    const [squares, setSquares] = useState<(string | null)[]>(
        Array(9).fill(null)
    );
    const [isXNext, setIsXNext] = useState(true);
    const currentPlayer = isXNext? "X":"O"
    const [winner, setWinner] = useState<(string | null)>(null)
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

    function checkSquareTaken(index: number): Boolean {
        return squares[index] != null
    }

    function checkCombination(comb: number[], newSquares: (string | null)[]): Boolean {
        return newSquares[comb[0]] !== null &&
                newSquares[comb[1]] === newSquares[comb[0]] &&
                newSquares[comb[2]] === newSquares[comb[1]]
    }

    function calculateWinner(newSquares: (string | null)[]): (string | null) {
        for(const comb of winningCombinations) {
            if(checkCombination(comb, newSquares)) {
                return newSquares[comb[0]]
            }
        }

        return null;
    }

    function handleSquareClick(index: number) {
        if(checkSquareTaken(index)) {
            alert("this square is taken...")
        } else {
            const newSquares: (string | null)[] = [...squares]
            newSquares[index] = currentPlayer;
            const winner = calculateWinner(newSquares)
            setIsXNext(prev => !prev)
            setSquares(newSquares)
            setWinner(winner)
        }    
    }

    return (
        <div className="game-container">
            <h1>Tic Tac Toe</h1>
            <Board squares={squares} onSquareClick={handleSquareClick} isThereAWinner={!!winner}/>
            <p>Next Player: {isXNext ? "X" : "O"}</p>
            <p>{winner && `Winner is: ${winner}`}</p>

        </div>
    );
}
