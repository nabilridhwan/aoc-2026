// Self implementation of A* algorithm

import fs from "node:fs";

let input: Array<string[]> = fs.readFileSync('input.txt', 'utf8')
    .split("\n")
    .map(s => s.split(''))

// console.log(input)
const width = input[0]!.length;
const height = input.length

// Represents x and y coordinates
type Coordinate = [number, number]

let startCoords: Coordinate[] = findCoordsOfChar('@')
let endCoords: Coordinate[] = findCoordsOfChar('S')

function findCoordsOfChar(targetChar: string): Coordinate[] | undefined {
    // Find the startChar and endChar coords
    // const coords = []
    for (const [y, line] of input.entries()) {
        console.log(line.join(""), y)
        const res: Coordinate[] = [...line.join("").matchAll(targetChar)].map(i => [i.index, y])
        if (res.length === 0) {
            continue;
        }
        console.log(res)
        return res
        // for (const [x, char] of line.entries()) {
        //     if (char === targetChar) {
        //         return [x, y]
        //     }
        // }
    }
}


function getCharAt(x: number, y: number): string | undefined {
    // console.log(y, height)
    // console.log(x, width)
    if (y >= height || y < 0 || x >= width || x < 0) {
        return undefined;
    }

    return input[y][x];
}

// Queue is FIFO
interface QueueNode {
    prevCoords: (Coordinate | undefined)[]
    coords: Coordinate[],
    distance: number,
    mDist: number;
    fAmt: number;
}

// The starting QueueNode represent the states of all robots
let queue: QueueNode[] =
    [
        {
            coords: startCoords,
            prevCoords: Array(startCoords.length).fill(undefined),
            distance: 0,
            mDist: Math.max(...startCoords.map((c, index) => calculateMDistance(c, endCoords[index]))),
            fAmt: 0 + Math.max(...startCoords.map((c, index) => calculateMDistance(c, endCoords[index])))


        }
    ]

console.log(queue)

// Traverse through queue
// g(n) is exact distance from start (g)
// h(n) is Manhattan distance to end (h)
// f(n) is g(n) + h(n) -> lowest f(n) gets dequeued first (i.e. explored first)
function calculateMDistance(currentCoords: Coordinate, endCoords: Coordinate) {
    const [currentX, currentY] = currentCoords
    const [endX, endY] = endCoords
    return Math.abs(currentX - endX) + Math.abs(currentY - endY);
}

function getLowestFnIndexForQueue(queue: QueueNode[]): number {
    let minMDist = 9999999;
    let idx = -1;
    queue.forEach((item, i) => {
        if (item.fAmt < minMDist) {
            minMDist = item.fAmt;
            idx = i
        }
    })

    return idx
}

function findItemInQueueFromCoords([targetX, targetY]: Coordinate) {
    let item = queue.find(({coords: [x, y]}) => {
        return x == targetX && y == targetY
    })

    return item
}

function calculateMazeDistances(shelter: Coordinate): Map<string, number> {
    const distances = new Map<string, number>()
    const queue: Coordinate[] = [shelter]

    distances.set(shelter.join(','), 0)

    let head = 0

    while (head < queue.length) {
        const [x, y] = queue[head++]
        const distance = distances.get(`${x},${y}`)!

        const neighbours: Coordinate[] = [
            [x, y - 1],
            [x, y + 1],
            [x - 1, y],
            [x + 1, y]
        ]

        for (const [nx, ny] of neighbours) {
            const char = getCharAt(nx, ny)
            const key = `${nx},${ny}`

            if (!char || char === '#' || distances.has(key)) {
                continue
            }

            distances.set(key, distance + 1)
            queue.push([nx, ny])
        }
    }

    return distances
}

const distanceMaps = endCoords.map(
    shelter => calculateMazeDistances(shelter)
)

function calculateHeuristic(coords: Coordinate[]): number {
    return Math.max(
        ...coords.map(([x, y], index) =>
            distanceMaps[index].get(`${x},${y}`) ?? Infinity
        )
    )
}

const discovered: Map<string, QueueNode> = new Map()
let totalInstructions: number = 0;

