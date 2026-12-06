export default function processSingularInstruction(number: number, instruction: string) {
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
