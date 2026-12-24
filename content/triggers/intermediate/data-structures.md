---
draft: true
title: Data Structures
weight: 6200
date: 2026-12-23T00:00:00.000Z
description: null
authors:
  - tildeman123
  - komatic5
  - chuckolate
contributors:
  - tildeman123
  - chuckolate
  - komatic5
tags:
  - Grade 2
  - Trigger Abstraction
math: true
seo:
  title: How to Use Data Structures in Geometry Dash
  description: ""
  canonical: ""
  noindex: false
---

# 1. What Are Data Structures?

Means of storing & accessing data

Data = information used to make decisions
Contrast this with information which is just facts
For example, you may have information on the player’s X & Y position, but that isn’t useful as data until you can incorporate that into a trigger setup

How do you choose a useful data structure?
Depends on what data you’ll be using and how that data will be used
Main considerations will be access time (how much time it takes on avg to find data), and storage time (how much time it takes on avg to store data)
You’ll learn about the theory behind this in Triggers 3

# 2. Pointers & Dynamic Groups

Required to make data structures in the same way as actual computer systems
Without these, you’re essentially just trying to manually do the same things as data structures - ineffective for large complex programs or anything that needs to be changed at runtime

Dynamic Group System - lets you convert an Item ID value into most arbitrary values
Given x = Item ID value, for all necessary X, place an instant count trigger that activates group x when your Item ID is equal to x
In group x, activate a spawn remap trigger to remap an arbitrary group/id y to x
(video)
You can use this system to target a certain group based on the value of an Item ID (but when you’re doing this, make sure the final trigger that’s getting remapped isnt remapped to a different group or you get this bug)
Video of the bug
Setup

Any value that can be remapped can be used in this system
This includes Item IDs
Can use remapped Item Edit to copy the value from an Item ID X into another ID
When doing this, the specific ID X becomes a pointer, and the value of X (which I’ll call *X) is the value held at that pointer
Can also do the reverse and copy a value from an item ID into X

(video setup)

In Computer Science - pointers are variables which hold an address in memory
If your house is a location, then the address to your house is a pointer to it
Accessing (or dereferencing) the address gives you whatever value is available there
Pointers in computers usually hold a specific type - for example you may have a pointer of type string which, when dereferenced, gives you a string

In GD, the pointer is the specific Item ID, and copying its value via Item Edit lets you dereference it
GD levels don’t have program memory the same way computers do (unless you want to specifically set that up yourself, all power to you) - so we can treat these numbers any way we want in the actual program

Benefits of pointers & dynamic groups:
Lets you modify data structures at runtime
Lets you create abstract trigger setups which can be used on any groups (aka far more potential than just what’s mentioned in this guide)
Can store data in many different ways as you’ll see

# 3. Arrays

Set of contiguous memory - all the data is stored next to each other
(diagram here)
Arrays are accessed with a pointer to the start of the array
With array X, X is the first element (element 0)
X+1 is the second element (element 1)
etc
Contains data in a list form (show example)
Fastest means of storing & retrieving data (works in constant time) but can potentially be unsafe/very annoying to set up
Also useful for creating priority queues as youll see in trgr 3

Simplest way to implement: n item IDs afterwards with the respective data (video setup)
Store data by getting a pointer to an array entry (e.g. X+1) and copying your value into that
Retrieve data by getting a pointer to the array entry and copying your value from that
Still requires a lot of manual management and is very unsafe: what if you just copy a pointer to X-1 or X+N? You’ll be accessing data outside of your array, and that will lead to unwanted behavior

Many possible implementations, some more complex & some simpler than others
Size restrictions: Add an extra item ID B before the array which states its size. When accessing the array elements, check if the pointer you’re trying to modify is less than X or greater than X+B. If it is, don’t store/retrieve data from there
(video setup)
Safer but now requires you to store & update the array size

Multiple entries per Item ID: Use the method described in the last section to make this work

# 4. Linked Lists

Non-contiguous memory - the data doesn’t have to be stored in the same place
(another diagram)
Lists have a start value with a pointer to the next value, and that next value also has a pointer to the next value, and so on
Lists can also be doubly-linked, which means they have a pointer to the next value and the previous one

To add a value X to a list, need to figure out its location in the list
Assume each value X also comes with a pointer to the next value, which I’ll call X->next
If it’s going at the start of the list, set X->next to the current start of the list
Otherwise, set X->next to the next value, and set the next pointer in the prior value (which we can call P->next) to X
If it’s going at the end, just set P->next to X

If the list is doubly linked, becomes more complex lol.
Now X will have X->next and X->prev
If it’s going at the start of the list, set X->prev to 0, and X->next to the current start. Then with the start, set start->prev to X
If it’s going in the middle, set X->prev to the prior value, and X->next to the next value
Then set P->next and N->prev to X
If it’s going at the end, set X->prev to the prior value, X->next to 0, and P->next to X

Removing a value from the list is also similarly complex
Assuming you already found where the item is in the list: set X->next & X->prev to 0, then set P->next to N, and N->prev to P
If X is at the start of the list, set X->next to 0, and N->prev to 0
If X is at the end, set X->prev and P->next to 0

Finally, traversing a list to find a value takes longer than arrays
You should always have a pointer to the start of your list
From the start point, check the value of each entry X
If X is the value you want, you can stop checking & return its value
Otherwise, move on to X->next
Continue doing this (via a loop) until X->next = 0, at which point the list doesn’t have the value you want

Most balanced implementation method: Have each item ID store its value in the lower bits, and keep the higher bits for the address of the next pointer
Just like the complex array method above, requires you to do calculations to extract the pointer to the next value
Also requires you to create functions to add & remove items from a list
And also requires a function to traverse the list (videos for all)

Slower than arrays when traversing, but doesn’t require all the elements to be next to each other, making it faster for resizing & reordering elements compared to an array
Similar logic used for tree setup, and for queues/stacks which youll learn about in triggers 3

# 5. Trees

Set of connected “nodes” - each node has a parent node and potentially some child nodes
Root of tree has no parents, as it’s the start
Every child has exactly one parent (no loops)
Binary Tree (one i’ll implement here) - up to two child nodes per tree
Heap - similar structure to tree but always sorted. Min heap places the minimum value at the root and each child has a greater value than its parents; max heap is the opposite

Traversing a tree depends on how it’s set up
If it’s sorted like a heap or a binary search tree, finding a value becomes very fast
Assuming you're using a minheap: If your value is greater than your current node, move on to its children
If your value is less than your current node, move back to the parent and try another branch
You’ll either find the value & return the node, or don't find it
Very efficient - with 2^8 (256) entries, can typically find value in 8 iterations or less compared to hundreds with an array/list

