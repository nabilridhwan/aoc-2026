const grid = [
    "S....",
    ".###.",
    ".####",
    "...#.",
    "...#.",
    "...#.",
    "...#.",
    ".....",
    "....G",
].map(row => row.split(""))

const visitedNodes = new Set();

function addToVisitedNode([x, y]: [number, number]) {
    visitedNodes.add(`${x},${y}`);
}

function isInVisitedNode([x, y]: [number, number]) {
    return visitedNodes.has(`${x},${y}`)
}

addToVisitedNode([0, 0])

function isOutOfBounds(coords: [number, number]) {
    if (coords[0] < 0 || coords[1] < 0) {
        return true;
    }

    if (coords[0] > grid[0]!.length - 1 || coords[1] > grid.length - 1) {
        return true
    }
}

function moveX([x, y]: [number, number], unit: number): [number, number] {
    return [x + unit, y]
}

function moveY([x, y]: [number, number], unit: number): [number, number] {
    return [x, y + unit]
}

function getItemAtPos([x, y]: [number, number]): string {
    return grid[y]![x] as string
}

const nodes: QueueNode[] = []

const queue: QueueNode[] = [
    {coords: [0, 0], prevNode: null}
]

interface QueueNode {
    coords: [number, number],
    prevNode: QueueNode | null
}

while (queue.length > 0) {

    const currentItem = queue[0]!

    // Goal reached
    if (getItemAtPos(currentItem.coords) == 'G') {
        reconstructPath(currentItem)
        break;
    }

    // Move in direction
    const right = moveX(currentItem.coords, 1)
    const left = moveX(currentItem.coords, -1)
    const up = moveY(currentItem.coords, 1)
    const down = moveY(currentItem.coords, -1)

    const collection = [right, left, up, down];

    collection.forEach((coords) => {

            if (!isOutOfBounds(coords) && !isInVisitedNode(coords)) {
                if (getItemAtPos(coords) !== '#') {
                    nodes.push({
                        coords,
                        prevNode: currentItem
                    })
                    queue.push({
                        coords,
                        prevNode: currentItem
                    })
                }


            }

            if (!isOutOfBounds(coords)) {
                addToVisitedNode(coords)
            }
        }
    )

    // Remove first item in the queue
    queue.shift()
}

function reconstructPath(node: QueueNode | null){
    const path = []
    while(node){
        path.push(node)

        node = node.prevNode
    }

    console.log(path.reverse())
}