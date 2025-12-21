interface SquareProps {
    value: string | null;
    isDisabled: boolean;
    onClick: () => void;
}

export default function Square(props: SquareProps) {
    return (
        <button className="square" onClick={props.onClick} disabled={props.isDisabled}>
            {props.value}
        </button>
    );
}
