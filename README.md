# Advent of Code 2026
https://adventofcode.com/2026

All solutions attempted in `TypeScript` because I love the pain and suffering of using most of my time fighting against the types in TypeScript than devising my own algorithms and solutions.

But also because I love TypeScript!!!

One fine example is for Day 2 when the compiler is screaming at me that the array `pathScores` can't be indexed by `any`. Hence, I created a custom type:

```ts
// "r" | "o" | "y" | "g" | "b" | "v"
type PathScoreKey = keyof typeof pathScores

// Usage:
const char: "r" | "o" | "y" | "g" | "b" | "v" = uniqueLetters[j] as PathScoreKey
```

So that the compiler can shut up. I also made it a point that all my solutions does not have any `undefined` type. It's all either defined clearly or inferred.