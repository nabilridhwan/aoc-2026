import fs from 'node:fs';
import processSingularInstruction from "./utils/processSingularInstruction.ts";
import cumulativeCartesianProduct from "./utils/cumulativeCartesianProduct.ts";

let input = fs.readFileSync('input.txt', 'utf8').trim().split(" ")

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
