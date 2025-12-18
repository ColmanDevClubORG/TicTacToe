import type { ReactNode } from "react";
import Square from "./Square";
import { MARKS } from "../Constants";
import { BoardIcons } from "../enums";

interface IBoardProps {
  squares: (string | null)[];
  onSquareClick: (index: number) => void;
  isDisabled?: boolean;
}

export default function Board(props: IBoardProps) {
  return (
    <div className="board">
      {props.squares.map((value: ReactNode, index: number) => (
        <Square
          isDisabled={props?.isDisabled ?? false}
          key={index}
          value={
            value == MARKS.X ? (
              <img src={BoardIcons.X} alt="X" />
            ) : value == MARKS.O ? (
              <img src={BoardIcons.O} alt="O" />
            ) : (
              ""
            )
          }
          onClick={() => props.onSquareClick(index)}
        />
      ))}
    </div>
  );
}
