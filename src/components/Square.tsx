import type { ReactNode } from "react";

interface ISquareProps {
  value: ReactNode;
  onClick: () => void;
  isDisabled: boolean;
}
const disabledStyle = {
  backgroundColor: "#e0e0e0",
  cursor: "not-allowed",
};
export default function Square(props: ISquareProps) {
  return (
    <button
      style={props.isDisabled ? disabledStyle : {}}
      disabled={props.isDisabled}
      className="square"
      onClick={props.onClick}
    >
      {props.value}
    </button>
  );
}
