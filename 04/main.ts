import fs from 'node:fs';

let input = fs.readFileSync('../04/input.txt', 'utf8').split("\n").map(s => s.split(""))

// Splits an array into chunks of size
// Pads extra items with '?'
function splitArrayWithMinN(a, size){
    let masterArr = []
    let lowerBound = Math.floor(a.length / size) * size
    let upperBound = Math.ceil(a.length / size) * size

    for (let i = size; i <= a.length; i += size) {
        const arr = a.slice(i - size, i)
        masterArr.push(arr)
    }

    if(lowerBound === upperBound){
        return masterArr;
    }

    // Handle last
    let inArr= []
    for (let i = lowerBound; i < upperBound; i++) {
        inArr.push(a[i] ?? '?')
    }
    masterArr.push(inArr)

    return masterArr
}

// Check for each 2d array
/*
    Takes a 2d array of characters:
    [a,b,c]
    [?,b,c]
    [a,?,c]
    [a,b,c]

    and checks the column by:
    Pushing in to a new array (basically transforming the matrix from 3x4 to 4x3
    Resulting in:
    [a, ?, a, a]
    [b, b, ?, b]
    [c, c, c, c]

    And takes each of the array and filter out all '?' and creates a set, removing duplicate letters. If there is more than 1 letter left in the set, that means there's a conflict
 */
function checkIfConflict(masterArr: Array<Array<string>>) {
    const maxLen = masterArr.length
    let arr = []
    for (let i = 0; i < masterArr[0].length; i++) {
        let inArr = []
        for (let j = 0; j < maxLen; j++) {
            inArr.push(masterArr[j][i])
        }
        arr.push(inArr)
    }

    let hasConflict = false;
    arr.forEach((a) => {
        if (new Set(a.filter(l => l !== '?')).size > 1) {
            hasConflict = true
        }

    })

    return hasConflict
}


let part1sum = 0
for(let i = 0; i < input.length; i++){
    let line = input[i]
    if(line?.length === 1){
        part1sumsum += 1
        continue;
    }
    for(let searchSize = 1; searchSize <= line?.length; searchSize++){
        let masterArr = splitArrayWithMinN(line, searchSize)
        let hasConflict = checkIfConflict(masterArr)
        if (!hasConflict) {
            part1sum+= searchSize
            break;
        }
    }
}

let part2input = input.flat()
let part2sum = 0
let line = part2input

for (let searchSize = 1; searchSize <= line?.length; searchSize++) {
    let masterArr = splitArrayWithMinN(line, searchSize)
    let hasConflict = checkIfConflict(masterArr)
    if (!hasConflict) {
        part2sum += searchSize
        break;
    }
}

console.log('Part 1: ', part1sum)
console.log('Part 2: ', part2sum)