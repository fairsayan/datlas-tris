export interface NextPlayerLabelProps {
    player: string
}

export default function NextPlayerLabel({ player }: NextPlayerLabelProps) {
    return (
        <div>Next player: { player }</div>
    )
}