"use client"

import Board from "./Board";
import HistoryList from "./HistoryList";
import NextPlayerLabel from "./NextPlayerLabel";
import { useState } from 'react'

export default function Home() {
  const [currentPlayerX, setCurrentPlayerX] = useState(true)
  const [history, setHistory] = useState<string[][]>([Array(9).fill('')])
  const [currentStep, setCurrentStep] = useState(0)
  const [board, setBoard] = useState(Array(9).fill(''))

  function onBoardClicked(board: string[]) {
    setCurrentPlayerX(!currentPlayerX)
    const newHistory = [] as string[][]
    for(let i=0; i <= currentStep; i++)
      newHistory.push(history[i])
    newHistory.push(board)
    setHistory(newHistory)
    setCurrentStep(currentStep + 1)
    setBoard(board)
  }

  function onGoToStep(stepNumber: number) {
    setCurrentStep(stepNumber)
    setBoard([...history[stepNumber]])
    setCurrentPlayerX(((currentStep - stepNumber) % 2) ? !currentPlayerX : currentPlayerX)
  }

  return (
    <>
      <div style={{position: "absolute", right: "1em"}}>
        <HistoryList
          numOfSteps={ history.length }
          onClick={ onGoToStep }
        />
      </div>
      <div>
        <div style={{marginBottom: "0.5em"}}>
          <NextPlayerLabel player={ currentPlayerX ? 'x' : 'o' } />
        </div>
        <Board
          currentPlayerX={ currentPlayerX }
          onBoardClicked={ onBoardClicked }
          values={board}
        />
      </div>
    </>
  );
}
