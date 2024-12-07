interface Edict {
    label: string;
    name: string;
}

interface UIElements {
    edicts: HTMLElement;
}

class UI {
    edicts: Edict[];
    elems: UIElements;

    constructor() {
        this.edicts = getEdicts();
        this.elems = {
            edicts: UI.getElementById("edicts")
        };
    }

    display() {
        for (let e of this.edicts) {
            const li = document.createElement("li");
            li.appendChild(document.createTextNode(`${e.label}: ${e.name}`));
            this.elems.edicts.appendChild(li);
        }
    }

    static getElementById(id: string) : HTMLElement {
        const elem = document.getElementById(id);
        if (elem == null) {
            throw new Error(`HTML element ${id} not found`);
        }
        return elem;
    }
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

const ui = new UI();
ui.display();
