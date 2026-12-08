import fs from "node:fs";
import DirectedGraph from "./directedGraph.ts";
import rref from 'rref'

let input: string[] = fs.readFileSync('input.txt', 'utf8').split("\n").map(s => s.trim())! as string[]

// console.log(input)
type Coordinate = [number, number]

type Optional<T> = T | undefined

interface GraphEdge {
    pointName: string,
    coords: Optional<Coordinate>,
    isComplete: boolean
}

interface ExactGraphEdge extends GraphEdge {
    type: 'exact'
}

interface BetweenGraphEdge extends GraphEdge {
    type: 'between',
    betweenPoints: Array<[GraphEdge, GraphEdge]>
}

interface FromGraphEdge extends GraphEdge {
    type: 'from',
    fromCoords: Optional<Coordinate>
    fromPoint: string
    difference: Coordinate
}

type GraphEdgeInfo =
    | ExactGraphEdge
    | BetweenGraphEdge
    | FromGraphEdge

const EXACT = new RegExp(/(.+) is at (\d+),(\d+)/)
const FROM = new RegExp(/(.+) is ([+-])(\d+),([+-])(\d+) from (.+)/)
const BETWEEN = new RegExp(/(.+) is between (.+) and (.+)/)

/**
 * Process each lines to narrow the type
 * @param line
 */
function processLine(line: string) {

    const exactMatch = EXACT.exec(line)
    const fromMatch = FROM.exec(line)
    const betweenMatch = BETWEEN.exec(line)

    // Exact coords
    if (exactMatch) {
        const [_, pointName, x, y] = exactMatch as unknown as [string, string, string, string];
        const coords: Coordinate = [parseInt(x, 10), parseInt(y, 10)]

        const edge: ExactGraphEdge = {
            pointName,
            coords,
            type: 'exact',
            isComplete: true
        }

        return edge;
    }

    if (fromMatch) {
        const [_, pointName, xSign, x, ySign, y, fromPoint] = fromMatch as unknown as [string, string, string, string, string, string, string]
        const coords: Coordinate = [
            returnSignedInt(xSign, parseInt(x)),
            returnSignedInt(ySign, parseInt(y))
        ]

        const edge: FromGraphEdge = {
            pointName,
            coords: undefined,
            type: 'from',
            fromCoords: undefined,
            fromPoint,
            difference: coords,
            isComplete: false
        }

        return edge

    }

    if (betweenMatch) {
        const [_, pointName, between1, between2] = betweenMatch as unknown as [string, string, string, string]

        const betweenPoints: [GraphEdge, GraphEdge][] = []

        betweenPoints.push(
            [
                {
                    pointName: between1,
                    coords: undefined,
                    isComplete: false
                },
                {
                    pointName: between2,
                    coords: undefined,
                    isComplete: false
                }
            ]
        )

        // return edge
        const edge: BetweenGraphEdge = {
            pointName,
            coords: undefined,
            type: 'between',
            betweenPoints,
            isComplete: false
        }

        return edge;
    }

    console.log(`UNKNOWN MATCH FOR ${line}`)
}

function returnSignedInt(sign: string, n: number) {
    if (n === 0 || sign === '+') {
        return n
    } else {
        return n * -1
    }
}

let graph = new DirectedGraph<string>()
const infos: Record<string, GraphEdgeInfo[]> = {}

function getPointInformation(pointName: string) {
    return infos[pointName] || undefined
}

for (let line of input) {
    // Add into graph
    const info = processLine(line)
    // console.log(info)
    if (!info) continue;

    if (!infos[info.pointName]) {
        infos[info.pointName] = [info]
    } else {
        infos[info.pointName]!.push(info)
    }
}

for (let [key, infoArray] of Object.entries(infos)) {
    for (let info of infoArray) {
        graph.addNode(info.pointName)
        // Add edges
        switch (info.type) {
            case "from":
                // Find from from info
                // const item = getPointInformation(info.fromPoint)
                // if (!item) continue;
                graph.addEdges(info.pointName, info.fromPoint)
                break;

            case "between":
                // const between1 = getPointInformation(info.betweenPoint1.pointName)
                // const between2 = getPointInformation(info.betweenPoint2.pointName)
                const {betweenPoints} = info
                betweenPoints.forEach((p) => {
                    const [between1, between2] = p;
                    graph.addEdges(info.pointName, between1.pointName)
                    graph.addEdges(info.pointName, between2.pointName)
                })
                break;
        }
    }
}


// DFS
// const queue: string[] = ['SHOVEL']