Setup can be similar to either lists or arrays
Using arrays - array[0] is root, array [1] and [2]
Then for an array entry at place N, its children are at 2N+1 and 2N+2, and its parent is at entry floor((N-1)/2)
Doesn’t require any pointer logic but does require you to calculate positions & is harder to resize

Using lists - each entry has one parent pointer and multiple child pointers
Root’s parent pointer is 0
Any child pointer with no children has parent pointers of 0
Easier to resize but requires you to keep pointers in mind and makes the functions for traversal more complex

Useful for faster data retrieval/search than lists, and lets you have more complex relationships between data entries than linked lists
Can also be used for many recursive things, thanks to tree variants like binary search trees & AVL trees which will be discussed in triggers 3

# 6. Multiple Entries per ID

We've looked at how ItemIDs can go up to 2 billion, it is quite big by all means, but such a size is not always necessary. Sometimes we might prefer to store three, even four smaller numbers within a bigger number.

Take an example, one ItemID can store three numbers between 0 and 1000. The number 280,038,212 can be decomposed into three numbers: 280, 38, and 212, each of them potentially serving a wholly different purpose.

{{< callout context="caution" title="Note" icon="outline/info-circle" >}}

If you know a thing or two about C++, the `std::vector<bool>` data type operates the exact same way, using 8 bits of a byte individually instead of storing each true-false value on all 8.

{{< /callout >}}

## Setup

There are two subroutines at hand here: right shifting and remainder.

Right shifting involves taking the leading digits of a number. It is the whole quotient of a division by a round number. Likewise, the remainder takes over the trailing digits of said number.

{{< callout context="note" icon="outline/photo" >}}

round kelly

{{< /callout >}}

The number $280,038,212$ can be divided by $1,000,000$ (a round number) to obtain $280$, with $38,212$ as the remainder. The right shifting derives the former number, while the remainder churns out the latter.

It can be further divided by $1,000$ (another round number) to obtain $38$ with $212$ as a remainder.

We have decomposed a single number into three smaller numbers. Let's see how they recombine:

$$ 280 \cdot 1,000,000 + 38 \cdot 1,000 + 212 = 280,038,212 $$

There is a minor caveat: the remainder subroutine is not built directly into the triggers. However, you may have noticed that you can extract it by multiplying the round number back into the quotient, and then taking its difference with the original input. Here's how it's done in Geometry Dash:

{{< callout context="success" title="53. Number Decomposition (Thousand + Million)" icon="outline/movie" >}}
C:1=280038212 (Input) C:2=0 (Temp remainder) C:3 (Output Entry 1) C:4 (Output Entry 2) C:5 (Output Entry 3)

`I3 = FLR(I1 / 1000000.000)` (Right shift)

C:3=280

`I2 = I1` `I2 = I2 - I3 · 1000000.000` (Remainder)

C:2=38212

`I4 = FLR(I2 / 1000.000)` (Right shift)

C:4=38

`I5 = I5 - I4 · 1000.000` (Remainder)

C:5=212

{{< /callout >}}

As usual (and I love to say it again!), it's quite easy. Once you have the digits extracted, you can do whatever you want with them. Add, subtract, even multiplication and division are permitted, These dereferenced numbers act just like regular numbers... for the most part.

{{< callout context="caution" title="Note" icon="outline/info-circle" >}}

When working with these split-up numbers, **do be cautious of their limits.** These numbers may hold any value an ItemID can, but issues **will** arise if you're not careful with out-of-bounds numbers.

{{< /callout >}}

Once you're done working with them, put them back in the correct place. This is where you recombine the small numbers back onto a big one. This is just as simple as splitting them up:

{{< callout context="success" title="54. Number Recombination (Thousand + Million)" icon="outline/movie" >}}
C:1 (Output) C:3=280 (Entry 1) C:4=38 (Entry 2) C:5=212 (Entry 3)

`I1 = I3 · 1000000.000`

`I1 = I1 + I4 · 1000.000`

`I1 = I1 + I5`

C:1=280038212

{{< /callout >}}

## The Number Salami: Uneven Segments

Some of you may prefer dividing the same value into thousands, lakhs and crores instead: $28,00,38,212$

This difference often boils down to the **round numbers** chosen in the right shifting process. They serve as digital knives, splitting up a number chunk into two segments.

{{< callout context="note" icon="outline/photo" >}}

Everything at the $1$ and left, goes on one side, everything to the right of $1$, goes on the other! (Kelly cutting up a number salami)

{{< /callout >}}

By choosing different cutting spots, we get different round numbers. To divide up a number into thousands, lakhs and crores, we use three round numbers to do the slicing: $1,00,00,000$ (crore), $1,00,000$ (lakh) and $1,000$ (thousand).

{{< callout context="success" title="55. Number Decomposition (Lakh + Crore)" icon="outline/movie" >}}
C:1=280038212 (Input) C:2=0 (Lakh remainder) C:3=0 (Thousand remainder) C:4 (Crores) C:5 (Lakhs) C:6 (Thousands) C:7 (Units)

`I4 = FLR(I1 / 10000000.000)` (Right shift)

C:4=28

`I2 = I1` `I2 = I2 - I4 · 10000000.000` (Remainder)

C:2=38212

`I5 = FLR(I2 / 100000.000)` (Right shift)

C:5=0

`I3 = I2` `I3 = I3 - I5 · 100000.000` (Remainder)

C:3=38212

`I6 = FLR(I2 / 1000.000)` (Right shift)

C:6=38

`I7 = I3` `I7 = I7 - I6 · 1000.000` (Remainder)

C:7=212

{{< /callout >}}

Recombining uneven segments uses the same princple:

{{< callout context="success" title="56. Number Recombination (Lakh + Crore)" icon="outline/movie" >}}
C:1 (Output) C:4=28 (Crores) C:5=0 (Lakhs) C:6=38 (Thousands) C:7=212 (Units)

`I1 = I3 · 10000000.000`

`I1 = I1 + I5 · 100000.000`

`I1 = I1 + I6 · 1000.000`

`I1 = I1 + I7`

C:1=280038212

{{< /callout >}}

## Numerical Spot Surgery

<!-- (Multiple IDs - Order Consideration) -->

Say a number salami tracks player movement and attack at the same time. Attacks take a while, but movements are instant. You charge your attack, then you start moving, once the attack is complete, the movement is also reset, causing you to grind into a halt. Whoops!

{{< callout context="caution" title="Note" icon="outline/info-circle" >}}