while (queue.length > 0) {

    let idx = getLowestFnIndexForQueue(queue)

    const currentItem = queue[idx]
    const {coords} = currentItem


    const upCoords: Coordinate[] = []
    const downCoords: Coordinate[] = []
    const leftCoords: Coordinate[] = []
    const rightCoords: Coordinate[] = []


    const key = currentItem?.coords.map(([x, y]) => `${x},${y}`).join(';')
    if (discovered.has(key)) {
        const item = discovered.get(key)!

        if (currentItem.distance < item.distance) {
            discovered.set(key, currentItem)
        } else {
            queue.splice(idx, 1)
            continue
        }
    } else {
        discovered.set(key, currentItem)
    }


    const isAllRobotAtShelter = currentItem?.coords.every(([x, y]) => getCharAt(x, y) === 'S')

    if (isAllRobotAtShelter) {
        let currentCoords = currentItem
        totalInstructions += currentCoords?.distance
        break;

        // while (currentCoords?.prevCoords) {
        //     let [x, y] = currentCoords?.prevCoords
        //     path.push(currentCoords)
        //
        //     // Get item from discovered and extract the prevCoords and set it to currentCoords
        //     const item = discovered.get(`${x},${y}`)
        //     currentCoords = item
        // }

    }

    for (let [x, y] of coords) {


        // Explore top bottom left right
        const currentChar = getCharAt(x, y)
        const top = getCharAt(x, y - 1)
        const bottom = getCharAt(x, y + 1)
        const left = getCharAt(x - 1, y)
        const right = getCharAt(x + 1, y)


        if (!top || top == '#') {
            // collect original coordinates
            upCoords.push([x, y])
        } else {
            const [topX, topY] = [x, y - 1]
            upCoords.push([topX, topY])
            // const mDist = Math.abs(topX - endX) + Math.abs(topY - endY);
            // mDistCollection.push({
            //     botNumber: currentItem?.botNumber,
            //     coords: [x, y - 1],
            //     prevCoords: currentItem?.coords,
            //     mDist,
            //     distance: currentItem.distance + 1,
            //     fAmt: mDist + currentItem.distance + 1
            // })
            // console.log('top mDist: ', mDist)
        }

        if (!bottom || bottom == '#') {
            downCoords.push([x, y])
        } else {
            downCoords.push([x, y + 1])
        }

        if (!left || left == '#') {
            leftCoords.push([x, y])
        } else {
            leftCoords.push([x - 1, y])
        }

        if (!right || right == '#') {
            rightCoords.push([x, y])
        } else {
            rightCoords.push([x + 1, y])

        }

        // mDistCollection.forEach(item => {
        //     // Only push undiscovered items
        //     if (!discovered.has(`${item.coords[0]},${item.coords[1]}`)) {
        //         queue.push(item)
        //     }
        // })

    }
    // push new queueNodes
    let up: QueueNode = {
        coords: upCoords,
        prevCoords: currentItem?.coords,
        distance: currentItem?.distance + 1,
        mDist: calculateHeuristic(upCoords),
        fAmt: currentItem?.distance + 1 + calculateHeuristic(upCoords)
    }

    const upKey = up.coords.map(([x, y]) => `${x},${y}`).join(";")
    if (!discovered.has(upKey)) {
        queue.push(up)
    }

    let down: QueueNode = {
        coords: downCoords,
        prevCoords: currentItem?.coords,
        distance: currentItem?.distance + 1,
        mDist: calculateHeuristic(downCoords),
        fAmt: currentItem?.distance + 1 + calculateHeuristic(downCoords)
    }


    const downKey = down.coords.map(([x, y]) => `${x},${y}`).join(";")
    if (!discovered.has(downKey)) {
        queue.push(down)
    }


    let right: QueueNode = {
        coords: rightCoords,
        prevCoords: currentItem?.coords,
        distance: currentItem?.distance + 1,
        mDist: calculateHeuristic(rightCoords),
        fAmt: currentItem?.distance + 1 + calculateHeuristic(rightCoords)
    }


    const rightKey = right.coords.map(([x, y]) => `${x},${y}`).join(";")
    if (!discovered.has(rightKey)) {
        queue.push(right)
    }

    let left: QueueNode = {
        coords: leftCoords,
        prevCoords: currentItem?.coords,
        distance: currentItem?.distance + 1,
        mDist: calculateHeuristic(leftCoords),
        fAmt: currentItem?.distance + 1 + calculateHeuristic(leftCoords)
    }


    const leftKey = left.coords.map(([x, y]) => `${x},${y}`).join(";")
    if (!discovered.has(leftKey)) {
        queue.push(left)
    }


    //
    //     // Only push undiscovered items
    //     if (!discovered.has(`${item.coords[0]},${item.coords[1]}`)) {
    //         queue.push(item)
    //     }
    // })

    console.log({
        queued: queue.length,
        discovered: discovered.size,
        g: currentItem.distance,
        h: currentItem.mDist,
        f: currentItem.fAmt
    })

    // Dequeue current item from queue
    queue.splice(idx, 1)

}

console.log(totalInstructions)
