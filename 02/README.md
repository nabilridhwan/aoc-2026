# Day 2

The sequence is mapped into a object as shown below

```ts
let pathScores = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5
}
```

## Part 1

Main idea is to do circular distance calculation.
It goes through the whole instruction one by one and branches into 4 cases:
-   If currentChar is first item
    -   If it is r
        -  Add a whole circular loop (dist += 6)
    -   Otherwise,
        -  Just add the score of the char
-   If currentChar is the same as last instruction
    -  Add a whole circular loop (dist += 6)
- If the distance between currentChar and last instruction is less than 0,
    -  That means that currentChar comes after last instruction (e.g. r -> v). So just add their differences
- Otherwise:
    -  That means that the currentChar comes before last instruction, we have to do a whole loop (e.g. b -> o)
    - So, take the distance between b to last item (v) (5-4)
    - Then find the distance between first item (r) to target (o) (r->0 = 1)
    - Add both together


## Part 2
Went through several iterations but this is the final idea:
- Take the letters of the instructions and get the unique letters
- Sort the unique letters with the least distance being the front and furthest at the back (i.e. r in front, v at the back)
- While unique letters len > 0
    -  Get the last instruction (if exist, otherwise first letter of unique letters)
    - If the last instruction is the same as the first letter of unique letters,
        - This means that the last letter in the unique letters is no longer the furthest distance. It's actually itself,
        - So add to newInstructions the letter itself (and the frequency)
    - Otherwise,
        -  This means that the last letter in the unique letters is actually the furthest distance,
        - So add to newInstructions the letter itself (and the frequency)
    - Remove the letter from uniqueLetters