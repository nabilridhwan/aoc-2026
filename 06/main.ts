import fs from 'node:fs';

let input: [string, string[]][] = fs.readFileSync('input.txt', 'utf8')
    .trim()
    .split("\n")
    .map(s => s.split('-'))
    .map(l => [l[0], l[1]!.split(",")]) as [string, string[]][]

const allIds = input.flat(2)
const uniqueIds = [...new Set(allIds)]


class Graph {
    private representation: Record<string, string[]> = {}

    public addVertex(item: string) {
        // check if representation already has it
        if (this.representation[item]) {
        }

        this.representation[item] = []
    }

    public getEdgesOfVertex(item: string): string[] {
        if (!this.representation[item]) {
            this.addVertex(item)
        }

        return this.representation[item] || []
    }

    public addEdges(item1: string, item2: string) {

        if (this.getEdgesOfVertex(item2).indexOf(item1) == -1) {
            // Add the item into the vertex
            this.representation[item2]!.push(item1)
        }

        if (this.getEdgesOfVertex(item1).indexOf(item2) == -1) {
            // Add the item into the vertex
            this.representation[item1]!.push(item2)
        }

    }

    public getRepresentation() {
        return this.representation
    }

    public getNumberOfEdges(item: string) {
        return this.getEdgesOfVertex(item).length
    }

}

let g = new Graph()

allIds.forEach(id => {
    g.addVertex(id)
})

input.forEach(([id, connections]) => {
    // console.log(id, connections)
    for (let connectionId of connections) {
        g.addEdges(id, connectionId)
    }
})

interface QueueNode {
    id: string,
    distance: number
}

let queue: QueueNode[] = []
let visitedIds = new Set();
let distancesMap = new Map<string, number>

// the initial queue is the edges and outers
uniqueIds.forEach(id => {
    const len = g.getNumberOfEdges(id)
    if (len === 2 || len === 3) {
        queue.push({
            id,
            distance: 0
        })
        visitedIds.add(id)
        distancesMap.set(id, 0)
    }
})


while (queue.length > 0) {
    // explore the vertexes
    const currentItem = queue[0]!

    const vertexes = g.getEdgesOfVertex(currentItem.id)

    // For every vertex
    for (let id of vertexes) {
        // If not visited, then add to queue
        if (!visitedIds.has(id)) {
            // If not visited, add distance which is current.distance + 1
            distancesMap.set(id, currentItem.distance + 1)
            visitedIds.add(id)
            queue.push({
                id,
                distance: currentItem.distance + 1
            })
        }

    }

    // dequeue
    queue.shift()
}

let deepestLightId: string | null = null
let highestDist = -1;

for (let [k, v] of distancesMap.entries()) {
    if (v >= highestDist) {
        highestDist = v
        deepestLightId = k
    }
}


console.log('Middle Light ID: ', deepestLightId)

// Part 2
function findDistanceFrom(fromId: string, toId: string) {
    // console.log(fromId)
    queue = [{
        id: fromId,
        distance: 0
    }]
    visitedIds = new Set();
    distancesMap = new Map<string, number>

    if (fromId === toId) {
        return 0
    }

    while (queue.length > 0) {
        // explore the vertexes
        const currentItem = queue[0]!
        const vertexes = g.getEdgesOfVertex(currentItem.id)
        // For every vertex
        for (let id of vertexes) {
            // If not visited, then add to queue
            if (!visitedIds.has(id)) {
                // If not visited, add distance which is current.distance + 1
                distancesMap.set(id, currentItem.distance + 1)
                visitedIds.add(id)
                queue.push({
                    id,
                    distance: currentItem.distance + 1
                })
            }

        }

        // dequeue
        queue.shift()
    }

    return distancesMap.get(toId) || -1
}

// generate Diamond from of size distance and save the coordinates into an array
function generateDiamondPerimeterCoordinates(size: number, startingCoords: [number, number]) {
    // If size is 0, there will never be a diamond perimeter
    if (size === 0) {
        return []
    }
    const [startX, startY] = startingCoords;
    // Exclude 0,0
    const coords: [number, number][] = []
    const topFromStart: [number, number] = [startX, startY - size]
    const bottomFromStart: [number, number] = [startX, startY + size]
    const rightFromStart: [number, number] = [startX + size, startY]
    const leftFromStart: [number, number] = [startX - size, startY]

    for (let i = 1; i < size; i++) {
        const [startXTop, startYTop] = topFromStart;
        const [startXBottom, startYBottom] = bottomFromStart;
        // Top to right
        coords.push([startXTop + i, startYTop + i])
        // Top to left
        coords.push([startXTop - i, startYTop + i])
        // Bottom to right
        coords.push([startXBottom + i, startYBottom - i])
        // Bottom to left
        coords.push([startXBottom - i, startYBottom - i])
    }
    coords.push(topFromStart, bottomFromStart, rightFromStart, leftFromStart)
    return coords
}

