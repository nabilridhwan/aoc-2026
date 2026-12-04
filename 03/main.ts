import fs from 'node:fs';

let grid = fs.readFileSync('input.txt', 'utf8')
    .split("\n")
    .map(n => n.split(''))

// Because it is confirmed that grid has an yPos and xPos
let maxWidth: number = grid[0]!.length
let maxIndex = maxWidth - 1

let squares = 0

// Algo is greedy, goes through every x and y pos and search width expands
for (let searchWidth = 1; searchWidth < maxWidth; searchWidth++) {
    for (let yPos = 0; yPos < maxWidth; yPos++) {
        for (let xPos = 0; xPos < maxWidth; xPos++) {

            if(returnChar(xPos, yPos) !== "#") {continue}

            const isSquare = checkIfSquare(xPos, yPos, searchWidth)
            if (isSquare) squares += 1
            squares += checkRotationIsSquare(xPos, yPos, searchWidth)
        }
    }
}

// In addition to part 1,
// Part 2 has to account for rotation of squares
// The grid below has 6 squares, all rotated off axis
/*
            ..#....
            ....#..
            .#....#
            ...#...
            #....#.
            ..#....
            ....#..
*/

// This is a very greedy solution because at every point, it anchors that point and does a full rotation and count the number of squares in it
function checkRotationIsSquare(xPos: number, yPos: number, searchWidth: number) {
    let numOfSquares = 0;

    // The relationship for each rotation is based on the top left (startPoint) anchored and rotating from the anchor point
    // Top right -> xPos uchanged, yPos +1
    // Bottom left -> xPos -1, yPos unchanged
    // Bottom right -> xPos -1, yPos +1

    // The '1' is represented as a rotation unit. Or how many 'squares' a rotation holds.

    // The upper bound is maxWidth (rotateUnit < maxWidth) because a square can only rotate at a maximum area of the maxWidth of the map
    // The rest of the check is basically the same as checking for squares - check if all 4 points are '#'
    for (let rotateUnit = 1; rotateUnit < maxWidth; rotateUnit++) {

        // Skip out of bounds items
        if(xPos + searchWidth >= maxWidth  || yPos + rotateUnit >= maxWidth || xPos+searchWidth-rotateUnit < 0) {continue;}

        const startPoint = returnChar(xPos, yPos)
        const topRight = returnChar(xPos + searchWidth, yPos + rotateUnit)
        const bottomLeft = returnChar(xPos - rotateUnit, yPos + searchWidth)
        const bottomRight = returnChar(xPos + searchWidth - rotateUnit, yPos + searchWidth + rotateUnit)

        if(startPoint === "#" && topRight === '#' && bottomLeft === '#' && bottomRight === '#') numOfSquares ++
    }

    return numOfSquares
}

/**
 * Takes the position of x and y and calculates the other two points based on searchWidth and checks if all 4 points are squares
 * A square is defined if all 4 points of the square is a '#'
 * @param xPos - position x
 * @param yPos - position y
 * @param searchWidth - searchWidth or otherwise length/height of the square
 * @returns {boolean} - true if it's a square. false if not
 */
function checkIfSquare(xPos: number, yPos: number, searchWidth: number): boolean {

    // Skip out of bounds items (return false)
    if(xPos + searchWidth >= maxWidth || yPos + searchWidth >= maxWidth) {return false;}

    const startPoint = returnChar(xPos, yPos);
    const topRight = returnChar(xPos + searchWidth, yPos)
    const bottomLeft = returnChar(xPos, yPos + searchWidth)
    const bottomRight = returnChar(xPos + searchWidth, yPos + searchWidth)

    return startPoint === "#" && topRight === '#' && bottomLeft === '#' && bottomRight === '#'
}

/**
 * Returns character at position of x (xPos) and y (yPos)
 * @param xPos
 * @param yPos
 * @returns {string} - character at that position. Either '#' or '.'
 */
function returnChar(xPos: number, yPos: number): string {
    if (xPos > maxIndex || yPos > maxIndex) {
        return '.'
    }

    // Because it is confirmed that grid has an yPos and xPos
    return grid[yPos]![xPos]!
}


console.log(squares)
