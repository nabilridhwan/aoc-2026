import fs from 'node:fs';

let input = fs.readFileSync('input.txt', 'utf8').trim().split(" ")

/**
 * Gives a cartesian product of arr and size recursively.
 * A union of cartesian product from 1 to n
 * @param array
 * @param n
 */
function cumulativeCartesianProduct(array: Array<string>, n: number): string[][] {
    if (n <= 1) {
        return array.map(a => [a])
    }

    const a: string[][] = cumulativeCartesianProduct(array, n - 1)

    const newArr: string[][] = [];
    // The reason for the skipIndex is because the function already concats sequences from n=1 and n=2
    // When n=3, it loops through the whole n=1 and n=2 array.
    // So we skip the index by using geometric summation series formula to find what is the index when n=3
    const skipIndex = (array.length * (1 - array.length ** (n - 2))) / (1 - array.length)
    for (let i = 0; i < array.length; i++) {
        for (let j = skipIndex; j < a.length; j++) {
            const firstElem = array[i]!
            const secondElem = a[j]!
            const p = [firstElem, secondElem].flat()
            newArr.push(p)
        }
    }
    return a.concat(newArr)
}


function processInstructions<T extends string>(instructions: T[][]) {
    let nums: Set<number> = new Set()
    for (let line of instructions) {
        let num = 0
        for (let instruction of line) {
            num = processSingularInstruction(num, instruction)
        }

        nums.add(num)
    }

    let sum = 0
    nums.forEach((n: number) => sum += n)
    return sum
}

function processSingularInstruction(number: number, instruction: string) {
    // Remove the front and end brackets first
    instruction = instruction.slice(1, -1)

    if (instruction === 'oct') {
        // Return number as octal
        return parseInt(number.toString(8))
    }

    if (instruction === 'bksp') {
        if (number < 10) {
            return 0
        }
        // Slice the number and parse back as int
        return parseInt(number.toString(10).slice(0, -1), 10)
    }

    // If instruction length === 1, it is confirm append to number
    if (instruction.length === 1) {
        if (number === 0) {
            return parseInt(instruction)
        }

        // Convert to string, concat and return as number
        return parseInt(number + '' + instruction, 10)
    }

    // Confirm multiply or divide scenario
    if (instruction.length === 2) {
        if (instruction[0] === '*') {
            return (number * parseInt(instruction[1]!, 10))
        }

        return Math.floor(number / parseInt(instruction[1]!, 10))

    }

    // If instruction length is 4, its a confirm A->B
    if (instruction.length === 4) {
        // Take first and last character as your A and B
        const A = instruction.slice(0, 1)
        const B = instruction.slice(3, 4)

        // Change every A to B for the number
        const str = number.toString(10).replaceAll(A, B)
        return parseInt(str, 10)
    }

    throw new Error("Unknown instruction")
}


const instructionSequences = cumulativeCartesianProduct(input, 3)
// Part 1
console.log('Part 1: ', processInstructions(instructionSequences))

// Part 2
// Main idea is to traverse through a graph
// E.g. start from 0, try every instruction on 0 and see where you end up
// From that number, try every single instruction again and so on...
// We keep track of this 'number' in a BFS queue (FIFO)
let queue = [0]
let discoveredNumbers: Set<number> = new Set()
discoveredNumbers.add(0)

while (queue.length > 0) {
    // Process the first item in the queue (currentNum)
    let currentNum = queue[0]!

    // Take currentNum and process every single possible instruction on it,
    for (let instruction of input) {
        let num = processSingularInstruction(currentNum, instruction)
        // If the number DONT exists in the set, add it to the queue
        if (!discoveredNumbers.has(num) && num <= 9999) {
            discoveredNumbers.add(num)
            queue.push(num)
        }
    }

    // Remove the first item in the queue
    queue.shift()
}


let sum = 0;
[...discoveredNumbers].forEach(n => sum += n)
console.log("Part 2: ", sum)