/**
 * Uses set to iteratively find an intersection
 * @param diamondPerimeters
 */
function findIntersectionPoints(diamondPerimeters: Array<[number, number]>[]): [number, number][] {
    if (diamondPerimeters.length === 0) {
        return []
    }
    const val = diamondPerimeters.map((perimeters) => {
        return new Set(perimeters.map(([x, y]) => `${x},${y}`))
    })
    let intersection: Set<string> = val[0]!

    // iteratively find intersection using built in Set.prototype.intersection method
    val.forEach(v => {
        intersection = intersection?.intersection(v)
    })
    return [...intersection].map((i) => i.split(",").map(n => parseInt(n, 10))) as [number, number][]
}


/**
 * Helper function to find out if point is already found
 * @param id
 */
function isPointFound(id: string) {
    return Object.prototype.hasOwnProperty.call(knownPoints, id)
}

/**
 * Attempts to locate light id
 * by using known points, finding the distance between id and knownPoints
 * generate a diamond perimeter edge
 * check for intersections,
 * a singular intersection means that the light is found
 * @param id
 */
function locateLight(id: string): {id: string, coords: [number, number]} | undefined {
    if (isPointFound(id)) {
        return undefined
    }

    const diamondPerimeters = []

    // find the distance from the id to the known points
    for (const [knownPointId, [x, y]] of Object.entries(knownPoints)) {
        let distKey = `${knownPointId},${id}`
        let distKeyReversed = `${id},${knownPointId}`
        let dist = -1;

        if (Object.hasOwn(distanceCache, distKey)) {
            dist = distanceCache[distKey]!
        } else if (Object.hasOwn(distanceCache, distKeyReversed)) {
            dist = distanceCache[distKeyReversed]!
        } else {
            dist = findDistanceFrom(id, knownPointId)
            distanceCache[distKey] = dist
            distanceCache[distKeyReversed] = dist
        }

        let diamondCacheKey = `${dist},${x},${y}`
        let diamondPerimeterCoords = []
        if (diamondCache[diamondCacheKey]) {
            diamondPerimeterCoords = diamondCache[diamondCacheKey]
        } else {
            diamondPerimeterCoords = generateDiamondPerimeterCoordinates(dist, [x, y])
            diamondCache[diamondCacheKey] = diamondPerimeterCoords as [number, number][]
        }

        diamondPerimeters.push(diamondPerimeterCoords)
    }

    const intersectionPoints = findIntersectionPoints(diamondPerimeters)

    // If there is exactly 1 candidate, this mean that we have found a coordinate for the id
    if (intersectionPoints.length === 1) {
        const [x, y] = intersectionPoints[0]!
        const coords = [x, y] as [number, number]

        if (!isPointFound(id)) {
            return {
                id,
                coords
            }
        }
    }
}

const knownPoints: Record<string, [number, number]> = {
    '1': [47, 30],
    '2': [29, 59],
    '3': [56, 35]
}
let knownPointsLength = 3
let madeProgress = true
let distanceCache: Record<string, number> = {}
let diamondCache : Record<string, [number, number][]>= {}
let targetId = '2026'

// While 2026 is not found and there is progress defined as if there is new lights found
while (!isPointFound(targetId) && madeProgress) {
    madeProgress = false

    // Go through every uniqueIds that we know
    for (let id of uniqueIds) {

        // Attempt to find the location of light
        const light = locateLight(id)
        if (!!light) {

            // If light coordinate exist, immediately try to locate 2026 because the knownPoints is updated
            knownPoints[light.id] = light.coords as [number, number]
            knownPointsLength++
            madeProgress = true

            // If 2026 is found, add to knownPoints and break the loop
            const is2026Found = locateLight(targetId)
            if (is2026Found) {
                knownPoints[is2026Found.id] = is2026Found.coords
                knownPointsLength++
                break;
            }
        }
    }
}


console.log('2026 coords: ', knownPoints[targetId])