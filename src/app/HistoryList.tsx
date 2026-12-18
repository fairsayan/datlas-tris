import { JSX } from "react/jsx-runtime"

export interface HistoryListProps {
    numOfSteps: number
}

export default function HistoryList({numOfSteps}: HistoryListProps) {
    const elements = [] as JSX.Element[]

    for(let i = 1; i < numOfSteps; i++)
        elements.push(
            <li key={i}><button>Go to move #{i}</button></li>
        )

    return (
        <ol>
            <li><button>Go to game start</button></li>
            { elements }
        </ol>
    )
}