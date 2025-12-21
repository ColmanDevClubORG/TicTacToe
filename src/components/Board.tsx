import Square from "./Square";

interface BoardProps {
  squares: (string | null)[];
  isThereAWinner: boolean;
  onSquareClick: (index: number) => void;
}

export default function Board(props: BoardProps) {
  return (
    <div className="board">
      <Square value={props.squares[0]} onClick={() => props.onSquareClick(0)} isDisabled={props.squares[0] != null || props.isThereAWinner} />
      <Square value={props.squares[1]} onClick={() => props.onSquareClick(1)} isDisabled={props.squares[1] != null || props.isThereAWinner}/>
      <Square value={props.squares[2]} onClick={() => props.onSquareClick(2)} isDisabled={props.squares[2] != null || props.isThereAWinner}/>
      <Square value={props.squares[3]} onClick={() => props.onSquareClick(3)} isDisabled={props.squares[3] != null || props.isThereAWinner}/>
      <Square value={props.squares[4]} onClick={() => props.onSquareClick(4)} isDisabled={props.squares[4] != null || props.isThereAWinner}/>
      <Square value={props.squares[5]} onClick={() => props.onSquareClick(5)} isDisabled={props.squares[5] != null || props.isThereAWinner}/>
      <Square value={props.squares[6]} onClick={() => props.onSquareClick(6)} isDisabled={props.squares[6] != null || props.isThereAWinner}/>
      <Square value={props.squares[7]} onClick={() => props.onSquareClick(7)} isDisabled={props.squares[7] != null || props.isThereAWinner}/>
      <Square value={props.squares[8]} onClick={() => props.onSquareClick(8)} isDisabled={props.squares[8] != null || props.isThereAWinner}/>
    </div>
  );
}
