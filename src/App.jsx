import { useState } from "react";
import "../src/style.css";

const Pattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function App() {
  const [box, setBox] = useState(Array(9).fill(null));
  const [XTurn, setXTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  const handleClick = (index) => {
    if (box[index] || winner) return;

    const secondBoard = [...box];
    secondBoard[index] = XTurn ? "X" : "O";
    setBox(secondBoard);

    Winner(secondBoard);
    setXTurn(!XTurn);
  };

  const Winner = (box) => {
    for (let [a, b, c] of Pattern) {
      if (box[a] && box[a] === box[b] && box[a] === box[c]) {
        setWinner(box[a]);
        return;
      }
    }

    if (box.every((cell) => cell !== null)) {
      setWinner("TIE");
    }
  };

  const reset = () => {
    setBox(Array(9).fill(null));
    setWinner(null);
    setXTurn(true);
  };

  return (
    <div className="container">
      <h1>TIC-TAC-TOE</h1>

      {winner ? (
        <h2>
          {winner === "TIE" ? "ITS A TIE!" : `Player ${winner} WON!`}
        </h2>
      ) : (
        <h2>TURN: PLAYER {XTurn ? "X" : "O"}</h2>
      )}

      <div className="board">
        {box.map((value, index) => (
          <div key={index} className="cell" onClick={() => handleClick(index)}>
            {value === "X" && <span className="x-icon">X</span>}
            {value === "O" && <span className="o-icon">0</span>}
          </div>
        ))}
      </div>
      <button className="reset_btn" onClick={reset}>
        RESET
      </button>
    </div>
  );
}
