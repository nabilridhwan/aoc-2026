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


// e.g.
// Check for each 2d array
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
    for(let searchSize = 1; searchSize < line?.length*2; searchSize++){
        let masterArr = splitArrayWithMinN(line, searchSize)
        let hasConflict = checkIfConflict(masterArr)
        if (!hasConflict) {
            part1sum+= searchSize
            break;
        }
    }
}

let part2input =input.flat()
let part2sum = 0
let line = part2input
if (line?.length === 1) {
    part2sum += 1
}

for (let searchSize = 1; searchSize < line?.length * 2; searchSize++) {
    let masterArr = splitArrayWithMinN(line, searchSize)
    let hasConflict = checkIfConflict(masterArr)
    if (!hasConflict) {
        part2sum += searchSize
        break;
    }
}

console.log('Part 1: ', part1sum)
console.log('Part 2: ', part2sum)