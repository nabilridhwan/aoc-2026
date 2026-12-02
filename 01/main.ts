import fs from 'node:fs';
const input = fs.readFileSync('input.txt', 'utf8').split("\n")

// Keep a record for how many times each number appear
let freq: Record<string, number> = {}

// Accumulate them
input.forEach(item => {
    console.log(item)
    freq[item] = (freq[item] || 0) + 1
})

// Sort them
const sorted = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])


// Part 1
console.log(sorted.slice(0,3).reduce((acc, [key, value]) =>  acc*=parseInt(key, 10),1))

// Part 2
console.log(sorted.slice(sorted.length-3, sorted.length).reduce((acc, [key, value]) =>  acc*=parseInt(key, 10),1))
