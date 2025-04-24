interface Edict {
    label: string;
    name: string;
}

function getEdicts() : Edict[] {
    // TODO: Fetch edicts from back end.
    return [
        {
            label: "A",
            name: "Sentinel Wood"
        },
        {
            label: "B",
            name: "Greenbough"
        },
        {
            label: "C",
            name: "Treetower"
        },
        {
            label: "D",
            name: "Stoneside Forest"
        }
    ];
}
