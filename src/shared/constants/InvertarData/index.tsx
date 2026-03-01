export interface Iinvertory {
    id: number;
    type: string;
    name: string;
    supplier?: string;
    stocks?: number;
    status?: string;
    children?: Iinvertory[];
}

const InvertarData: Iinvertory[] = [
    {
        id: 1,
        type: "meva",
        name: "olma",
        supplier: 'meva',
        children: [
            {
                id: 12,
                type: "meva-1",
                name: "olma",
            },
        ],
        stocks: 9,
        status: "AVAILABLE"
    },
    {
        id: 2,
        type: "suv",
        name: "fanta",
        supplier: 'drinks',
        children: [
            {
                id: 13,
                type: "suv-1",
                name: "suv",
            },
        ],
        stocks: 9,
        status: "AVAILABLE"
    },
    {
        id: 3,
        type: "meva",
        name: "kivi",
        supplier: 'meva',
        children: [
            {
                id: 14,
                type: "meva-1",
                name: "kivi",
            },
        ],
        stocks: 9,
        status: "OUT OF STOCK"
    },
    {
        id: 4,
        type: "suv",
        name: "Coca-Cola(0.5L)",
        supplier: 'drinks',
        children: [
            {
                id: 15,
                type: "suv-1",
                name: "suv",
            },
        ],
        stocks: 9,
        status: "AVAILABLE"
    },
    {
        id: 5,
        type: "meva",
        name: "olma",
        supplier: 'meva',
        children: [
            {
                id: 16,
                type: "meva-1",
                name: "olma",
            },
        ],
        stocks: 9,
        status: "AVAILABLE"
    },
    {
        id: 6,
        type: "suv",
        name: "coca-cola",
        supplier: 'drinks',
        children: [
            {
                id: 17,
                type: "suv-1",
                name: "suv",
            },
        ],
        stocks: 9,
        status: "OUT OF STOCK"
    },
    {
        id: 7,
        type: "meva",
        name: "f",
        supplier: 'meva',
        children: [
            {
                id: 18,
                type: "meva-1",
                name: "f",
            },
        ],
        stocks: 9,
        status: "AVAILABLE"
    },
]
export default InvertarData;