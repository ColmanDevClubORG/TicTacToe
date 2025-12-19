import Square from "./Square";

interface BoardProps {
  squares: (string | null)[];
  onSquareClick: (index: number) => void;
}

const Board = ({ squares, onSquareClick }: BoardProps) => {
  return (
    <div className="board">
      {squares.map((item, index) => 
        <Square value={item} onClick={() => onSquareClick(index)}/>
      )}
    </div>
  );
};
export default Board;
