"use client"

import Board from "./Board";
import { NextPlayerLabel } from "./NextPlayerLabel";
import { useState } from 'react'

export default function Home() {
  const [currentPlayerX, setCurrentPlayerX] = useState(true)

  function onBoardClicked() {
    setCurrentPlayerX(!currentPlayerX)
  }

  return (
    <>
      <div style={{marginBottom: "0.5em"}}>
        <NextPlayerLabel player={ currentPlayerX ? 'x' : 'o' } />
      </div>
      <Board
        currentPlayerX={ currentPlayerX }
        onBoardClicked={ onBoardClicked }
      />
    </>
  );
}
