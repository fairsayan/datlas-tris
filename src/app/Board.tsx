"use client"
import { useState } from 'react';
import Square from './Square'

export interface BoardProps {
  currentPlayerX: boolean
  onBoardClicked: (board: string[]) => void
}

export default function Board({currentPlayerX, onBoardClicked}: BoardProps) {
  const [values, setValues] = useState(Array(9).fill(''))

  function clickHandler(index: number) {
    if (values[index] !== '') return;
    const newValues = [...values]
    newValues[index] = currentPlayerX ? 'x' : 'o'
    onBoardClicked(newValues)
    setValues(newValues)
  }

  return (
    <>
      <div className="board-row">
        <Square value={values[0]} onClick={ () => clickHandler(0) } />
        <Square value={values[1]} onClick={ () => clickHandler(1) } />
        <Square value={values[2]} onClick={ () => clickHandler(2) } />
      </div>
      <div className="board-row">
        <Square value={values[3]} onClick={ () => clickHandler(3) } />
        <Square value={values[4]} onClick={ () => clickHandler(4) } />
        <Square value={values[5]} onClick={ () => clickHandler(5) } />
      </div>
      <div className="board-row">
        <Square value={values[6]} onClick={ () => clickHandler(6) } />
        <Square value={values[7]} onClick={ () => clickHandler(7) } />
        <Square value={values[8]} onClick={ () => clickHandler(8) } />
      </div>
    </>
  );
}