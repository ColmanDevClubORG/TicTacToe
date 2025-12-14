import { useEffect, useState } from "react";
import Board from "./Board";

export default function Game() {
    const [squares, setSquares] = useState<(string | null)[]>(
        Array(9).fill(null)
    );
    const [isXNext, setIsXNext] = useState(true);
    const [winner, setWinner] = useState<(string | null)>(null)
    const currentPlayer = isXNext? "X":"O"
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
        return newSquares[comb[0]] == currentPlayer &&
                newSquares[comb[1]] == currentPlayer &&
                newSquares[comb[2]] == currentPlayer
    }

    function checkForWinner(newSquares: (string | null)[]): Boolean {
        winningCombinations.forEach((c) => console.log(checkCombination(c,newSquares)))
        return winningCombinations.some((combination) => 
            checkCombination(combination,newSquares))
    }

    function handleSquareClick(index: number) {
        if(checkSquareTaken(index)) {
            alert("this square is taken...")
        } else {
            const newSquares: (string | null)[] = [...squares]
            newSquares[index] = currentPlayer;
            handleNextTurn(newSquares)
            setSquares(newSquares);
        }    
    }

    function handleNextTurn(newSquares: (string | null)[]) {
        if(checkForWinner(newSquares)) {
                setWinner(currentPlayer);
                alert(`${currentPlayer} is the winner`);

            } else {
                 setIsXNext(prev => !prev)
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
