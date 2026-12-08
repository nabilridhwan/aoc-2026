let seed = "kjfvqbtp"

// const passwordStart = 1506 // Part 1
const passwordStart = 1506 + 100000000000000 // Part 2
const passwordLength = 16
// let currentStep = 0
// let startIndex = 0
// do {
//     currentStep++
//     const copiedCharacters = seed.slice(startIndex, startIndex + currentStep)
//     const reversed = copiedCharacters.split('').reverse().join('')
//     seed = `${seed}${reversed}`
//     startIndex++
//         // console.log(passwordStart+passwordLength - seed.length)
// } while (seed.length < passwordStart+passwordLength)
// // console.log(seed)
// const part1 = seed.slice(passwordStart - 1, passwordStart-1 + passwordLength)
// console.log(`Part 1: ${part1}`)

function strLen(iteration: number) {
    return 8 + ((iteration * (iteration + 1)) / 2)
}

function constantIndexSum(iteration: number) {
    return (iteration ** 2 + (3 * iteration) + 12) / 2
}

function findTargetIndex(index: number){
    let i = index;
    while(i >= 8){
        const iteration = findIterationOfIndex(i)
        i = constantIndexSum(iteration) - i
    }


    return i;
}

function findIterationOfIndex(index: number){
    // Quadratic eqn
    return Math.ceil((-1 + Math.sqrt(1 + 8 * (index - 7))) / 2)
}

// The whole idea is that given an index of like 100000, you can backtrack the index to one of the 8 characters by doing some math
let str = ""
let currIndex = passwordStart-1
while(str.length <  passwordLength){
    let targetIndex = findTargetIndex(currIndex)
    const charAt = seed.at(targetIndex)
    str += charAt
    currIndex++
}

console.log('Password: ', str)