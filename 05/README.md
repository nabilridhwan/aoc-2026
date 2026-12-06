# Day 05
-   `utils/` - contains two methods that I use
    -   `processSingularInstruction` - takes a number and returns the result after the instruction is applied to it
    - `cumulativeCartesianProduct` - takes an array and a size n. Returns all possible Cartesian product from 1 to `n` for `array`.
- `05-part-1-bfs.ts` - A rebuild of part 1 in BFS now that I've learned BFS.
- `bfs-practice.ts` - A practice for a classic BFS maze finding problem re-implemented on my own with minimal help.

## My main method
For the first part, I just created a `cumulativeCartesianProduct` to find out every single button combination from 1 to 3 presses and then processed the instruction into `processSingularInstruction`.

The second part is when I got help from ChatGPT to understand that this is a graph traversal problem where the nodes are the numbers and edges are instructions applied to it. Be kind please, it's my first time encountering a graph traversal problem.

## After solving
I refined and learned BFS, created `bfs-practice.ts` and then reimplemented part 1 using BFS in `05-part-1-bfs.ts`