// while (queue.length > 0) {
//     const currentPointName = queue[queue.length - 1]!
//     // console.log(`Currently processing: ${currentPointName}`)
//     // Traverse through
//     let info = getPointInformation(currentPointName)
//     if (!info) {
//         console.log(`error for ${currentPointName}`)
//         continue;
//         // throw new !Error("Graph can't be traversed")
//     }
//
//     if (info.isComplete || info.type === 'exact') {
//         queue.pop()
//         continue;
//     }
//
//     // console.log(info)
//     // If it is between, push to queue immediately
//
//     if (info.type === 'between') {
//         // Push both
//         const {betweenPoints} = info;
//
//         betweenPoints.forEach((p) => {
//             const [between1, between2] = p
//
//             const [b1info, b2info] = [infos[between1.pointName], infos[between2.pointName]]
//
//             if (b1info && !b1info?.coords) {
//                 queue.push(b1info.pointName)
//             }
//
//             if (b2info && !b2info?.coords) {
//                 queue.push(b2info.pointName)
//             }
//
//             if (b1info?.coords && b2info?.coords) {
//                 const [x1, y1] = b1info.coords;
//                 const [x2, y2] = b2info.coords;
//
//                 const calculatedCoords: Coordinate = [(x1 + x2) / 2, (y1 + y2) / 2]
//
//                 // If both between coords exist, then calculate the inbetween
//                 infos[info.pointName] = {
//                     ...info,
//                     coords: calculatedCoords,
//                     isComplete: true
//                 }
//                 queue.pop()
//             }
//         })
//     }
//
//     if (info.type === 'from') {
//         const i: FromGraphEdge = info;
//         const fromInfo = getPointInformation(i.fromPoint)
//
//         if (!fromInfo?.coords) {
//             queue.push(i.fromPoint)
//         }
//
//         // If the coords for it exist, calculate the coords
//         if (fromInfo?.coords) {
//             const {difference: [xDiff, yDiff]} = i
//             const [fromX, fromY] = fromInfo.coords
//             const calculatedCoords: Coordinate = [fromX + xDiff, fromY + yDiff]
//
//             infos[info.pointName] = {
//                 ...info,
//                 coords: calculatedCoords,
//                 isComplete: true
//             }
//
//             queue.pop()
//         }
//     }
// }

const indexedKeys: Record<string, number> = {}

let keys = [...graph.getRepresentation().keys()]
for (let i = 0; i < keys.length; i++) {
    indexedKeys[keys[i]!] = i
}

const matrixX: number[][] = []
const matrixY: number[][] = []

function constructMatrixRow(pointName: string) {
    const infosForPoint = infos[pointName]

    for (let info of infosForPoint || []) {

        if (!info) {
            console.log("Error")
            return
        }

        if (info.type === 'exact') {
            // get indexedKey
            const idx = indexedKeys[info.pointName]!
            const rowX = [];
            const rowY = [];

            for (let i = 0; i < keys.length; i++) {
                rowX[i] = 0
                rowY[i] = 0
            }

            rowX[idx] = 1
            rowY[idx] = 1

            // Do for x
            rowX[rowX.length] = info.coords![0]
            matrixX.push(rowX)

            // Do for y
            rowY[rowY.length] = info.coords![1]
            matrixY.push(rowY)
        }

        if (info.type === 'from') {
            const idxPointName = indexedKeys[info.pointName]!
            const idxFromPointName = indexedKeys[info.fromPoint]!
            const rowX = [];
            const rowY = [];

            const [xDiff, yDiff] = info.difference

            for (let i = 0; i < keys.length; i++) {
                rowX[i] = 0
                rowY[i] = 0
            }

            rowX[idxPointName] = 1
            rowX[idxFromPointName] = -1

            rowY[idxPointName] = 1
            rowY[idxFromPointName] = -1

            rowX[rowX.length] = xDiff
            // Do for y
            rowY[rowY.length] = yDiff

            matrixX.push(rowX)
            matrixY.push(rowY)
        }

        if (info.type === 'between') {

            const betweenPoints = info.betweenPoints
            const idxPointName = indexedKeys[info.pointName]!

            for (let [between1, between2] of betweenPoints) {
                const rowX = []
                const rowY = []

                const idxBetween1 = indexedKeys[between1.pointName]!
                const idxBetween2 = indexedKeys[between2.pointName]!

                for (let i = 0; i < keys.length; i++) {
                    rowX[i] = 0
                    rowY[i] = 0
                }

                rowX[idxBetween1] = 0.5
                rowX[idxBetween2] = 0.5
                rowX[idxPointName] = -1

                rowY[idxBetween1] = 0.5
                rowY[idxBetween2] = 0.5
                rowY[idxPointName] = -1


                rowX[rowX.length] = 0
                rowY[rowY.length] = 0

                matrixX.push(rowX)
                matrixY.push(rowY)
            }

        }

    }
}

keys.forEach(pointName => {
    constructMatrixRow(pointName)
})

type Matrix = number[][]

let resMatrixX : Matrix = rref(matrixX)
let resMatrixY : Matrix = rref(matrixY)

function findSolvedCoordinate(matrix: Matrix, target: string): number | undefined {
    const idx = indexedKeys[target]

    if (idx === undefined) return undefined

    let coord = -1
    // Go through the whole matrix, find the row where the only 1 inside is target
    matrix.forEach(row => {
        if(row.indexOf(1) == idx){
            coord = row.at(-1) || -1
        }
    })

    return coord

}

const target = 'X'
const xCoord = findSolvedCoordinate(resMatrixX, target)
const yCoord = findSolvedCoordinate(resMatrixY, target)

console.log(`${target} is at ${xCoord},${yCoord}`)