import fs from 'node:fs';

let input = fs.readFileSync('../04/input.txt', 'utf8').split("\n").map(s => s.split(""))

// Splits an array into chunks of size
// Pads extra items with '?'
/**
 *
 * Splits a 1D array of into chunks of size n. Turning it into a 2D array and pads remaining item with `pad`
 * @example
 * // Given – array: [1,2,3,4,5], n: 2, pad: '?'
 * output: [
 *     [1,2],
 *     [3,4],
 *     [5,'?']
 * ]
 * @param {Array<T>} a - Array to split
 * @param {number} n - Number of times to split
 * @param {T} pad - The padding for empty items
 */
function splitArrayWithMinN<T>(a: Array<T>, n: number, pad: T) {
    let masterArr = []
    let lowerBound = Math.floor(a.length / n) * n
    let upperBound = Math.ceil(a.length / n) * n

    for (let i = n; i <= a.length; i += n) {
        const arr = a.slice(i - n, i)
        masterArr.push(arr)
    }

    if (lowerBound === upperBound) {
        return masterArr;
    }

    // Handle last
    let inArr = []
    for (let i = lowerBound; i < upperBound; i++) {
        inArr.push(a[i] ?? pad)
    }
    masterArr.push(inArr)

    return masterArr
}

/**
 * Check each 2d array and check the columns if there is
 *  Takes a 2d array of characters:
 *     [
 *         [a,b,c],
 *         [?,b,c],
 *         [a,?,c],
 *         [a,b,c],
 *     ]
 *
 *     and checks the column by:
 *     comparing if the previous letter checked is not the current letter (excludes check for '?')
 *     @example
 *     checks a,a,a then b,b,b and then c,c,c,c
 *     if any of them breaks the previousLetter rule, it returns false and breaks entirely
 * @param masterArr
 */
function checkIfConflict(masterArr: Array<Array<string>>) {
    // If masterArr is empty or if there is no first row, then there is automatically no conflicts
    if (masterArr.length === 0 || !masterArr[0]) {
        return false
    }

    const maxLen = masterArr[0].length
    for (let j = 0; j < maxLen; j++) {
        let prevLetter = masterArr[0][j]
        for (let i = 0; i < masterArr.length; i++) {
            if(masterArr[i] && masterArr[i]![j] !== '?'){
                if(prevLetter !== '?' && masterArr[i]![j] !== prevLetter){
                    return true;
                }
                prevLetter = masterArr[i]![j]
            }
        }
    }
    return false
}


let part1sum = 0
for (let i = 0; i < input.length; i++) {
    let line = input[i]
    // Edge case
    if (!line) {
        continue;
    }

    // If the line has only 1 character, then the min instruction is just 1
    if (line?.length === 1) {
        part1sum += 1
        continue;
    }
    for (let searchSize = 1; searchSize <= line?.length; searchSize++) {
        let masterArr = splitArrayWithMinN(line, searchSize, '?')
        let hasConflict = checkIfConflict(masterArr)
        if (!hasConflict) {
            part1sum += searchSize
            break;
        }
    }
}

let part2input = input.flat()
let part2sum = 0
let line = part2input

for (let searchSize = 1; searchSize <= line?.length; searchSize++) {
    let masterArr = splitArrayWithMinN(line, searchSize, '?')
    let hasConflict = checkIfConflict(masterArr)
    if (!hasConflict) {
        part2sum += searchSize
        break;
    }
}

console.log('Part 1: ', part1sum)
console.log('Part 2: ', part2sum)