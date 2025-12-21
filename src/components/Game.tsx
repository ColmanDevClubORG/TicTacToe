import { use, useEffect, useState } from "react";
import Board from "./Board";

export default function Game() {
    const [squares, setSquares] = useState<(string | null)[]>(
        Array(9).fill(null)
    );
    const [isXNext, setIsXNext] = useState(true);
    const [winner, setWinner] = useState<(string | null)>(null)
    const turnTime = 10;
    const X = "x"
    const O = "O";
    const currentPlayer = isXNext? X:O
    const[timeLeft, setTimeLeft] = useState(turnTime)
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

    const tide = !winner && !squares.flat().includes(null)
    const winnerText = tide? "It's A tide": winner? `winner is ${winner}`: ""
    const nextTurnText = `Next Player: ${isXNext ? X : O}`

    useEffect(() => {
        if(winner || tide) return

        if(timeLeft <= 0) {
            setIsXNext(prev => !prev)
            setTimeLeft(turnTime)
        };

        const timer = setTimeout(() => {
            setTimeLeft(timeLeft - 1)
        }, 1000)

        return () => clearTimeout(timer)

    },[timeLeft])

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
        const newSquares: (string | null)[] = [...squares]
            newSquares[index] = currentPlayer;
            const winner = calculateWinner(newSquares)
            setTimeLeft(turnTime)
            if(!winner) {
                setIsXNext(prev => !prev)
            }

            setSquares(newSquares)
            setWinner(winner)
    }

    function reset() {
        setSquares(Array(9).fill(null))
        setWinner(null)
        setIsXNext(true)
    }

    return (
        <div className="game-container">
            <h1>Tic Tac Toe</h1>
            <Board squares={squares} onSquareClick={handleSquareClick} isGameOver={!!winner}/>
            <p>{winnerText || nextTurnText}</p>
            {(winner || tide) && <button onClick={reset}>Play Again</button>}
            <p>{!(winner || tide) && `time: ${timeLeft}`}</p>

        </div>
    );
}
