import { useEffect, useRef, useState } from "react";
import Board from "./Board";
import { BoardIcons } from "../enums";
import "./game.css";
import { notify } from "../Utils";
import { winningCombinations, TIMER, MARKS, STRINGS } from "../Constants";
export default function Game() {
  const [squares, setSquares] = useState<(string | null)[]>(
    Array(9).fill(null)
  );
  const [nextIcon, setnextIcon] = useState<BoardIcons>(BoardIcons.X);
  const [isGameDisabled, setIsGameDisabled] = useState(false);
  const [turnTimer, setTurnTimer] = useState(TIMER.TURN_SECONDS);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (checkWinner()) {
      const winnerDisplay =
        nextIcon == BoardIcons.X ? MARKS.DISPLAY_O : MARKS.DISPLAY_X;
      notify(STRINGS.WINNER_TEMPLATE(winnerDisplay));
      setIsGameDisabled(true);
    }
  }, [squares]);

  useEffect(() => {
    if (isGameDisabled) {
      clearTurnTimer();
      return;
    }
    startTurnTimer();
    return () => clearTurnTimer();
  }, [nextIcon, isGameDisabled]);

  useEffect(() => () => clearTurnTimer(), []);

  function clearTurnTimer() {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  function startTurnTimer() {
    clearTurnTimer();
    setTurnTimer(TIMER.TURN_SECONDS);
    timerRef.current = window.setInterval(() => {
      setTurnTimer((remainingTime) => {
        if (remainingTime <= 1) {
          clearTurnTimer();
          SwitchNextIcon();
          return 0;
        }
        return remainingTime - 1;
      });
    }, TIMER.TICK_MS);
  }

  function checkWinner(): boolean {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (
        squares[a] !== null &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      )
        return true;
    }
    return false;
  }

  function SwitchNextIcon(): void {
    nextIcon === BoardIcons.X
      ? setnextIcon(BoardIcons.O)
      : setnextIcon(BoardIcons.X);
  }

  function handleSquareClick(index: number): void {
    if (squares[index] == null) {
      setSquares(
        squares.map((square, i) =>
          i === index ? (nextIcon === BoardIcons.X ? MARKS.X : MARKS.O) : square
        )
      );
      SwitchNextIcon();
      startTurnTimer();
    } else {
      notify("Square already occupied!");
      return;
    }
  }

  function restGame(): void {
    setSquares(Array(9).fill(null));
    setIsGameDisabled(false);
    setnextIcon(BoardIcons.X);
    notify(STRINGS.RESET_NOTICE);
  }

  return (
    <div className="game-container">
      <h1>{STRINGS.APP_TITLE}</h1>

      <Board
        isDisabled={isGameDisabled}
        squares={squares}
        onSquareClick={handleSquareClick}
      />
      <p className="next-player-icon">
        {STRINGS.NEXT_PLAYER_LABEL} <img src={nextIcon} alt="icon" />
      </p>
      <p>Turn Timer: {turnTimer}</p>
      <button className="rest-btn mat-btn" onClick={restGame}>
        {STRINGS.RESET_BUTTON}
      </button>
    </div>
  );
}
