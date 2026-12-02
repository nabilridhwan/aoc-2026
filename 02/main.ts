import fs from 'node:fs';

const _instructions = fs.readFileSync('input.txt', 'utf8').split("")

// Copy instructions object
let instructions = [..._instructions]

let distance = 0;

let pathScores = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5
}

type PathScoreKey = keyof typeof pathScores


function rearrangeInstructions() {

// Greedy instruction rearrangement algorithm
// Returns an array of rearranged instructions

// Extract all unique letters from the instructions
// Count the occurrences of each letter

// Prioritize 'r'
// If 'r' exists among the unique letters:
// Append all occurrences of 'r' to newInstructions
// Remove 'r' from uniqueLetters

// While uniqueLetters is not empty:
// Get the last appended instruction
//
// For each remaining unique letter:
// Calculate the forward circular distance
// from the last instruction to the letter
// Keep track of the maximum distance
// and its corresponding letter
//
// Append all occurrences of the selected letter
// Remove the selected letter from uniqueLetters

// Return the rearranged instructions

// So if we follow the algo for [vrvbvg]

// Unique: rvbg
// New instructions [r]
// Remaining unique: [vbg]

// Compare [vbg] score against last instruction: [r]
// r->v = 5
// r->b = 4
// r->g = 3

// V is the highest...
// New instructions [rvvv]
// Remaining unique [bg]

// Compare [bg] score against last instruction [v]
// v->b = 5
// v->g = 4

// b is the highest...
// New instruction [rvvvb]
// Remaining unique [g]

// Compare [g] score against last instruction [b]
// b->g = 5
// New instrruction [rvvvbg]
// Remanining unique []

// Instructions sorted
    let uniqueLetters = [...new Set(instructions)]
    const letterCount: Record<string, number> = {};
    let newInstructions: PathScoreKey[] = [];

    instructions.forEach(letter => {
        letterCount[letter] = letterCount[letter] ? letterCount[letter] += 1 : 1
    })

    if (uniqueLetters.includes('r')) {
        const arrToPush: PathScoreKey[] = new Array(letterCount['r']).fill('r')

        newInstructions = [...newInstructions, ...arrToPush]

        letterCount['r'] -= letterCount['r']

        const spliceIndex = uniqueLetters.indexOf('r')
        uniqueLetters.splice(spliceIndex, 1)
    }


    while (uniqueLetters.length > 0) {
        let lastInstruction = newInstructions[newInstructions.length - 1]
        let highestScore = -1;
        let letter: string | null = null
        for (let j = 0; j < uniqueLetters.length; j++) {
            const char = uniqueLetters[j] as PathScoreKey

            let dist = -1;

            const diff = pathScores[char] - pathScores[lastInstruction]

            if (pathScores[char] - pathScores[lastInstruction] > 0) {
                dist = diff
            } else {
                const tillEnd = 5 - pathScores[lastInstruction]
                dist = tillEnd + pathScores[char] + 1
            }


            if (dist > highestScore) {
                highestScore = dist
                letter = char
            }
        }

        if (letter && letter !== lastInstruction) {
            // Add to newInstructions the new letter and remove it
            const arrToPush: PathScoreKey[] = new Array(letterCount[letter]).fill(letter)
            newInstructions = [...newInstructions, ...arrToPush]
            letterCount[letter] -= letterCount[letter]

            const spliceIndex = uniqueLetters.indexOf(letter)
            uniqueLetters.splice(spliceIndex, 1)
        }

    }

    return newInstructions


}

instructions = rearrangeInstructions()


let i = 0
while (i < instructions.length) {

    // Check the distances
    let reportedDistance = 0;
    let highestDistance = 0;
    let indexForHighestDistance = -1;
    let currentChar: keyof typeof pathScores = instructions[i]

    // If the first char is r, then go one whole loop
    if (i == 0) {

        // If the current char is 'r', do a whole loop
        if (currentChar == 'r') {
            reportedDistance = 6
            distance += reportedDistance
            i++
            continue;
        }

        reportedDistance = pathScores[currentChar]
        distance += reportedDistance;
        i++
        continue;
    }

    let prevChar: keyof typeof pathScores = instructions[i - 1]

    // If current char is the same as prev,
    // Iterate one whole round which is 6
    if (currentChar == prevChar) {
        reportedDistance = 6;
        distance += reportedDistance;
        i++
        continue;
    }

    // If the distance between currentChar and prevChar is > 0
    // Meaning that the currentChar is after prevChar
    // Then just add their differences
    if (pathScores[currentChar] - pathScores[prevChar] > 0) {
        reportedDistance = pathScores[currentChar] - pathScores[prevChar]
        distance += reportedDistance;
        i++
    } else {
        // Otherwise
        // Meaning that currentChar is behind prevChar and we'll have to go the whole loop
        // Take for example b -> y
        // it takes 4 distance: v, r, o, y
        // Get the distance between b to end (v) which is 1 move
        // Now the pointer resets at r, find the distance between r -> y which is score of y + 1
        const tillEnd = 5 - pathScores[prevChar]
        reportedDistance = tillEnd + pathScores[currentChar] + 1
        distance += reportedDistance;
        i++
    }

}


console.log('distance: ', distance)