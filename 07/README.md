# Day 07

## Part 1
Part 1 was initially easy, it was just a DFS starting from 'SHOVEL' and see where it ends up. First time implementing DFS instead of using BFS for the last 2 days

## Part 2
Part 2 was the real kicker. Everybody in the subreddit is blowing their brains out.
I first tried to manually trace back until I found equivalences of `KBH = VMWM`.

Then my theory goes: If these equivalences goes up all the way until the root. Then if I find all these equivalences, then I can start a BFS from all the equivalences and derive where `KBH` is.

`KBH is +9,+9 from X`

So if I start a BFS, find all the coordinates for the equivalences then, I can find `KBH`... right?

Until it hit a dead end... 

It seems that not all equivalences have a root...

I read Reddit and people say something about linear eqeuations with alot of variables and mention of 'gaussian elimination'.

So here's my explanation of Gaussian Elimination
Say you have three equations:
```
x + y + z = 10
y + z = 5
x + z = 15
```

It is then represented in a 2D matrix:
```
[
    [1,1,1,10]
    [0,1,1,5]
    [1,0,1,15]
]
```

The last column is the constant. And the columns before that represent `x`, `y` and `z`.

And gaussian elimination eliminates until we can solve `x`, `y` and `z`

So I did that. I created every row, push to the matrix and finally, I have a matrix fit for Gaussian Elimination.

To get the matrix up, I needed to do make an equation for 3 things: `exact`, `from` and `between`.

 For `exact`:
```
A is at 1000, 1000` -> 1A + 0B + OC + ... = 1000,1000
```
For `from`:
```
A is +10,+10 from B 
Becomes: 1A + 0B + 0C + ... = 1B + [10,10]
1A - 1B = [10,10]
```

For `between`:
```
A is between B and C
Becomes: 1A = 0.5B + 0.5C
1A - 0.5B - 0.5C = 0
```

Until...

I realised that multiple relationships could coexist for the same point:

KBH is +9,+9 from X
KBH is between NB and CTNSRS

Because of the way I stored my parsed lines, the between relationship overwrote the from relationship. This caused X to be missing entirely from my graph and matrix.

So I changed my data structure to store multiple constraints per point, reconstructed both matrices and finally found the coordinates for X.

Tada!

I also realised that this solution solves Part 1. I just have to look for SHOVEL instead of X.