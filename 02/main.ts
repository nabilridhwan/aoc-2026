import fs from 'node:fs';

let instructions = fs.readFileSync('input.txt', 'utf8').split("") as PathScoreKey[]
let pathScores = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5
}

type PathScoreKey = keyof typeof pathScores

/**
 * Rearranges instructions to maximize the scores (Part 2).
 * It does this by:
 * - Extracting the unique letters of the instructions
 * - Sort the unique letters with the least scoring front and most scoring back (i.e. r -> v)
 * @param instructions
 */
function rearrangeInstructions(instructions: PathScoreKey[]): PathScoreKey[] {
    let uniqueLetters = [...new Set(instructions)]
    const letterCount: Record<string, number> = {};
    let newInstructions: PathScoreKey[] = [];
    uniqueLetters.sort((a, b) => pathScores[a as PathScoreKey] - pathScores[b as PathScoreKey])
    instructions.forEach(letter => {
        letterCount[letter] = (letterCount[letter] || 0) + 1;
    })
    while (uniqueLetters.length > 0) {
        let lastInstruction = newInstructions[newInstructions.length - 1] || uniqueLetters[0]
        let letter: PathScoreKey | null = null
        if (lastInstruction == uniqueLetters[0]) {
            letter = uniqueLetters[0] as PathScoreKey
        } else {
            let j = uniqueLetters.length - 1;
            letter = uniqueLetters[j] as PathScoreKey
        }
        newInstructions = [...newInstructions, ...new Array(letterCount[letter]).fill(letter)]
        uniqueLetters.splice(uniqueLetters.indexOf(letter), 1)
    }
    return newInstructions
}
function calculateDistance(instructions: PathScoreKey[]) : number {
    let distance = 0;
    let i = 0
    while (i < instructions.length) {
        // instructions[i] will always exist, otherwise, this loop wont run
        let currentChar: keyof typeof pathScores = instructions[i]!
        if (i == 0) {
            if (currentChar == 'r') {
                distance += 6
                i++
                continue;
            }
            distance += pathScores[currentChar];
            i++
            continue;
        }

        // At this point, i > 0
        let prevChar: keyof typeof pathScores = instructions[i - 1]!
        if (currentChar == prevChar) {
            distance += 6;
            i++
            continue;
        }
        if (pathScores[currentChar] - pathScores[prevChar] > 0) {
            distance += pathScores[currentChar] - pathScores[prevChar];
            i++
        } else {
            distance += (5-pathScores[prevChar]) + pathScores[currentChar] + 1
            i++
        }
    }
    return distance
}
const distance = calculateDistance(rearrangeInstructions(instructions))
console.log('distance: ', distance)