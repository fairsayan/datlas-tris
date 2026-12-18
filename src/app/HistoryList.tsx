import { JSX } from "react/jsx-runtime"

export interface HistoryListProps {
    numOfSteps: number
    onClick: (goToStep: number) => void
}

export default function HistoryList({numOfSteps, onClick}: HistoryListProps) {
    const elements = [] as JSX.Element[]

    for(let i = 1; i < numOfSteps; i++)
        elements.push(
            <li key={i}>
                <button
                    onClick={() => onClick(i)}
                >Go to move #{i}</button>
            </li>
        )

    return (
        <ol>
            <li><button onClick={() => onClick(0)}>Go to game start</button></li>
            { elements }
        </ol>
    )
}