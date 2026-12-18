export interface NextPlayerLabelProps {
    player: string
}

export function NextPlayerLabel({ player }: NextPlayerLabelProps) {
    return (
        <div>Next player: { player }</div>
    )
}