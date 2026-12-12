import fs from 'node:fs';

let input: Array<string[]> = fs.readFileSync('input.txt', 'utf8')
    .split("\n")
    .map(s => s.split(''))

const height = input.length
const length = input[0]?.length!

interface Node {
    current: string;
    xPos: number,
    yPos: number,
    factor: number;
}


const grid: Node[][] = []
let row = []
for (let y = 0; y < height; y++) {
    let row = []

    for (let x = 0; x < length; x++) {
        const char = getCharAt(x, y)
        let node: Node = {
            current: char,
            xPos: x,
            yPos: y,
            factor: (1 + y + x * 1000)
        }

        // console.log(node)
        row.push(node)
    }

    grid.push(row)
    row = []
}

// // Process the shape grids and correct the letters
const connectsUp = ['|', 'L', 'J'];
const connectsDown = ['|', 'F', '7'];
const connectsLeft = ['-', '7', 'J'];
const connectsRight = ['-', 'F', 'L'];

const shapes = [
    {char: 'F', up: false, down: true, left: false, right: true},
    {char: '7', up: false, down: true, left: true, right: false},
    {char: 'J', up: true, down: false, left: true, right: false},
    {char: 'L', up: true, down: false, left: false, right: true},
    {char: '-', up: false, down: false, left: true, right: true},
    {char: '|', up: true, down: true, left: false, right: false}
];

let changed = true;

while (changed) {
    changed = false;

    for (let row of grid) {
        for (let node of row) {
            if (node.current !== '.') continue;

            const up = getCharAt(node.xPos, node.yPos - 1, true);
            const down = getCharAt(node.xPos, node.yPos + 1, true);
            const left = getCharAt(node.xPos - 1, node.yPos, true);
            const right = getCharAt(node.xPos + 1, node.yPos, true);

            const candidates = shapes.filter(shape =>
                (up === '.' || shape.up === connectsDown.includes(up ?? '')) &&
                (down === '.' || shape.down === connectsUp.includes(down ?? '')) &&
                (left === '.' || shape.left === connectsRight.includes(left ?? '')) &&
                (right === '.' || shape.right === connectsLeft.includes(right ?? ''))
            );

            if (candidates.length === 1) {
                node.current = candidates[0]!.char;
                changed = true;
            }
        }
    }
}


let printTime = 0

for (let row of grid) {
    for (let node of row) {
        printTime += (getBasePrintTime(node.current) ?? 0) * node.factor
    }
}


// console.log(grid.map(g => g.map(n => n.current)))
// console.log(grid);

// Backtracking
const triedChars: Map<string, Set<string>> = new Map()
const currentSearchPos: { x: number, y: number, char: string | undefined } = {x: 0, y: 0, char: 'F'}
const queue = [currentSearchPos]
while (queue.length > 0) {
    const currentItem = queue[queue.length - 1]!

    const {x, y} = currentItem

    const currentChar = getCharAt(x, y, true)

    if (!currentChar) {
        throw new Error(`Cant find character for ${x},${y}`)
    }

    // We are only replacing the ones that are damaged (i.e. '.')
    const isNotDamaged = shapes.map(s => s.char).includes(currentChar)
    // If it's not damaged, move on to the next item
    // Find out what character it is,
    const left = {
        x: x - 1,
        y,
        char: getCharAt(x - 1, y, true)
    }

    const right = {
        x: x + 1,
        y,
        char: getCharAt(x + 1, y, true)
    }

    const down = {
        x,
        y: y + 1,
        char: getCharAt(x, y + 1, true)
    }

    const up = {
        x,
        y: y - 1,
        char: getCharAt(x, y - 1, true)
    }

    if (isNotDamaged) {
        let prev = queue.at(-2)! || queue.at(-1)

        switch (currentChar) {
            // F -> push right and down
            case 'F':

                if(x == 0 && y == 0 && queue.length <= 1){
                    // Corner tile, push only right
                    queue.push(right)
                    break;
                }

                if (prev.x !== right.x) {
                    queue.push(right)
                }

                if (prev.y !== down.y) {
                    queue.push(down);
                }
                break;

            // 7 -> push left and down
            case '7':
                // If it is coming from left, then we don't need to push left
                if (prev.x !== left.x) {
                    queue.push(left)
                }

                if (prev.y !== down.y) {
                    queue.push(down);
                }
                break;

            // J -> push left and up
            case 'J':
                // If it is coming from left, then we don't need to push left
                if (prev.x !== left.x) {
                    queue.push(left)
                }

                if (prev.y !== up.y) {
                    queue.push(up)
                }
                break;

            // L ->push right and up
            case 'L':
                // Check current y, if it is coming from on top, then we dont need to push up
                if (prev.y !== up.y) {
                    queue.push(up)
                }

                // Check current x, if it is coming from the right, then we dont need to push right
                if (prev.x !== right.x) {
                    queue.push(right)
                }
                break;

            case '-':
                // If coming from the left, push right
                if (prev.x == left.x) {
                    queue.push(right)
                }

                // If coming from the right, push left
                if (prev.x == right.x) {
                    queue.push(left)
                }

                break;

            case '|':
                // If coming from top, push bottom
                if (prev.y == up.y) {
                    queue.push(down)
                }

                // If coming from bottom push top
                if (prev.y == down.y) {
                    queue.push(up)
                }

                break;

        }
    } else {
        // If damaged, try to see if it can be traced left and right (F and 7 or -)
        if (left.x >= 0 && right.x <= length) {

        }

        // Or Up and down (L or J)
        if (up.y >= 0) {
            // Can be traced up

        }
    }

}


console.log(printTime)

function getBasePrintTime(char: string) {
    switch (char) {
        case '|':
            return 2
        case '-':
            return 3
        case 'F':
            return 5
        case '7':
            return 7
        case 'L':
            return 11
        case 'J':
            return 13
    }
}

function getCharAt(x: number, y: number, fromGrid = false): string | undefined {
    if (x > length - 1 || y > height - 1 || x < 0 || y < 0) {
        return undefined
    }

    if (fromGrid) {
        return grid[y]![x]?.current
    }

    return input[y]![x]
}