In computer science, this is known as a **race condition**. When both threads read off the same data, the thread that writes first gets overwritten by the one that writes later.

{{< /callout >}}

There are two approaches to this: one is to make a new "lock" ItemID that checks if the data is occupied, and forbid any reading operation until the data is freed. This is known as a mutual exclusion, or **mutex**.

{{< callout context="tip" title="Further Reading" icon="outline/book" >}}

You can read more about concurrency in the [Synchronous & Asynchronous Functions](/docs/guides/triggers-2/making-functions/#synchronous--asynchronous-functions) section of the Making Functions guide.

{{< /callout >}}

The second, more elegant solution is to only target one slice of the number salami. Instead of recombining the slices into a new one, just swap one of them out for the other.

Returning to our uneven slices, we see that we have no spare lakhs! You don't need to decompose all of your money and then add the lakhs, just put them directly into the number.

{{< callout context="success" title="57. Number Spot Addition" icon="outline/movie" >}}
C:1=280038212 (Input) C:5=36 (Lakhs to add)

`I1 = I1 + I5 · 100000.00`

C:1=283638212

{{< /callout >}}

We have effectively added $36$ lakhs to our wallet, bringing the number to $28,36,38,212$.

Let's say we spend some lakhs such that $24$ remain. You know what the solution is: subtract all lakhs, then add $24$.

{{< callout context="success" title="58. Number Spot Replacement" icon="outline/movie" >}}
C:1=283638212 (Input) C:5=36 (Old lakhs) C:8=24 (New lakhs)

`I1 = I1 - I5 · 100000.00`

`I1 = I1 + I8 · 100000.00`

C:1=282438212

{{< /callout >}}

This "spot-surgery" approach allows us to have finer control over the value, preventing some forms of data overwriting.

<!-- (Multiple IDs - Segment Consideration) -->

{{< callout context="caution" title="Note" icon="outline/info-circle" >}}

Be careful about where you place your surgical data knives - incisions into the wrong spots can be disastrous!

{{< /callout >}}

<!-- (Multiple IDs - Multiple Substrings Consideration - can ignore) -->

## The Manageable Enemy Horde

So far we've explained the concept and implementation of multiple entries per ID. It can be used for technical applications (as we will see for the [Linked Lists data structure](/docs/guides/triggers-2/making-data-structures)), but also for more practical ones.

Let's say you want to make a battle system where the player and enemies have health and attack stats. You could use different IDs that store separately the health and attack stats of the enemies, but if you intend to create a lot of enemies that could get difficult to manage and you'd have less IDs for everything else. This problem would be further exacerbated if the enemies also have defense, evasion, speed or other stats. For this reason, we can store all that information in one or few IDs and use different functions for stat manipulation.

Suppose we want to make an enemy with five stats: Health (0-100), Attack (0-50), Defense (0-20), Evasion (0-20) and Speed (0-5). The range of values our combined enemy stat can range would be:

$$ 101 \times 51 \times 21 \times 21 \times 6 = 13,629,546 $$

We've looked at an example with clean, round salami knives (à la $1,000,000$), but that need not always be the case. Numbers can be split into slices of **any** size, provided you stack the right multiples together.

{{< callout context="success" title="59. Enemy Stat Decomposition" icon="outline/movie" >}}

C:1=8388608 (Input) C:2 (Health) C:3 (Attack) C:4 (Defense) C:5 (Evasion) C:6 (Speed)
C:7 (Temp Remainder) C:8 (Temp Remultiply) C:9=13629546 (Knife)

Our first knife splits off the unused excess part.

`I8 = I1 / I9`

`I8 = I8 · I9`

`I7 = I1 - I8`

Our salami should be ready for splitting.

First, we cut off the health.

`I9 = I9 / 101.000` (Prepare the knife)

C:9=134946

`I2 = I7 / I9`

`I8 = I2 · I9`

`I7 = I7 - I8`

C:2=62 C:7=21956

Second, cut off the attack.

`I9 = I9 / 51.000`

`I3 = I7 / I9`

`I8 = I3 · I9`

`I7 = I7 - I8`

C:3=8 C:7=788 C:9=2646

Now, the defense.

`I9 = I9 / 21.000`

`I4 = I7 / I9`

`I8 = I4 · I9`

`I7 = I7 - I8`

C:4=6 C:7=32 C:9=126

Finally, the evasion and speed.

`I9 = I9 / 21.000`

`I5 = I7 / I9`

`I8 = I4 · I9`

`I6 = I7 - I8`

C:5=5 C:6=2 C:9=6

{{< /callout >}}

With this, we have effectively decomposed our value into the following stats:

- **Health:** 62/100
- **Attack:** 8/50
- **Defense:** 6/20
- **Evasion:** 5/20
- **Speed:** 2/5

You should also pay attention to the knives used to cut up numbers:

- **Health:** $134,946$
- **Attack:** $2,646$
- **Defense:** $126$
- **Evasion & Speed:** $6$

We will use these values during recombination.

{{< callout context="success" title="60. Enemy Stat Recombination" icon="outline/movie" >}}
C:1 (Output) C:2=62 (Health) C:3=8 (Attack) C:4=6 (Defense) C:5=5 (Evasion) C:6=2 (Speed)

`I1 = I2 · 134946.000` (Health)

`I1 = I1 + I3 · 2646.000` (Attack)

`I1 = I1 + I4 · 126.000` (Defense)

`I1 = I1 + I5 · 6.000` (Evasion)

`I1 = I1 + I6` (Speed)

{{< /callout >}}

{{< callout context="caution" title="Note" icon="outline/info-circle" >}}

You can also perform spot surgery with these crooked knives!

Just, be careful with them. Number decomposition can be hard to notice with these uneven divisions.

{{< /callout >}}

{{< callout context="note" icon="outline/photo" >}}

They really aren't that useless after all (Kelly holding crooked knives)

{{< /callout >}}

Each enemy can have one ItemID to store all of its stats. You can use re-mapping to make it work for each enemy you spawn, reducing logical complexity.

{{< callout context="note" icon="outline/photo" >}}

Try these values out! (Diagram with an arrow pointing each small thorn to a value and five decomposed stats)

{{< /callout >}}

## Binary-Maxxing, Sign-Maxxing

You may have realized that we're not making use of the last digit, or even the leftovers of very large or very small quantities. We have also left out all of the potentially useful negative numbers like $-2,067,420,666$. This is partly due to how ItemIDs are stored: binary, not decimal.

To recap, here is how a number is really stored in game:

$$ -2067420666_{10} = 1~~0000100110001011010101000000110_2 $$

The leading bit acts as the sign. It is $1$, meaning that the number is negative.

Suppose we want four numbers that range from $-128$ to $127$. There are 256 values in total, which fit into 8 bits (256 is the 8th doubling number).

Our number salami will look as follows:

$$ 1\space\space00001001\space\space\space\space1\space\space1000101\space\space\space\space1\space\space0101010\space\space\space\space0\space\space0000110 $$

In decimal, this corresponds to $-124,-59,-86,6$. Note that the second number $-59$ would be $197$, but due to the negative sign bit it gets subtracted by $256$

Processing this chain would proceed rather normally for the latter 3 numbers, using a binary knife, chopping them all into raw values, and making them negative when they are above certain threshold (in this case $127$).

The first part demands a more special treatment. The sign bit is shared with the first number, so a simple floored division-remainder will suffice.

All of these steps can be done in GD as follows:

{{< callout context="success" title="61. Binary Decomposition" icon="outline/movie" >}}
C:1=-2067420666 (Input) C:2 (Temporary second) C:3 (Temporary third)
C:4 (First part) C:5 (Second part) C:6 (Third part) C:8 (Fourth part) C:24=16777216 ($2^{24}$) C:31=-2147483648 ($-2^{31}$)

Process the sign.

If it's negative, add $2^{31} = 2,147,483,648$.

`I1 < 0` → `I4 = -128.000` `I3 = I1 - I31` ($2^{31}$)

↳ `I4 = 0.000` `I3 = I1`

C:3=80062982

`I4 = FLR(I4 + I3 / I24)`

C:4=-124

`I2 = I3` `I2 = I2 - I4 · I24`

C:2=12954118

`I5 = FLR(I2 / 65536.000)`

`I3 = I2` `I3 = I3 - I5 · 65536.000`

C:3=43526 C:5=197

`I6 = FLR(I3 / 256.000)`

`I7 = I3` `I7 = I7 - I6 · 256.000`

C:6=170 C:7=6

Now, for the other three numbers, check for the sign bit.

`I5 > 127.000` → `I5 = I5 - 128.000`

`I6 > 127.000` → `I6 = I6 - 128.000`

`I7 > 127.000` → `I7 = I7 - 128.000`

C:5=-59 C:6=-86 C:7=6

{{< /callout >}}

As for the recombination, the flow is the same for the other three parts with the signs readjusted, while the first part carries the sign.

{{< callout context="success" title="62. Binary Recombination" icon="outline/movie" >}}
C:1 (Output) C:4=-124 (First part) C:5=-59 (Second part) C:6=-86 (Third part) C:7=6 (Fourth part) C:8=0 (Sign tracker)

For the last three parts, check for sign as normal.

`I5 < 0.000` → `I5 = I5 + 256.000`

`I6 < 0.000` → `I6 = I6 + 256.000`

`I7 < 0.000` → `I7 = I7 + 256.000`

For the first part, do not add the sign bit in, and keep a tracker somewhere.

`I4 < 0.000` → `I4 = I4 + 128.000` `I8 = 1.000`

C:4=4 C:5=94 C:6=170 C:7=6

Recombine as normal.

`I1 = I4 · I24`

`I1 = I1 + I5 · 65536.000`

`I1 = I1 + I6 · 256.000`

`I1 = I1 + I7`

If the sign tracker is on, subtract $2^{31}=2,147,483,648$.

`I8 == 1.000` →  `I1 = I1 + I31`

{{< /callout >}}

In binary, our knives are placed apart every 8 bits, so the round numbers are: $256, 65536, 16777216$. Much like how $1000$ is a large round number for decimal, $65536$ is a large round number for binary.

This setup seems a bit ad-hoc at first due to the presence of the sign bit, but this idea can be easily extended into other number ranges. By analyzing a number's binary representation and identifying the sign bit where needed, you can easily extend this concept into other bit divisions, such as 16\~8\~8, 4\~24\~4 or even 17\~3\~4\~8.

{{< callout context="caution" title="Handling the sign bit" icon="outline/info-circle" >}}

When removing the sign (by adding $2,147,483,648$), if the first part has $n$ bits, subtract $2^{n-1}$ if working with signed numbers, otherwise add $2^{n-1}$.

**Example:** If your number has 17 bits and you're working with unsigned numbers, add $2^{16}=65536$ to the first part.

When recombining the sign, if the first part is negative (signed) or is at least $2^{n-1}$ (unsigned), add or subtract $2^{n-1}$ such that it is positive and in range, then subtract the combined number by $2,147,483,648$.

{{< /callout >}}

# Appendix

## D. Reference Implementations

A list of useful functions presented in this guide.
The code snippets provided can be copied and pasted directly into the game.

{{< callout context="caution" title="Note" icon="outline/info-circle" >}}

Some extra counters have a set value:

> T8 (=ln 2=0.693)

These are constants that you will have to set before the function is run. Their best approximations are detailed in the guide, or you can set the indicated value directly in exchange for less accuracy.

{{< /callout >}}

### Multiple Entries, Thousand + Million

- **Entry Point (Decomposition):** Group 136
- **Entry Point (Recombination):** Group 137
- **Input:** I1
- **Output:** I3, I4, I5
- **Extra Counters:** I2

```txt
1,3619,2,4005,3,1905,20,3,57,136,155,1,62,1,87,1,36,1,80,1,476,1,478,1,51,3,479,1e+06,481,1,482,4,485,2;1,3619,2,3945,3,1905,20,3,57,136,155,1,62,1,87,1,36,1,80,1,476,1,478,1,51,2,479,1,481,1,482,3;1,3619,2,4065,3,1905,20,3,57,136,155,1,62,1,87,1,36,1,80,3,476,1,478,1,51,2,479,1e+06,480,2,481,1,482,3;1,3619,2,4125,3,1905,20,3,57,136,155,1,62,1,87,1,36,1,80,2,476,1,478,1,51,4,479,1000,481,1,482,4,485,2;1,3619,2,4245,3,1905,20,3,57,136,155,1,62,1,87,1,36,1,80,2,476,1,478,1,51,5,479,1,481,1,482,3;1,3619,2,4185,3,1905,20,3,57,136,155,1,62,1,87,1,36,1,80,4,476,1,478,1,51,2,479,1000,480,2,481,1,482,3;1,914,2,3960,3,1957,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMQ==;1,914,2,4056.5,3,1993.5,108,16,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STMgPSBGTFIoSTEgLyAxMDAwMDA=;1,914,2,4125.5,3,2062.5,108,16,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MC4wMDAp;1,914,2,4113,3,1990,108,17,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMiAtIEkzICogMTAwMDA=;1,914,2,4179,3,2056,108,17,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAuMDAw;1,914,2,4175,3,1992,108,18,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STQgPSBGTFIoSTIgLyAxMDAwLjA=;1,914,2,4234.5,3,2051.5,108,18,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAp;1,914,2,4260,3,1957,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STUgPSBJMg==;1,914,2,4231,3,1988,108,19,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMiAtIEk0ICogMTAwMC4=;1,914,2,4288,3,2045,108,19,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAw;1,914,2,4005,3,1845,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,4065,3,1848,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,4125,3,1845,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,4185,3,1848,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,3619,2,4575,3,1905,20,3,57,137,155,1,62,1,87,1,36,1,80,3,476,1,478,1,51,1,479,1e+06,481,1,482,3;1,3619,2,4635,3,1905,20,3,57,137,155,1,62,1,87,1,36,1,80,4,476,1,478,1,51,1,479,1000,480,1,481,1,482,3;1,3619,2,4695,3,1905,20,3,57,137,155,1,62,1,87,1,36,1,80,5,476,1,478,1,51,1,479,1,480,1,481,1,482,3;1,914,2,4626,3,1993,108,20,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMyAqIDEwMDAwMDAuMDA=;1,914,2,4681.5,3,2048.5,108,20,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MA==;1,914,2,4681,3,1988,108,21,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk0ICogMTAwMC4=;1,914,2,4738,3,2045,108,21,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAw;1,914,2,4721.5,3,1968.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk1;1,914,2,4245,3,1845,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;
```

### Multiple Entries, Lakh + Crore

- **Entry Point (Decomposition):** Group 138
- **Entry Point (Recombination):** Group 139
- **Input:** I1
- **Output:** I3, I4, I5, I6
- **Extra Counters:** I2

```txt
1,3619,2,5205,3,1905,20,3,57,138,155,1,62,1,87,1,36,1,80,1,476,1,478,1,51,3,479,1e+07,481,1,482,4,485,2;1,3619,2,5145,3,1905,20,3,57,138,155,1,62,1,87,1,36,1,80,1,476,1,478,1,51,2,479,1,481,1,482,3;1,3619,2,5265,3,1905,20,3,57,138,155,1,62,1,87,1,36,1,80,3,476,1,478,1,51,2,479,1e+07,480,2,481,1,482,3;1,3619,2,5325,3,1905,20,3,57,138,155,1,62,1,87,1,36,1,80,2,476,1,478,1,51,4,479,100000,481,1,482,4,485,2;1,914,2,5160,3,1957,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMQ==;1,914,2,5256.5,3,1993.5,108,22,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STMgPSBGTFIoSTEgLyAxMDAwMDA=;1,914,2,5328.5,3,2065.5,108,22,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAuMDAwKQ==;1,914,2,5433,3,1990,108,23,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMiAtIEk0ICogMTAwMDA=;1,914,2,5496,3,2053,108,23,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MC4wMDA=;1,914,2,5376.5,3,1993.5,108,24,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STQgPSBGTFIoSTIgLyAxMDAwMDA=;1,914,2,5442,3,2059,108,24,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,LjAwMCk=;1,914,2,5205,3,1845,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,5265,3,1848,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,5325,3,1845,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,3619,2,5745,3,1905,20,3,57,139,155,1,62,1,87,1,36,1,80,3,476,1,478,1,51,1,479,1e+06,481,1,482,3;1,3619,2,5865,3,1905,20,3,57,139,155,1,62,1,87,1,36,1,80,5,476,1,478,1,51,1,479,1000,480,1,481,1,482,3;1,3619,2,5925,3,1905,20,3,57,139,155,1,62,1,87,1,36,1,80,6,476,1,478,1,51,1,479,1,480,1,481,1,482,3;1,914,2,5796,3,1993,108,25,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMyAqIDEwMDAwMDAwLjA=;1,914,2,5854.5,3,2051.5,108,25,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDA=;1,914,2,5911,3,1988,108,26,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk1ICogMTAwMC4=;1,914,2,5968,3,2045,108,26,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAw;1,914,2,5951.5,3,1968.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk2;1,3619,2,5385,3,1905,20,3,57,138,155,1,62,1,87,1,36,1,80,4,476,1,478,1,51,2,479,1e+06,480,2,481,1,482,3;1,914,2,5313,3,1990,108,27,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMiAtIEkzICogMTAwMDA=;1,914,2,5382.5,3,2059.5,108,27,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAwLjAwMA==;1,914,2,5385,3,1848,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,3619,2,5445,3,1905,20,3,57,138,155,1,62,1,87,1,36,1,80,2,476,1,478,1,51,5,479,1000,481,1,482,4,485,2;1,914,2,5495,3,1992,108,28,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STUgPSBGTFIoSTIgLyAxMDAwLjA=;1,914,2,5554,3,2051,108,28,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAp;1,914,2,5445,3,1845,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,3619,2,5565,3,1905,20,3,57,138,155,1,62,1,87,1,36,1,80,2,476,1,478,1,51,6,479,1,481,1,482,3;1,3619,2,5505,3,1905,20,3,57,138,155,1,62,1,87,1,36,1,80,5,476,1,478,1,51,2,479,1000,480,2,481,1,482,3;1,914,2,5580,3,1957,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STYgPSBJMg==;1,914,2,5551,3,1988,108,29,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMiAtIEk1ICogMTAwMC4=;1,914,2,5608,3,2045,108,29,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAw;1,914,2,5505,3,1848,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,5565,3,1845,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,3619,2,5805,3,1905,20,3,57,139,155,1,62,1,87,1,36,1,80,4,476,1,478,1,51,1,479,100000,480,1,481,1,482,3;1,914,2,5853,3,1990,108,30,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk0ICogMTAwMDA=;1,914,2,5916,3,2053,108,30,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MC4wMDA=;
```

### Multiple Entries, Enemy Example

- **Entry Point (Decomposition):** Group 140
- **Entry Point (Recombination):** Group 141
- **Input:** I1
- **Output:** I2, I3, I4, I5, I6
- **Extra Counters:** I7, I9

```txt
1,3619,2,7485,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,1,95,9,476,1,477,1,478,1,51,8,479,1,481,4,482,3;1,3619,2,7575,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,101,480,4,481,1,482,3;1,3619,2,7635,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,7,95,9,476,1,477,1,478,1,51,2,479,1,481,4,482,3;1,3619,2,7725,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,51,480,4,481,1,482,3;1,3619,2,7785,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,7,95,9,476,1,477,1,478,1,51,3,479,1,481,4,482,3;1,3619,2,7815,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,3,95,9,476,1,477,1,478,1,51,7,479,1,480,2,481,3,482,3;1,3619,2,7875,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,21,480,4,481,1,482,3;1,3619,2,7935,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,7,95,9,476,1,477,1,478,1,51,4,479,1,481,4,482,3;1,3619,2,8025,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,21,480,4,481,1,482,3;1,3619,2,8085,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,7,95,9,476,1,477,1,478,1,51,5,479,1,481,4,482,3;1,914,2,7512,3,2029,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STggPSBJMSAvIEk5;1,914,2,7616.5,3,2043.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSBJOSAvIDEwMS4wMDA=;1,914,2,7662,3,2029,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJNyAvIEk5;1,914,2,7763.5,3,2040.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSBJOSAvIDUxLjAwMA==;1,914,2,7812,3,2029,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STMgPSBJNyAvIEk5;1,914,2,7913.5,3,2040.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSBJOSAvIDIxLjAwMA==;1,914,2,7962,3,2029,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STQgPSBJNyAvIEk5;1,914,2,8063.5,3,2040.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSBJOSAvIDIxLjAwMA==;1,914,2,8112,3,2029,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STUgPSBJNyAvIEk5;1,914,2,8153,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJNyAtIEk1ICogSTk=;1,3619,2,8205,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,7,476,1,478,1,51,6,479,1,481,4,482,3;1,914,2,8220.5,3,2017.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STYgPSBJNw==;1,914,2,7635,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,7665,3,1908,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,7785,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,7815,3,1908,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,7935,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,7965,3,1908,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,8085,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,8115,3,1908,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,7485,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,7515,3,1908,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,7650,3,1845,20,3,155,4,128,0.75,129,0.75,31,SGVhbHRo;1,914,2,7800,3,1845,20,3,155,4,128,0.75,129,0.75,31,QXR0YWNr;1,914,2,7950,3,1845,20,3,155,4,128,0.75,129,0.75,31,RGVmLg==;1,914,2,8100,3,1845,20,3,155,4,128,0.75,129,0.75,31,RXZhc2lvbg==;1,914,2,8205,3,1845,20,3,155,4,128,0.75,129,0.75,31,U3BlZWQ=;1,914,2,7500,3,1845,20,3,155,4,128,0.75,129,0.75,31,KEV4Y2Vzcyk=;1,3619,2,7665,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,2,95,9,476,1,477,1,478,1,51,7,479,1,480,2,481,3,482,3;1,3619,2,7515,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,8,95,9,476,1,477,1,478,1,51,7,479,1,480,2,481,3,482,3;1,3619,2,7965,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,4,95,9,476,1,477,1,478,1,51,7,479,1,480,2,481,3,482,3;1,3619,2,8115,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,5,95,9,476,1,477,1,478,1,51,7,479,1,480,2,481,3,482,3;1,914,2,8003,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJNyAtIEk0ICogSTk=;1,914,2,7853,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJNyAtIEkzICogSTk=;1,914,2,7703,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJNyAtIEkyICogSTk=;1,914,2,7553,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJNyAtIEk4ICogSTk=;1,3619,2,7425,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,1,476,1,478,1,51,7,479,1,481,3,482,3;1,914,2,7440.5,3,2017.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJMQ==;1,914,2,8205,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,3619,2,8685,3,1905,20,3,57,141,155,1,62,1,87,1,36,1,80,2,476,1,478,1,51,1,479,134946,481,1,482,3;1,3619,2,8745,3,1905,20,3,57,141,155,1,62,1,87,1,36,1,80,3,476,1,478,1,51,1,479,2646,480,1,481,1,482,3;1,3619,2,8805,3,1905,20,3,57,141,155,1,62,1,87,1,36,1,80,4,476,1,478,1,51,1,479,126,480,1,481,1,482,3;1,3619,2,8865,3,1905,20,3,57,141,155,1,62,1,87,1,36,1,80,5,476,1,478,1,51,1,479,6,480,1,481,1,482,3;1,3619,2,8925,3,1905,20,3,57,141,155,1,62,1,87,1,36,1,80,6,476,1,478,1,51,1,479,1,480,1,481,1,482,3;1,914,2,8736,3,1993,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMiAqIDEzNDk0Ni4wMDA=;1,914,2,8791,3,1988,108,31,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEkzICogMjY0Ni4=;1,914,2,8848,3,2045,108,31,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAw;1,914,2,8851,3,1988,108,32,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk0ICogMTI2LjA=;1,914,2,8904.5,3,2041.5,108,32,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDA=;1,914,2,8911,3,1988,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk1ICogNi4wMDA=;1,914,2,8951,3,1968,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk2;1,3619,2,7365,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,46,480,1,481,3,482,3;1,3619,2,7335,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,1.36295e+07,481,3,482,3;1,914,2,7403,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSBJOSArIDQ2LjAwMA==;1,914,2,7381,3,2048,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSAxMzYyOTUwMC4wMDA=;
```

### Multiple Entries, Binary-Maxxing

- **Entry Point (Decomposition):** Group 142
- **Entry Point (Recombination):** Group 143
- **Input:** I1
- **Output:** I3, I4, I5, I6
- **Extra Counters:** I2, I24 (=16777216), I31 (=-2147483648)

```txt
1,3619,2,7485,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,1,95,9,476,1,477,1,478,1,51,8,479,1,481,4,482,3;1,3619,2,7575,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,101,480,4,481,1,482,3;1,3619,2,7635,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,7,95,9,476,1,477,1,478,1,51,2,479,1,481,4,482,3;1,3619,2,7725,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,51,480,4,481,1,482,3;1,3619,2,7785,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,7,95,9,476,1,477,1,478,1,51,3,479,1,481,4,482,3;1,3619,2,7815,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,3,95,9,476,1,477,1,478,1,51,7,479,1,480,2,481,3,482,3;1,3619,2,7875,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,21,480,4,481,1,482,3;1,3619,2,7935,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,7,95,9,476,1,477,1,478,1,51,4,479,1,481,4,482,3;1,3619,2,8025,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,21,480,4,481,1,482,3;1,3619,2,8085,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,7,95,9,476,1,477,1,478,1,51,5,479,1,481,4,482,3;1,914,2,7512,3,2029,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STggPSBJMSAvIEk5;1,914,2,7616.5,3,2043.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSBJOSAvIDEwMS4wMDA=;1,914,2,7662,3,2029,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJNyAvIEk5;1,914,2,7763.5,3,2040.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSBJOSAvIDUxLjAwMA==;1,914,2,7812,3,2029,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STMgPSBJNyAvIEk5;1,914,2,7913.5,3,2040.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSBJOSAvIDIxLjAwMA==;1,914,2,7962,3,2029,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STQgPSBJNyAvIEk5;1,914,2,8063.5,3,2040.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSBJOSAvIDIxLjAwMA==;1,914,2,8112,3,2029,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STUgPSBJNyAvIEk5;1,914,2,8153,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJNyAtIEk1ICogSTk=;1,3619,2,8205,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,7,476,1,478,1,51,6,479,1,481,4,482,3;1,914,2,8220.5,3,2017.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STYgPSBJNw==;1,914,2,7635,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,7665,3,1908,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,7785,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,7815,3,1908,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,7935,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,7965,3,1908,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,8085,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,8115,3,1908,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,7485,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,7515,3,1908,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,7650,3,1845,20,3,155,4,128,0.75,129,0.75,31,SGVhbHRo;1,914,2,7800,3,1845,20,3,155,4,128,0.75,129,0.75,31,QXR0YWNr;1,914,2,7950,3,1845,20,3,155,4,128,0.75,129,0.75,31,RGVmLg==;1,914,2,8100,3,1845,20,3,155,4,128,0.75,129,0.75,31,RXZhc2lvbg==;1,914,2,8205,3,1845,20,3,155,4,128,0.75,129,0.75,31,U3BlZWQ=;1,914,2,7500,3,1845,20,3,155,4,128,0.75,129,0.75,31,KEV4Y2Vzcyk=;1,3619,2,7665,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,2,95,9,476,1,477,1,478,1,51,7,479,1,480,2,481,3,482,3;1,3619,2,7515,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,8,95,9,476,1,477,1,478,1,51,7,479,1,480,2,481,3,482,3;1,3619,2,7965,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,4,95,9,476,1,477,1,478,1,51,7,479,1,480,2,481,3,482,3;1,3619,2,8115,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,5,95,9,476,1,477,1,478,1,51,7,479,1,480,2,481,3,482,3;1,914,2,8003,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJNyAtIEk0ICogSTk=;1,914,2,7853,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJNyAtIEkzICogSTk=;1,914,2,7703,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJNyAtIEkyICogSTk=;1,914,2,7553,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJNyAtIEk4ICogSTk=;1,3619,2,7425,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,80,1,476,1,478,1,51,7,479,1,481,3,482,3;1,914,2,7440.5,3,2017.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STcgPSBJMQ==;1,914,2,8205,3,1905,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,3619,2,8685,3,1905,20,3,57,141,155,1,62,1,87,1,36,1,80,2,476,1,478,1,51,1,479,134946,481,1,482,3;1,3619,2,8745,3,1905,20,3,57,141,155,1,62,1,87,1,36,1,80,3,476,1,478,1,51,1,479,2646,480,1,481,1,482,3;1,3619,2,8805,3,1905,20,3,57,141,155,1,62,1,87,1,36,1,80,4,476,1,478,1,51,1,479,126,480,1,481,1,482,3;1,3619,2,8865,3,1905,20,3,57,141,155,1,62,1,87,1,36,1,80,5,476,1,478,1,51,1,479,6,480,1,481,1,482,3;1,3619,2,8925,3,1905,20,3,57,141,155,1,62,1,87,1,36,1,80,6,476,1,478,1,51,1,479,1,480,1,481,1,482,3;1,914,2,8736,3,1993,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMiAqIDEzNDk0Ni4wMDA=;1,914,2,8791,3,1988,108,31,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEkzICogMjY0Ni4=;1,914,2,8848,3,2045,108,31,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDAw;1,914,2,8851,3,1988,108,32,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk0ICogMTI2LjA=;1,914,2,8904.5,3,2041.5,108,32,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDA=;1,914,2,8911,3,1988,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk1ICogNi4wMDA=;1,914,2,8951,3,1968,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk2;1,3619,2,9915,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,1,476,1,478,1,51,2,479,1,481,1,482,3;1,3619,2,9975,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,2,95,24,476,1,477,1,478,1,51,3,479,1,481,4,482,3,485,2;1,3619,2,10005,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,3,95,24,476,1,477,1,478,1,51,2,479,1,480,2,481,3,482,3;1,3619,2,10095,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,4,476,1,478,1,51,2,479,65536,480,2,481,4,482,3;1,3619,2,10065,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,2,476,1,478,1,51,4,479,65536,481,3,482,4;1,3619,2,10185,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,5,476,1,478,1,51,2,479,256,480,2,481,4,482,3;1,3619,2,10155,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,2,476,1,478,1,51,5,479,256,481,3,482,4;1,3619,2,10245,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,2,476,1,478,1,51,6,479,1,481,3,482,4;1,3620,2,10305,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,4,51,145,476,1,479,1,483,128,480,3,481,3,482,1;1,3619,2,10305,3,1845,20,3,57,145,155,1,62,1,87,1,36,1,478,1,51,4,479,256,480,2,481,1,482,3;1,3812,2,10305,3,1905,20,3,155,8,6,90,21,7;1,3620,2,10335,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,5,51,146,476,1,479,1,483,128,480,3,481,3,482,1;1,3619,2,10335,3,1845,20,3,57,146,155,1,62,1,87,1,36,1,478,1,51,5,479,256,480,2,481,1,482,3;1,3812,2,10335,3,1905,20,3,155,8,6,90,21,7;1,3620,2,10365,3,1935,20,3,57,142,155,1,62,1,87,1,36,1,80,6,51,147,476,1,479,1,483,128,480,3,481,3,482,1;1,3619,2,10365,3,1845,20,3,57,147,155,1,62,1,87,1,36,1,478,1,51,6,479,256,480,2,481,1,482,3;1,3812,2,10365,3,1905,20,3,155,8,6,90,21,7;1,914,2,10260.5,3,1987.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STYgPSBJMg==;1,914,2,10018.5,3,2015.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STMgPSBGTFIoSTIgLyBJMjQp;1,914,2,10046,3,2013,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMiAtIEkzICogSTI0;1,914,2,10113,3,2020,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STQgPSBJMiAvIDY1NTM2LjAwMA==;1,914,2,10143,3,2020,108,33,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMiAtIEk0ICogNjU1MzY=;1,914,2,10203,3,2080,108,33,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,LjAwMA==;1,914,2,10196.5,3,2013.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STUgPSBJMiAvIDI1Ni4wMDA=;1,914,2,10231,3,2018,108,34,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMiAtIEk1ICogMjU2LjA=;1,914,2,10284.5,3,2071.5,108,34,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDA=;1,914,2,9930,3,1987,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STIgPSBJMQ==;1,914,2,10335,3,2002,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STQgPiAxMjguMDAw;1,914,2,10395,3,2002,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STYgPiAxMjguMDAw;1,914,2,10401.5,3,1777.5,20,3,155,13,6,45,21,9,128,0.5,129,0.5,31,STYgPSBJNiAtIDI1Ni4wMDA=;1,914,2,10371.5,3,1777.5,20,3,155,13,6,45,21,9,128,0.5,129,0.5,31,STUgPSBJNSAtIDI1Ni4wMDA=;1,914,2,10341.5,3,1777.5,20,3,155,13,6,45,21,9,128,0.5,129,0.5,31,STQgPSBJNCAtIDI1Ni4wMDA=;1,914,2,9975,3,1875,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,10005,3,1878,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,10065,3,1875,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,10095,3,1878,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,10155,3,1875,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,10185,3,1878,20,3,155,4,6,90,128,0.5,129,0.5,31,UmVtYWluZGVy;1,914,2,10245,3,1875,20,3,155,4,6,90,128,0.5,129,0.5,31,UmlnaHQgU2hpZnQ=;1,914,2,10365,3,2002,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STUgPiAxMjguMDAw;1,3620,2,11055,3,1935,20,3,57,143,155,1,62,1,87,1,36,1,80,4,51,148,476,1,479,1,480,3,481,3,482,3;1,3619,2,11055,3,1845,20,3,57,148,155,1,62,1,87,1,36,1,478,1,51,4,479,256,480,1,481,1,482,3;1,3812,2,11055,3,1905,20,3,155,8,6,90,21,7;1,3620,2,11085,3,1935,20,3,57,143,155,1,62,1,87,1,36,1,80,5,51,149,476,1,479,1,480,3,481,3,482,3;1,3619,2,11085,3,1845,20,3,57,149,155,1,62,1,87,1,36,1,478,1,51,5,479,256,480,1,481,1,482,3;1,3812,2,11085,3,1905,20,3,155,8,6,90,21,7;1,3620,2,11115,3,1935,20,3,57,143,155,1,62,1,87,1,36,1,80,6,51,150,476,1,479,1,480,3,481,3,482,3;1,3619,2,11115,3,1845,20,3,57,150,155,1,62,1,87,1,36,1,478,1,51,6,479,256,480,1,481,1,482,3;1,3812,2,11115,3,1905,20,3,155,8,6,90,21,7;1,914,2,11078.5,3,1995.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STQgPCAwLjAwMA==;1,914,2,11138.5,3,1995.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STYgPCAwLjAwMA==;1,914,2,11151.5,3,1777.5,20,3,155,13,6,45,21,9,128,0.5,129,0.5,31,STYgPSBJNiArIDI1Ni4wMDA=;1,914,2,11121.5,3,1777.5,20,3,155,13,6,45,21,9,128,0.5,129,0.5,31,STUgPSBJNSArIDI1Ni4wMDA=;1,914,2,11091.5,3,1777.5,20,3,155,13,6,45,21,9,128,0.5,129,0.5,31,STQgPSBJNCArIDI1Ni4wMDA=;1,914,2,11108.5,3,1995.5,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STUgPCAwLjAwMA==;1,914,2,10035,3,1770,20,3,155,4,6,45,128,0.5,129,0.5,31,TnVtIFNpZ24gLT4gMXN0IFNpZ24=;1,3619,2,11205,3,1935,20,3,57,143,155,1,25,2,24,5,62,1,87,1,36,1,80,3,95,24,476,1,477,1,478,1,51,1,479,1,481,3,482,3;1,3619,2,11265,3,1935,20,3,57,143,155,1,25,2,24,5,62,1,87,1,36,1,80,4,476,1,478,1,51,1,479,65536,480,1,481,3,482,3;1,3619,2,11325,3,1935,20,3,57,143,155,1,25,2,24,5,62,1,87,1,36,1,80,5,476,1,478,1,51,1,479,256,480,1,481,3,482,3;1,3619,2,11385,3,1935,20,3,57,143,155,1,25,2,24,5,62,1,87,1,36,1,80,6,476,1,478,1,51,1,479,1,480,1,481,3,482,4;1,914,2,11371,3,2018,108,35,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk1ICogMjU2LjA=;1,914,2,11424.5,3,2071.5,108,35,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,MDA=;1,914,2,11313,3,2020,108,36,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk0ICogNjU1MzY=;1,914,2,11373,3,2080,108,36,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,LjAwMA==;1,914,2,11235,3,2002,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMyAqIEkyNA==;1,914,2,11411,3,1998,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBJMSArIEk2;1,914,2,11250,3,1860,20,3,155,4,6,45,128,0.5,129,0.5,31,MXN0IFNpZ24gLT4gTnVtIFNpZ24=;1,3619,2,7365,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,46,480,1,481,3,482,3;1,3619,2,7335,3,1965,20,3,57,140,155,1,62,1,87,1,170,1,36,1,478,1,51,9,479,1.36295e+07,481,3,482,3;1,914,2,7403,3,2040,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSBJOSArIDQ2LjAwMA==;1,914,2,7381,3,2048,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STkgPSAxMzYyOTUwMC4wMDA=;
```

## Objects

(this is probably its own guide after data structures, or maybe move it to triggers 3 or scrap it)

Collection of data (data structures / variables) and behavior (methods - functions which use the object’s specific data to do stuff)
Data in objects usually “private” & cannot be accessed w/o getter & setter methods (literally Item Edit lol)
Instantiating objects: make function to set variables etc for object; use spawn remap to remap to specific objects
If instantiating objects with visual component, must pre-make these visuals and place them in level; then reset them to original location when no longer used
Calling methods: use spawn remap to remap the triggers that spawn in methods - as long as you use remaps properly these methods can be called normally after
Object oriented programming ideas & implementation in gd
Encapsulation - all data & behavior of an obj shown as just the obj itself; actual implementation not made visible
Abstraction - only certain features made available to outside functions
This is essentially just “self control” in gd, since making private data etc not rly possible - e.g. calling a method to set the value of a variable instead of directly using item edit
Inheritance - objects of a class can inherit methods / data types from superclass
If the Car class has an Engine struct, Mileage int, and Seats int, the Toyota class inherits this data and also gains a Manufacturer string
Polymorphism - in addition to inheriting methods, objects in subclass can modify these methods and use them differently
