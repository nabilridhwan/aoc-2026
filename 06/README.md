# Day 06

I created my own mini graph and cache implementation for Day 06 just to help with the solving of this puzzle.

## Part 1
Part 1 was easy. Just run a BFS from all the outer edges and exterior and count the distance from the outer edges.
The node with the highest outer edge is the most middle. This is called `multi-source BFS`

Visualization:

![part1-day6.png](docs/part1-day6.png)

## Part 2
Part 2 was a little challenging. I consulted help from ChatGPT and still couldn't understand until I saw a reddit visualization. I created my own visualization for you to follow. This method is called `manhattan-distance trilateration` but mine involves picking more candidates to locate `2026`. You learn new things every day :)) even with help from AI.

![day6-part2-1.png](docs/day6-part2-1.png)
![day6-part2-2.png](docs/day6-part2-2.png)
![day6-part2-3.png](docs/day6-part2-3.png)