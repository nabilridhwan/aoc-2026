import fs from 'node:fs';
let input = fs.readFileSync('input.txt', 'utf8').trim().split(" ")
import processSingularInstruction from './utils/processSingularInstruction.ts'


interface QueueNode {
    number: number,
    distance: number
}
let queue : QueueNode[] = [{
    number:0,
    distance:0
}]
let uniqueNumbers : Set<number> = new Set()
uniqueNumbers.add(0)

while(queue.length > 0){

    const currentItem = queue[0]!

    // Part 1
    // Stop when max 3 button presses
    if(currentItem.distance === 3){
        break;
    }

    for(let instruction of input){
        const newNum = processSingularInstruction(currentItem.number, instruction)

        if(!uniqueNumbers.has(newNum) && newNum <= 9999){
            queue.push({
                number: newNum,
                distance: currentItem.distance + 1
            })
        }

        uniqueNumbers.add(newNum)
    }

    queue.shift()

}


console.log(
    'Part 1: ',
    [...uniqueNumbers].reduce((prev: number, curr: number) => prev += curr, 0)
)

