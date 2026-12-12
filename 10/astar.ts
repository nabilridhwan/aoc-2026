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
    botNumber: number;
    prevCoords: Coordinate
    coords: Coordinate,
    distance: number,
    mDist: number;
    fAmt: number;
}

let queue: QueueNode[] = startCoords.map(((coords, index) => ({
    botNumber: index,
    coords,
    prevCoords: undefined,
    distance: 0,
    mDist: calculateMDistance(coords, endCoords[index]),
    fAmt: 0 + calculateMDistance(coords, endCoords[index])
})))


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

const path = [];
const discovered: Map<string, QueueNode> = new Map()

while (queue.length > 0) {

    let idx = getLowestFnIndexForQueue(queue)

    const currentItem = queue[idx]
    const {coords: [x, y]} = currentItem

    if (discovered.has(`${x},${y}`)) {
        // if g(n) is lower, overwrite
        const item = discovered.get(`${x},${y}`)
        if (currentItem?.distance < item?.distance) {
            discovered.set(`${x},${y}`, currentItem)
        }
    } else {
        discovered.set(`${x},${y}`, currentItem)
    }

    // Dequeue current item from queue
    queue.splice(idx, 1)


    // Explore top bottom left right
    const currentChar = getCharAt(x, y)
    const top = getCharAt(x, y - 1)
    const bottom = getCharAt(x, y + 1)
    const left = getCharAt(x - 1, y)
    const right = getCharAt(x + 1, y)

    if (currentChar === 'S') {
        let currentCoords = currentItem

        while (currentCoords?.prevCoords) {
            let [x, y] = currentCoords?.prevCoords
            path.push(currentCoords)

            // Get item from discovered and extract the prevCoords and set it to currentCoords
            const item = discovered.get(`${x},${y}`)
            currentCoords = item
        }

    }

    const [endX, endY] = endCoords[currentItem?.botNumber]

    const mDistCollection: QueueNode[] = []

    if (top && top !== '#') {
        // Calculate manhattan distance
        const [topX, topY] = [x, y - 1]
        const mDist = Math.abs(topX - endX) + Math.abs(topY - endY);
        mDistCollection.push({
            botNumber: currentItem?.botNumber,
            coords: [x, y - 1],
            prevCoords: currentItem?.coords,
            mDist,
            distance: currentItem.distance + 1,
            fAmt: mDist + currentItem.distance + 1
        })
        // console.log('top mDist: ', mDist)
    }

    if (bottom && bottom !== '#') {
        const [bottomX, bottomY] = [x, y + 1]
        const mDist = Math.abs(bottomX - endX) + Math.abs(bottomY - endY);
        mDistCollection.push({
            botNumber: currentItem?.botNumber,
            coords: [x, y + 1],
            prevCoords: currentItem?.coords,
            mDist,
            distance: currentItem.distance + 1,
            fAmt: mDist + currentItem.distance + 1
        })
        // console.log('bottom mDist: ', mDist)
    }

    if (left && left !== '#') {
        const [leftX, leftY] = [x - 1, y]
        const mDist = Math.abs(leftX - endX) + Math.abs(leftY - endY);
        mDistCollection.push({
            botNumber: currentItem?.botNumber,
            coords: [x - 1, y],
            prevCoords: currentItem?.coords,
            mDist,
            distance: currentItem.distance + 1,
            fAmt: mDist + currentItem.distance + 1
        })
        // console.log('left mDist: ', mDist)
    }

    if (right && right !== '#') {
        const [rightX, rightY] = [x + 1, y]
        const mDist = Math.abs(rightX - endX) + Math.abs(rightY - endY);
        mDistCollection.push({
            botNumber: currentItem?.botNumber,
            coords: [x + 1, y],
            prevCoords: currentItem?.coords,
            mDist,
            distance: currentItem.distance + 1,
            fAmt: mDist + currentItem.distance + 1
        })
        // console.log('right mDist: ', mDist)
    }

    mDistCollection.forEach(item => {
        // Only push undiscovered items
        if (!discovered.has(`${item.coords[0]},${item.coords[1]}`)) {
            queue.push(item)
        }
    })

}

console.log(path)
console.log(path.length)
