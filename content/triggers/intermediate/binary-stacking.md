---
draft: true
authors:
  - chuckolate
  - tildeman123
title: Binary Stacking
seo:
  title: How to Use Binary Numbers in Geometry Dash
  description: Learn how to use binary stacking to save groups and control multiple values in Geometry Dash setups.
  canonical: ""
  noindex: false
weight: 6175
date: 2026-12-23T00:00:00.000Z
description: Sometimes you’ll run into situations where stacking individual triggers isn’t efficient, for one reason or another. This guide will cover Binary Stacking, which is a stacking technique that can help you heavily decrease the amount of groups you use in your trigger setups.
tags:
  - Grade 2
  - Trigger Abstraction
math: true
contributors:
  - chuckolate
  - tildeman123
  - komatic5
  - typexleta
---

{{< callout context="note" title="TLDR - What this guide covers" icon="outline/info-circle" >}}

- Binary Stacking can help save on time, groups, and performance in some cases, along with allowing modifiable trigger parameters with the help of Item Comp / Edit.
- Positions of players (and other objects) can be represented with two numbers, and a trigger setup can be used to keep track of it.
- A TPS loop can be utilized to create custom delays.

{{< /callout >}}

# 1. What Is Binary?

Unlike our base$-$10 decimal system consisting of digits 0 to 9, binary represents numbers using only 1s and 0s, referred to as base$-$2. **Each place value in binary** is called a **bit**. Counting in decimal would look like this: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, and so on, whereas counting in binary would look like this: 0, 1, 10, 11, 100, 101, and so on.
In base$-$10, each place value represents a power of 10; the rightmost digit is multiplied by $10^0$, the next digit by $10^1$, the next by $10^2$ and so on. For example, 3472 in decimal equals

$$
3\cdot 10^3 + 4\cdot 10^2 + 7\cdot 10^1 + 2\cdot 10^0.
$$

In binary, each bit represents a power of 2. For example, the number 1101 in binary equals

$$
1\cdot 2^3 + 1\cdot 2^2 + 0\cdot 2^1 + 1\cdot 2^0,
$$

which equates to 13 in base$-$10. The maximum value you can store in a given number of bits can be found with the formula $2^n - 1$, where $n$ is the number of bits you have. For example, 4 bits gives you a maximum of $2^4 - 1$, or 15.

{{< img src="https://lh3.googleusercontent.com/d/1uylbjmkxui3xUsL4lxn8s1BqquSmaGku" >}}

## Binary Conversion

To convert from binary to base$-$10, we add the value of every non-zero bit multiplied by its place value power to get the decimal sum. For example, the binary number 10110 converts into 22.

{{< youtube G_tgVExtc3g >}}

To convert from decimal into binary, start at the largest power of 2 that can fit into the number you are converting. If the number being converted is larger than the current bits’ power of 2, change the bit to a 1, and subtract its respective power of 2 from your number. If the number being converted is smaller, leave the bit as is and don’t subtract. Move on to the next highest bit with your new number and repeat this for each bit afterwards.

For example, we will perform the inverse of our conversion from earlier:

- The highest power 22 can fit into is 24 (16), so change the bit representing 16 to 1 and subtract 16 from 22 to get 6.
- 8 cannot fit into 6, so leave the bit representing 8 as is.
- 4 can fit into 6, so set the bit representing 4 to 1 and subtract 4 from 6 to get 2.
- 2 can fit into 2, so set the bit representing 2 to 1 and subtract 2 from 2 to get 0.
- Since there are no remainders from calculating the previous difference, we can leave the bit with power 20 (1) as is, finishing the conversion.

{{< youtube 8BHdjCa9HLQ >}}

**The reason binary is useful is because it can represent $2^n-1$ different states using only $n$ numbers**. These “states” can be anything: group IDs, item/time IDs, or even valid trigger values. Additionally, those $n$ numbers could be groups, item IDs or only one item ID containing all the information. If we combine this concept with stacking, many IDs can be saved. We will now cover the ways binary logic can be applied and the pros they have.

# 2. Binary Stacking

## Stacking Toggle Triggers

We discussed earlier that Toggle Triggers essentially work like AND gates; if an object is linked to multiple groups, it will only be toggled on if _all_ groups are toggled on. Because of this, you can see how Toggle Triggers relate to bits and Binary Counting; With one Toggle Trigger, you get 2 possible states, 2 triggers get you 3 states, 3 gets you 8 states, etc.

{{< img src="https://lh3.googleusercontent.com/d/1OLE9c3ZtT4XT0tfYuFBFDpq_pigJhdRr" >}}

If we stack multiple Toggle Triggers, keeping Binary Counting in mind, we can save a lot of groups as the number of states increase _exponentially_ the more bits you use. Any trigger with toggling capabilities can do this technique, but does require some setup:

1. You need to have a base set of Toggle triggers; one trigger that toggles one group on, and another to toggle another group off. We’ll refer to this setup as a “switch” from now on; this first switch will be for the Ones Digit.
2. Next, place down any amount of Ones Digit switches so the groups being toggled alternate every time the triggers activate. Use as many as you need here.
3. After this, place your Twos Digit switches; use two new free groups to make each Twos switch, and place one for every other Ones switch. Repeat with Fours, Eights, Sixteens, and so on, just as we discussed in Binary Counting.

{{< youtube D4Vi1TQf6p4 >}}

Overall this results in $2^{n/2}-1$ possible states, where $n$ is the number of groups you’ve used on the switches, which is always an even number because you need two groups per switch. This setup is especially useful for cases requiring many unique states, such as frame-by-frame animation or data structures.

## Stacking Transformative Triggers

Much like Toggle triggers, we can think of transformative triggers as being “active” or “inactive”, which falls into our definition of a bit: The “active” state is on or 1, and “inactive” is off or 0. When many transformative triggers are combined, their effects add together to make a single effect.

What this means is that you can get significantly more efficient stacks without using nearly as many groups. **Instead of needing a unique trigger for every possible transformation, you can reuse smaller “building blocks” that combine to form all our target outcomes**, following the same logic as binary does. With $n$ stacked triggers, this method gives you up to $2^n-1$ unique effect combinations.

A good example is parallax movement. Instead of making a new Follow trigger for each layer speed, you can use smaller base speeds like 0.5x, 0.25x, and 0.12x. By turning them on in different combinations, you get 7 different net speeds ($0.12$, $0.25$, $0.37$, $0.5$, $0.62$, $0.75$, $0.87$), which are almost evenly spaced. You can do this with any set of numbers as long as they are in multiples of base$-$2. (e.g. the first layer moves 0.25x, on the 4th bit, you multiply $8 \cdot 0.25$ to get $2$.)

{{< youtube gMYEKSA_-fg >}}

Another example is Pulse Triggers. Since HSV values stack additively, you can place several pulse triggers that adjust the hue by different amounts. The values used aren’t too important, but it’s recommended that they follow the format $a\cdot 2^{n-1}$, where $a$ is the value that the first trigger holds. For instance, if you use 4 pulse triggers that shift the hue in units of $+15$, $+30$, $+60$ and $+120$, then by combining them you can reach hues $15$, $30$, $45$, up to $225$. The same idea can be applied to saturation or brightness values as well, allowing a wider color palette from only a few Pulse Triggers.

{{< youtube 9g8k0kaLIM0 >}}

The difference between the additive and multiplicative cases lies in _how the possible outcomes are distributed_. With additive triggers, every time you activate an extra “bit” you are adding a constant amount to the final result. This means the spacing between outcomes is always the same, like in the HSV example. **No matter how many triggers you add, the increments are uniform, and you can cover an entire range of numbers using evenly spaced steps**. This is essentially the same principle as binary numbers: each additional bit adds a fixed power of two, and the sum gives you a clean coverage of all numbers in between.
Multiplicative triggers can’t cover a range of numbers in linear increments; **the spacing between outcomes grows/diminishes exponentially depending on the input**, so at best you can approximate even spacing like our parallax example.

# 3. ID to Trigger Values Conversion

Most triggers offer a wide range of parameters for producing a desired effect. However, one of the main issues with them is that they are **static**: **once placed and configured, their values can’t be changed during playtest**. This is fine for simple cases, as you can always place more triggers when needed. Over time though, this can get out of hand when changing parameters on the fly; the more triggers that are added, the less maintainable and messy it becomes. Fortunately, we can use stacking and binary conversion to convert any numerical ID (item & timer IDs) to trigger parameters so they can be more easily controlled.

Suppose we want to use a number $X$ to control the value of some effect applied by an additive-stacking trigger on an object $O$. For example, if we want to move $O$ on the x-axis, where $X$ is the number of units moved, then we do the following:

1. Determine a maximum value $d$ the effect should reach, then determine the largest integer $n$ such that $2^n \le d$. For example, if we want to move $O$ at most 200 units, then we need to choose $n = 7$, because $2^7 = 128 \le 200$. This way, we will cover $2^n + 2^{n-1} + \cdots + 1$ units total, which in this case would be 255 units.
2. Use a spawn trigger to activate an Item Edit Trigger targetting an unused ID $A$. Item Edit will perform the operation “$A$ = $X$” to save the input number $X$ to ID $A$, which will enable us to modify the input number stored in $A$ without changing $X$.
3. Using the same spawn trigger, activate $n+1$ Item Comp Triggers ordered horizontally, making sure they are placed after the Item Edit. Each Item Comp will correspond to a power of two, ordered from largest to smallest.
4. For every $k-$th item comp, make it check if “$A \geq 2^{k-1}$”. If that condition passes, spawn an Item Edit Trigger that performs “$A$ = $A - 2^{k-1}$”, then spawn the trigger that applies the effect you want by an amount of $2^{k-1}$ units. Repeat for all Item Comp Triggers until you have checked all $n+1$ of them.

{{< youtube VCt27w9TMY8 >}}

What we are essentially doing here is converting from decimal to binary, where we transform an object by $2^k$ units, if and only if the $k-$th position of the binary representation of $X$ is 1. Since the effects stack additively, the sum of all contributions will match $X$ exactly, and thus $O$ will be transformed $X$ units (this process can be seen in the video when spawn order is activated).

We use binary units to ensure the entire process is done within a frame. Since any number can be represented in binary, we read the digits from left to right to determine how the object should move; object $A$ moves $2^k$ units if the $k-$th digit is 1. By setting a maximum distance $d$, we know the binary representations of all numbers available will not exceed $d$, guaranteeing spawn loops won’t be used to handle digit lengths, which would make this process slower. We will expand more on this setup and other ones involving advanced logic on the [Making Functions](/docs/guides/triggers-2/making-functions/) guide.

===

^ from Stacking Properties

TODO: make the transition somewhere and also change some wording that references the Stacking Properties guide

v from Numerical Techniques

===

# 2. Numerical IDs as Trigger Values

{{< callout context="note" icon="outline/photo" >}}

(Kelly points up like Plato) I, the wise man…

{{< /callout >}}

One problem you’ll see frequently with Move triggers is that they only allow you to type in hard-coded values, no variables - how terrible!

For simple uses this is not a problem, as you can always place more triggers as you need, but if we wanted to warp the distance dynamically over time, the manual way can get clunky and messy and may not even cover all the cases we need.

It _is_ possible to use dynamic values, but you will need more than one of these triggers, as well as a dedicated setup to go with it.

## Basic IDs to Values Conversion

Here’s a problem: You are making a background such that it changes color based on the number of times you click during the transition.

{{< youtube jB9MmHo4rzI >}}

The idea is that for every distinct value, you assign to it a particular color: red for 1 click, orange for 2 clicks, and blue for 5 clicks. To pull this off, you need a series of conditions: If 1, show red; If 2, show orange, and so on. This is achievable with the Item Compare trigger.

In this example, if you click once, the background will change to red.

{{< youtube uEz0XPoEGN8 >}}

We can use the same logic for the other colors. Let’s say you want the background to be orange if you click twice. The steps are almost the same as above. Just change up a few things.

{{< youtube xHrrWwThrnc >}}

Now, pressing once corresponds to red, and pressing twice corresponds to orange.

{{< callout context="note" icon="outline/photo" >}}

Let’s do this for every color on the rainbow!

{{< /callout >}}

You can use this idea to switch between different “modes” that an operation can have, and this setup is compatible with all triggers, not just color selection.

## ID Conversion for Stackable Triggers

The previous section has already demonstrated how you may switch between different, distinct modes. This allows you to **select between a predetermined set of options**: Choose 1 to move 232 units, 2 to move 451, 3 to move 506, the rest is upon you.

However, there are some cases where you want your number value to directly correspond to the amount of movements. Setting the number to 451 should cause the object to move 451 units. While it is tempting to use a new TrueID and move trigger for every single number possible, this setup becomes messy when the amount of possible inputs becomes arbitrarily large.

{{< callout context="note" icon="outline/photo" >}}

(Kelly gets hit by a row of item compare triggers) Ouch!

{{< /callout >}}

Luckily, move triggers can have their effects **stacked**, meaning two move triggers running at the same time will produce the combined distance. This allows us to combine the effects of multiple move triggers as if they were a single one.

Let’s focus on the “Move X” for the Move trigger. Suppose, you want the object to move 648 blocks to the right. How would you do that? Your first instinct could be to split these numbers into digits, and then move them said digits. However, making one condition for every tens from `10`, `20` all the way to `90`, takes up a lot of triggers and GroupIDs that could be better used for something else.

There's already a better method discussed previously, which is looking at it like how computers do it: binary!

{{< callout context="tip" title="Further Reading: Binary Stacking" icon="outline/book" >}}

A detailed explanation about how this works can be found in [Binary Stacking](/docs/guides/triggers-2/stacking-properties/#4-binary-stacking) section of the Stacking Properties guide. I will only go through a basic example to illustrate how it can be applied.

{{< /callout >}}

We're moving objects within 1000 units, so all that's needed is 10 bits. Let’s see how you can make use of this:

{{< callout context="success" title="10. Stackable ID Impl Module 1" icon="outline/movie" >}}

Look at how far your object should move.

Keep numbers small and easy.

> 1 2 4 8 16 32 64 128 256 512 1024 2048

Then, in this doubling sequence, find the number that’s “just smaller” than the maximum.

512 is “just smaller” than 1000, and 1024 is too big.

Place down an Item Compare trigger.

Set ItemID1 to 1 and enable Item.

Set Mod2 to 512.

Change the comparison mode to “>=”.

Set TrueID to 11.

If the answer is “Yes”, group 11 is run.

Otherwise, nothing happens.

Don’t forget to enable Spawn Trigger and Multi Trigger!

Go to Edit Group, then grant this object group 5.

Place down a move trigger and a pickup trigger.

The move trigger moves 512 units to the right.

The pickup trigger should subtract 512 from the total.

Set both to spawn and multi trigger, then, add group 11 to both.

Now, whenever group 5 is activated, it will activate the comparison.

{{< /callout >}}

This is effectively your first yes-no question: “Is this number larger than or equal to 512?” If the answer is yes, you subtract 512 and then move 512 units.

The other yes-no questions can be done in exactly the same way:

{{< callout context="success" title="11. Stackable ID Impl Module 2" icon="outline/movie" >}}

Place a second Item Compare trigger…

This time set Mod2 to 256.

Set TrueID to 12.

Make sure these options are present.

The second move trigger moves 256 units.

The pickup trigger subtracts 256.

Set both to group 12.

Now, group 5 will ask two yes-no questions.

{{< /callout >}}

The process can be repeated for smaller numbers down the list. The third question, 128. The sixth question, 16. The tenth and last question, 1. Once you’re done with them, the units moved by the move trigger will invariably collect towards the total, and your ItemID will be drained to a perfect 0.

{{< callout context="note" icon="outline/photo" >}}

The completed line setup with annotations and numbers from 256 down to 1

{{< /callout >}}

This is the bread and butter setup that converts IDs into trigger values. From here, we can add, modify, and optimize some aspects about it to improve it.

## Ratios

Sometimes it may not be desirable to move units exactly as indicated by IDs, but perhaps for larger chunks. This is doable in two ways:

1. Scale your inputs before feeding into the yes-no chain
2. Make all your move triggers... move more

A combination of these two will be useful for certain conversion setups. I will mainly demonstrate the use of ratios with the first method.

{{< callout context="note" icon="outline/photo" >}}

(A thorn monster with an arrow pointing to the space 3 grid units right)

{{< /callout >}}

Suppose you want to move an object 3 grid blocks to the right. Since 1 block is 10 move units, moving 3 grid blocks just means moving 30 move units. This just means you multiply the input number by 10.

{{< callout context="note" icon="outline/photo" >}}

`I1 = I1 · 10.000`.

{{< /callout >}}

## Precision

If you look closely at the Rotate trigger, you might have noticed that the "rotate" trigger accepts decimal inputs. This is a problem since most of the values you've worked with only accept whole numbers. Oh no!

Luckily, there's a way to fix this. Instead of making 1 correspond to $1^{\circ}$, we can make it so that it only moves $0.1^{\circ}$. We would now need to input 10 for it to rotate the same $1^{\circ}$ as before. This is the second method, moving (or rotating) less for every input.

Combined with the first method, this gives us a way to input decimal values and get decimal-value rotations.

{{< callout context="success" title="12. Precision Rotation" icon="outline/movie" >}}

T:1=35.5

Degrees: `0.10`

Degrees: `0.20`

Degrees: `0.40`

Degrees: `0.80`

Degrees: `1.60`

Degrees: `3.20`

Degrees: `6.40`

Degrees: `12.80`

Degrees: `25.60`

Degrees: `51.20`

Degrees: `102.40`

Degrees: `204.80`

These are our doubling values...

`T1 = T1 · 10.000`

Our input rotates 355 units, or 35.5 degrees.

▶️

Double-check the provided rotation.

{{< /callout >}}

One other potential use case for more granular control over movement involves using the "Small Step" option in the move trigger

{{< callout context="tip" title="Small Step" icon="outline/edit" >}}

Quoting from the [Move & Rotate](/docs/guides/triggers-1/move-rotate/#1-move-trigger) guide:

> Enabling **Small Step** will make your input values three times smaller, so inputting “+30” into the X input will move your object 1 block to the right instead of 3.

{{< /callout >}}

This allows us to increase our movement precision by a factor of 3. Here is how it works:

{{< callout context="success" title="13. Precision Movement" icon="outline/movie" >}}

T:1=4.68

Move X: `1`

Move X: `2`

Move X: `4`

Move X: `8`

Move X: `16`

Move X: `32`

Move X: `64`

Move X: `128`

Move X: `256`

Move X: `512`

Move X: `1024`

Move X: `2048`

These are our doubling values...

`T1 = T1 · 30.000`

Our input moves 139 small units, or 46.33 large units.

▶️

Double-check the provided movement.

{{< /callout >}}

These changes will allow our setup to convert numerical IDs into trigger values however we want, with the most precision the game allows. We will now cover one of the most interesting applications that using IDs as trigger values has.

## Coordinate Systems

Coordinates operate on one simple basis: Every pixel on your screen has two numbers that intuitively tell where it is.

There are two main methods to describe position, both implemented by GD triggers:

1. **Cartesian:** Move a distance across (X), and another up and down (Y). This is how Niko moves in [OneShot](https://store.steampowered.com/app/420530/OneShot/).
2. **Polar:** Look at somewhere (θ), then move in that direction (r). This is common with 3D first-person games such as [Left 4 Dead 2](https://store.steampowered.com/app/550/Left_4_Dead_2/).

{{< callout context="note" icon="outline/photo" >}}

Illustration for Cartesian + Polar

{{< /callout >}}

All levels have an internal coordinate system, and it is shared by all triggers. For example, the Move trigger moves an object relative to this coordinate system, and the Rotate trigger also takes this system into account for rotations of multiple objects.

However, there is one big caveat: you can't directly read the position of any level object, only change it and guess where it might be. Oh no!

{{< callout context="note" icon="outline/photo" >}}

I don't think, therefore, I don't am. (Kelly brain empty)

{{< /callout >}}

Nevertheless this is not the end of the world when it comes to implementing coordinates. You can set an object to be an aribitrary origin, and then track/reposition other objects relative to it via two ItemIDs.

### Tracking the Player

The idea is that every time the player moves, you update its position to where it currently is. If the player moves 15 units up, you add 15 to its Y-position counter.

This is acheived through four collision sensors on four sides, as well as a player collider. Each time the player collides with one of the sensors, the sensors move one unit to readjust to the player.

{{< callout context="success" title="14. Player Coordinates" icon="outline/movie" >}}

C:1=50 C:2=5

The player starts at $(50, 5)$.

Place a player collider. Enable dynamic block.

Place four collisions 1-4.

Space them apart from the player collider 1 purple unit.

Make a TPS loop _Group 5_

Place an instant collision trigger.

Check if the player collider `11` touches the top sensor `1`.

If true, move the sensor up 1 unit and update position.

Enable Silent on move trigger to avoid bugs.

Do the same for the other 3 sensors.

_Spawn + Multi + Group 5_

▶️

The player's position can now be tracked with ItemIDs.

{{< /callout >}}

As you can see, this system is actually quite versatile! For one, the player collider can track other things than the player. Sensors can also be placed further apart for less precision.

The frequency of this check means that the player collider never escapes the sensors, even at 4x mini wave. Escaping only becomes a problem when measurements become more precise or the loop runs less frequently.

{{< callout context="note" icon="outline/photo" >}}

Kelly caging a random player.

{{< /callout >}}

### Repositioning Objects

We have taken a look at how ID conversion works when moving objects. One chain moves in one direction, so two of them will move in both directions!

Normally, the object will start moving from its current position. To position the object relative to an origin, you can prefix the movement by relocating to the origin object.

{{< callout context="success" title="15. Repositioning Objects" icon="outline/movie" >}}

(A move trigger, then two ID conversion chains)

First, move an object to the origin.

Then, move up (+Y) and right(+X).

▶️

{{< /callout >}}

The example above makes use of one more trick, and that is the sign check! Our movement currently uses 10 bits (10 yes-no questions), meaning we may reserve one of the bits for moving in the opposite direction, leaving the other 9 for the amount.

Because we set the "512" to be negative, our movement range now covers values from $-512$ to $511$. The number is also added by 512 to remove the sign and process the remaining positive bits.

## Using IDs as Spawn Delays

{{< callout context="tip" title="Further Reading: TPS Loops" icon="outline/book" >}}

The main idea behind spawn delays involves creating a [TPS Loop](making-loops/#5-tps-loop), provided in the Making Loops guide.

{{< /callout >}}

The game runs triggers at a constant rate of 240 times within a second, or 240 tps, so a TPS loop will run exactly 240 times in a second.

The method used to create and break the TPS loop will be slightly different in this guide, as we'll be using ItemIDs rather than collision boxes. The core idea should remain the same.

I will make use of an example that pulses the background yelllow after 3.5 seconds, it's my favorite color after all!

{{< callout context="success" title="16. ID As Spawn Delay" icon="outline/movie" >}}
T:1=3.5 (Input in seconds) C:2 (Ticks)

Our input will be provided in seconds.

The number of ticks is multiplied by 240.

`I2 = RND(T1 · 240.000)`

Place a spawn trigger.

Set its delay to a very small number, `0.0001`.

_Spawn + Multi + Group 2_

GID 2 executes when there is still delay.

In that case, decrease the tick by 1. `I2 = I2 - 1.000`

Place a pulse trigger. Pulse it yellow.

_Spawn + Group 3_

To the left of it, place an item compare trigger

It functions as the initial comparison.

`I2 == 0.000`

If there are remaining ticks, call the spawn trigger. → GID 2

If there are none, call the pulse trigger. ↳ GID 3

{{< /callout >}}

Similar to the collision example, this example sets up a loop that self-activates every single tick, only now we have introduced a different break condition involving an ItemID. Think of it like an hourglass: You flip it to start the timer (adding ticks), and it ends once the sand runs out (there are no more ticks).

{{< callout context="note" icon="outline/photo" >}}

If each tick is a grain of sand, how long will they last? (Kelly watching an hourglass)

{{< /callout >}}

{{< callout context="tip" title="Second vs tick delays" icon="outline/book" >}}

A 0.0001s spawn loop by itself fails after 2 iterations. This is because spawn triggers are **second-accurate**. More information can be found in the [Spawn](/docs/guides/triggers-1/spawn/) trigger guide.

Placing an item compare trigger allows the spawn trigger to adjust its second delay and align itself onto game ticks.

{{< /callout >}}

# Appendix

## Reference Implementations

A list of useful functions presented in this guide.
The code snippets provided can be copied and pasted directly into the game.

### Background by Color ID

- **Entry Point:** Group 4
- **Extra Groups:** 6-12

```txt
1,3620,2,3045,3,495,20,3,57,4,155,1,62,1,87,1,36,1,80,1,51,6,476,1,479,1,483,1,480,3,481,3;1,899,2,3045,3,435,20,3,57,6,155,1,62,1,87,1,36,1,7,255,8,0,9,0,10,0.5,35,1,23,1000;1,3620,2,3135,3,495,20,3,57,4,155,1,62,1,87,1,36,1,80,1,51,7,476,1,479,1,483,2,480,3,481,3;1,899,2,3135,3,435,20,3,57,7,155,1,62,1,87,1,36,1,7,255,8,128,9,0,10,0.5,35,1,23,1000;1,3620,2,3225,3,495,20,3,57,4,155,1,62,1,87,1,36,1,80,1,51,8,476,1,479,1,483,3,480,3,481,3;1,899,2,3585,3,435,20,3,57,12,155,1,62,1,87,1,36,1,7,160,8,0,9,255,10,0.5,35,1,23,1000;1,3620,2,3315,3,495,20,3,57,4,155,1,62,1,87,1,36,1,80,1,51,9,476,1,479,1,483,4,480,3,481,3;1,899,2,3225,3,435,20,3,57,8,155,1,62,1,87,1,36,1,7,255,8,255,9,0,10,0.5,35,1,23,1000;1,3620,2,3405,3,495,20,3,57,4,155,1,62,1,87,1,36,1,80,1,51,10,476,1,479,1,483,5,480,3,481,3;1,899,2,3315,3,435,20,3,57,9,155,1,62,1,87,1,36,1,7,0,8,255,9,0,10,0.5,35,1,23,1000;1,3620,2,3495,3,495,20,3,57,4,155,1,62,1,87,1,36,1,80,1,51,11,476,1,479,1,483,6,480,3,481,3;1,899,2,3405,3,435,20,3,57,10,155,1,62,1,87,1,36,1,7,0,8,193,9,255,10,0.5,35,1,23,1000;1,3620,2,3585,3,495,20,3,57,4,155,1,24,7,62,1,87,1,36,1,80,1,51,12,476,1,479,1,483,7,480,3,481,3;1,899,2,3495,3,435,20,3,57,11,155,1,62,1,87,1,36,1,7,63,8,0,9,255,10,0.5,35,1,23,1000;
```

### Binary Stacked Move, Small Step

- **Entry Point:** Group 5
- **Target:** Group 10
- **Extra Groups:** 11-20

```txt
1,3620,2,4095,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,51,11,476,1,479,1,483,512,480,3,481,3,482,2;1,1817,2,4095,3,375,20,3,57,11,155,1,62,1,87,1,36,1,80,1,77,-512,449,1;1,901,2,4095,3,345,20,3,57,11,155,1,62,1,87,1,36,1,51,10,28,512,29,0,10,1,30,0,85,2,393,1;1,1268,2,4035,3,375,20,3,155,1,11,1,36,1,51,5;1,3620,2,4185,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,51,12,476,1,479,1,483,256,480,3,481,3,482,2;1,1817,2,4185,3,375,20,3,57,12,155,1,62,1,87,1,36,1,80,1,77,-256,449,1;1,901,2,4185,3,345,20,3,57,12,155,1,62,1,87,1,36,1,51,10,28,256,29,0,10,1,30,0,85,2,393,1;1,3620,2,4275,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,51,13,476,1,479,1,483,128,480,3,481,3,482,2;1,1817,2,4275,3,375,20,3,57,13,155,1,62,1,87,1,36,1,80,1,77,-128,449,1;1,901,2,4275,3,345,20,3,57,13,155,1,62,1,87,1,36,1,51,10,28,128,29,0,10,1,30,0,85,2,393,1;1,3620,2,4365,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,51,14,476,1,479,1,483,64,480,3,481,3,482,2;1,1817,2,4365,3,375,20,3,57,14,155,1,62,1,87,1,36,1,80,1,77,-64,449,1;1,901,2,4365,3,345,20,3,57,14,155,1,62,1,87,1,36,1,51,10,28,64,29,0,10,1,30,0,85,2,393,1;1,3620,2,4455,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,51,15,476,1,479,1,483,32,480,3,481,3,482,2;1,1817,2,4455,3,375,20,3,57,15,155,1,62,1,87,1,36,1,80,1,77,-32,449,1;1,901,2,4455,3,345,20,3,57,15,155,1,62,1,87,1,36,1,51,10,28,32,29,0,10,1,30,0,85,2,393,1;1,3620,2,4545,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,51,16,476,1,479,1,483,16,480,3,481,3,482,2;1,1817,2,4545,3,375,20,3,57,16,155,1,62,1,87,1,36,1,80,1,77,-16,449,1;1,901,2,4545,3,345,20,3,57,16,155,1,62,1,87,1,36,1,51,10,28,16,29,0,10,1,30,0,85,2,393,1;1,3620,2,4635,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,51,17,476,1,479,1,483,8,480,3,481,3,482,2;1,1817,2,4635,3,375,20,3,57,17,155,1,62,1,87,1,36,1,80,1,77,-8,449,1;1,901,2,4635,3,345,20,3,57,17,155,1,62,1,87,1,36,1,51,10,28,8,29,0,10,1,30,0,85,2,393,1;1,914,2,4635,3,475,20,3,155,4,6,315,128,0.75,129,0.75,31,OA==;1,914,2,4549,3,480,20,3,155,4,6,315,128,0.75,129,0.75,31,MTY=;1,914,2,4459,3,480,20,3,155,4,6,315,128,0.75,129,0.75,31,MzI=;1,914,2,4369,3,480,20,3,155,4,6,315,128,0.75,129,0.75,31,NjQ=;1,914,2,4283,3,485,20,3,155,4,6,315,128,0.75,129,0.75,31,MTI4;1,914,2,4193,3,485,20,3,155,4,6,315,128,0.75,129,0.75,31,MjU2;1,914,2,4103,3,485,20,3,155,4,6,315,128,0.75,129,0.75,31,NTEy;1,1817,2,4725,3,375,20,3,57,18,155,1,62,1,87,1,36,1,80,1,77,-4,449,1;1,901,2,4725,3,345,20,3,57,18,155,1,62,1,87,1,36,1,51,10,28,4,29,0,10,1,30,0,85,2,393,1;1,3620,2,4725,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,51,18,476,1,479,1,483,4,480,3,481,3,482,2;1,914,2,4725,3,475,20,3,155,4,6,315,128,0.75,129,0.75,31,NA==;1,1817,2,4815,3,375,20,3,57,19,155,1,62,1,87,1,36,1,80,1,77,-2,449,1;1,901,2,4815,3,345,20,3,57,19,155,1,62,1,87,1,36,1,51,10,28,2,29,0,10,1,30,0,85,2,393,1;1,3620,2,4815,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,51,19,476,1,479,1,483,2,480,3,481,3,482,2;1,914,2,4815,3,475,20,3,155,4,6,315,128,0.75,129,0.75,31,Mg==;1,1817,2,4905,3,375,20,3,57,20,155,1,62,1,87,1,36,1,80,1,77,-1,449,1;1,901,2,4905,3,345,20,3,57,20,155,1,62,1,87,1,36,1,51,10,28,1,29,0,10,1,30,0,85,2,393,1;1,3620,2,4905,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,51,20,476,1,479,1,483,1,480,3,481,3,482,2;1,914,2,4905,3,474,20,3,155,4,6,315,128,0.75,129,0.75,31,MQ==;1,3619,2,4035,3,435,20,3,57,5,155,1,62,1,87,1,36,1,80,1,476,2,478,1,51,1,479,30,481,1,482,3;1,914,2,4067.5,3,510,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STEgPSBUMSAqIDMwLjAwMA==;
```

### Binary Stacked Rotate, 10× Precision

- **Entry Point:** Group 33
- **Target:** Group 10
- **Extra Groups:** 21-32

```txt
1,1817,2,5505,3,375,20,3,57,30,155,1,62,1,87,1,36,1,80,3,77,-512,449,1;1,1817,2,5565,3,375,20,3,57,29,155,1,62,1,87,1,36,1,80,3,77,-256,449,1;1,1817,2,5625,3,375,20,3,57,28,155,1,62,1,87,1,36,1,80,3,77,-128,449,1;1,1817,2,5685,3,375,20,3,57,27,155,1,62,1,87,1,36,1,80,3,77,-64,449,1;1,1817,2,5745,3,375,20,3,57,26,155,1,62,1,87,1,36,1,80,3,77,-32,449,1;1,1817,2,5805,3,375,20,3,57,25,155,1,62,1,87,1,36,1,80,3,77,-16,449,1;1,1817,2,5865,3,375,20,3,57,24,155,1,62,1,87,1,36,1,80,3,77,-8,449,1;1,1817,2,5925,3,375,20,3,57,23,155,1,62,1,87,1,36,1,80,3,77,-4,449,1;1,1817,2,5985,3,375,20,3,57,22,155,1,62,1,87,1,36,1,80,3,77,-2,449,1;1,1817,2,6045,3,375,20,3,57,21,155,1,62,1,87,1,36,1,80,3,77,-1,449,1;1,1817,2,5445,3,375,20,3,57,31,155,1,62,1,87,1,36,1,80,3,77,-1024,449,1;1,1817,2,5385,3,375,20,3,57,32,155,1,62,1,87,1,36,1,80,3,77,-2048,449,1;1,914,2,5869,3,480,20,3,155,4,6,315,128,0.75,129,0.75,31,MC44;1,914,2,5809,3,480,20,3,155,4,6,315,128,0.75,129,0.75,31,MS42;1,914,2,5749,3,480,20,3,155,4,6,315,128,0.75,129,0.75,31,My4y;1,914,2,5689,3,480,20,3,155,4,6,315,128,0.75,129,0.75,31,Ni40;1,914,2,5633,3,485,20,3,155,4,6,315,128,0.75,129,0.75,31,MTIuOA==;1,914,2,5573,3,485,20,3,155,4,6,315,128,0.75,129,0.75,31,MjUuNg==;1,914,2,5513,3,485,20,3,155,4,6,315,128,0.75,129,0.75,31,NTEuMg==;1,914,2,5929,3,480,20,3,155,4,6,315,128,0.75,129,0.75,31,MC40;1,914,2,5989,3,480,20,3,155,4,6,315,128,0.75,129,0.75,31,MC4y;1,914,2,6049,3,479,20,3,155,4,6,315,128,0.75,129,0.75,31,MC4x;1,914,2,5457.5,3,490,20,3,155,4,6,315,128,0.75,129,0.75,31,MTAyLjQ=;1,914,2,5397.5,3,490,20,3,155,4,6,-45,128,0.75,129,0.75,31,MjA0Ljg=;1,3620,2,5505,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,3,51,30,476,1,479,1,483,512,480,3,481,3,482,2;1,3620,2,5565,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,3,51,29,476,1,479,1,483,256,480,3,481,3,482,2;1,3620,2,5625,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,3,51,28,476,1,479,1,483,128,480,3,481,3,482,2;1,3620,2,5685,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,3,51,27,476,1,479,1,483,64,480,3,481,3,482,2;1,3620,2,5745,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,3,51,26,476,1,479,1,483,32,480,3,481,3,482,2;1,3620,2,5805,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,3,51,25,476,1,479,1,483,16,480,3,481,3,482,2;1,3620,2,5865,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,3,51,24,476,1,479,1,483,8,480,3,481,3,482,2;1,3620,2,5925,3,435,20,3,57,33,155,1,25,2,24,5,62,1,87,1,36,1,80,3,51,23,476,1,479,1,483,4,480,3,481,3,482,2;1,3620,2,5985,3,435,20,3,57,33,155,1,25,2,24,5,62,1,87,1,36,1,80,3,51,22,476,1,479,1,483,2,480,3,481,3,482,2;1,3620,2,6045,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,3,51,21,476,1,479,1,483,1,480,3,481,3,482,2;1,3620,2,5445,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,3,51,31,476,1,479,1,483,1024,480,3,481,3,482,2;1,3620,2,5385,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,3,51,32,476,1,479,1,483,2048,480,3,481,3,482,2;1,1346,2,5385,3,345,20,3,57,32,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,204.8;1,1346,2,5445,3,345,20,3,57,31,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,102.4;1,1346,2,5505,3,345,20,3,57,30,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,51.2;1,1346,2,5565,3,345,20,3,57,29,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,25.6;1,1346,2,5625,3,345,20,3,57,28,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,12.8;1,1346,2,5685,3,345,20,3,57,27,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,6.4;1,1346,2,5745,3,345,20,3,57,26,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,3.2;1,1346,2,5805,3,345,20,3,57,25,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,1.6;1,1346,2,5865,3,345,20,3,57,24,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,0.8;1,1346,2,5925,3,345,20,3,57,23,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,0.4;1,1346,2,5985,3,345,20,3,57,22,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,0.2;1,1346,2,6045,3,345,20,3,57,21,155,1,62,1,87,1,36,1,51,10,10,0.5,85,2,68,0.1;1,1268,2,5265,3,375,20,3,155,1,11,1,36,1,51,33;1,3619,2,5325,3,435,20,3,57,33,155,1,62,1,87,1,36,1,80,1,476,2,478,1,51,3,479,10,481,1,482,3;1,914,2,5357.5,3,510,20,3,155,13,6,-45,21,9,128,0.5,129,0.5,31,STMgPSBUMSAqIDEwLjAwMA==;
```

### Ticks per Second Loop

- **Entry Point:** Group 39
- **Target:** Group 38 (Included)
- **Extra Groups:** 34-37, 40
- **Extra Counters:** I4, I5
- **Notes:** The player should spawn inside of the collision boxes. Additionally, extra counters can be set at the start.

```txt
1,901,2,6375,3,675,20,3,57,34,155,1,62,1,87,1,36,1,51,38,28,3,29,0,10,0,30,0,85,2,544,1;1,1817,2,6375,3,585,20,3,57,34,155,1,62,1,87,1,36,1,80,4,77,1,449,1;1,901,2,6435,3,675,20,3,57,35,155,1,62,1,87,1,36,1,51,38,28,-3,29,0,10,0,30,0,85,2,544,1;1,1817,2,6435,3,585,20,3,57,35,155,1,62,1,87,1,36,1,80,4,77,-1,449,1;1,901,2,6495,3,675,20,3,57,36,155,1,62,1,87,1,36,1,51,38,28,0,29,3,10,0,30,0,85,2,544,1;1,1817,2,6495,3,585,20,3,57,36,155,1,62,1,87,1,36,1,80,5,77,1,449,1;1,901,2,6555,3,675,20,3,57,37,155,1,62,1,87,1,36,1,51,38,28,0,29,-3,10,0,30,0,85,2,544,1;1,1817,2,6555,3,585,20,3,57,37,155,1,62,1,87,1,36,1,80,5,77,-1,449,1;1,3609,2,6375,3,735,20,3,57,39,155,1,62,1,87,1,36,1,51,34,95,2,138,1,600,1;1,3609,2,6435,3,735,20,3,57,39,155,1,62,1,87,1,36,1,51,35,95,4,138,1,600,1;1,3609,2,6495,3,735,20,3,57,39,155,1,62,1,87,1,36,1,51,36,95,1,138,1,600,1;1,3609,2,6555,3,735,20,3,57,39,155,1,62,1,87,1,36,1,51,37,95,3,138,1,600,1;1,1268,2,6615,3,735,20,3,57,39,155,1,62,1,87,1,36,1,51,40,63,0.0001;1,1912,2,6675,3,735,20,3,57,40,155,1,62,1,87,1,36,1,51,39,10,100;1,1268,2,6225,3,735,20,3,155,1,11,1,36,1,51,39;1,914,2,6381,3,645,20,3,155,4,6,45,21,1,128,0.5,129,0.5,31,WCsx;1,914,2,6441,3,645,20,3,155,4,6,45,21,1,128,0.5,129,0.5,31,WC0x;1,914,2,6501,3,645,20,3,155,4,6,45,21,1,128,0.5,129,0.5,31,WSsx;1,914,2,6561,3,645,20,3,155,4,6,45,21,1,128,0.5,129,0.5,31,WS0x;1,914,2,6405,3,525,20,3,155,13,6,45,21,9,128,0.5,129,0.5,31,STQgPSBJNCArIDEuMDAw;1,914,2,6465,3,525,20,3,155,13,6,45,21,9,128,0.5,129,0.5,31,STQgPSBJNCAtIDEuMDAw;1,914,2,6525,3,525,20,3,155,13,6,45,21,9,128,0.5,129,0.5,31,STUgPSBJNSArIDEuMDAw;1,914,2,6585,3,525,20,3,155,13,6,45,21,9,128,0.5,129,0.5,31,STUgPSBJNSAtIDEuMDAw;1,1816,2,6195,3,348,20,3,57,38,155,1,36,1,80,1;1,1816,2,6228,3,315,20,3,57,38,155,1,36,1,80,2;1,1816,2,6195,3,282,20,3,57,38,155,1,36,1,80,3;1,1816,2,6162,3,315,20,3,57,38,155,1,36,1,80,4;
```

### Object Repositioning

- **Entry Point:** Group 61
- **Target:** Group 63
- **Extra Groups:** 41-60
- **Extra Counters:** I4, I5

```txt
1,3609,2,6375,3,735,20,3,57,39,155,1,62,1,87,1,36,1,51,34,95,2,138,1,600,1;1,3620,2,7875,3,615,20,3,57,61,155,1,62,1,87,1,36,1,80,5,51,51,476,1,479,1,480,3,481,3,482,3;1,901,2,7875,3,555,20,3,57,51,155,1,62,1,87,1,36,1,51,63,28,0,29,-1536,10,0.5,30,0,85,2;1,1817,2,7875,3,525,20,3,57,51,155,1,62,1,87,1,36,1,80,5,77,512,449,1;1,901,2,7935,3,555,20,3,57,52,155,1,62,1,87,1,36,1,51,63,28,0,29,768,10,0.5,30,0,85,2;1,1817,2,7935,3,525,20,3,57,52,155,1,62,1,87,1,36,1,80,5,77,-256,449,1;1,901,2,7995,3,555,20,3,57,53,155,1,62,1,87,1,36,1,51,63,28,0,29,384,10,0.5,30,0,85,2;1,1817,2,7995,3,525,20,3,57,53,155,1,62,1,87,1,36,1,80,5,77,-128,449,1;1,901,2,8055,3,555,20,3,57,54,155,1,62,1,87,1,36,1,51,63,28,0,29,192,10,0.5,30,0,85,2;1,1817,2,8055,3,525,20,3,57,54,155,1,62,1,87,1,36,1,80,5,77,-64,449,1;1,901,2,8115,3,555,20,3,57,55,155,1,62,1,87,1,36,1,51,63,28,0,29,96,10,0.5,30,0,85,2;1,1817,2,8115,3,525,20,3,57,55,155,1,62,1,87,1,36,1,80,5,77,-32,449,1;1,901,2,8175,3,555,20,3,57,56,155,1,62,1,87,1,36,1,51,63,28,0,29,48,10,0.5,30,0,85,2;1,1817,2,8175,3,525,20,3,57,56,155,1,62,1,87,1,36,1,80,5,77,-16,449,1;1,901,2,8235,3,555,20,3,57,57,155,1,62,1,87,1,36,1,51,63,28,0,29,24,10,0.5,30,0,85,2;1,1817,2,8235,3,525,20,3,57,57,155,1,62,1,87,1,36,1,80,5,77,-8,449,1;1,901,2,8295,3,555,20,3,57,58,155,1,62,1,87,1,36,1,51,63,28,0,29,12,10,0.5,30,0,85,2;1,1817,2,8295,3,525,20,3,57,58,155,1,62,1,87,1,36,1,80,5,77,-4,449,1;1,901,2,8355,3,555,20,3,57,59,155,1,62,1,87,1,36,1,51,63,28,0,29,6,10,0.5,30,0,85,2;1,1817,2,8355,3,525,20,3,57,59,155,1,62,1,87,1,36,1,80,5,77,-2,449,1;1,901,2,8415,3,555,20,3,57,60,155,1,62,1,87,1,36,1,51,63,28,0,29,3,10,0.5,30,0,85,2;1,1817,2,8415,3,525,20,3,57,60,155,1,62,1,87,1,36,1,80,5,77,-1,449,1;1,3620,2,7935,3,615,20,3,57,61,155,1,62,1,87,1,36,1,80,5,51,52,476,1,479,1,483,256,480,3,481,3,482,2;1,3620,2,7995,3,615,20,3,57,61,155,1,62,1,87,1,36,1,80,5,51,53,476,1,479,1,483,128,480,3,481,3,482,2;1,3620,2,8055,3,615,20,3,57,61,155,1,62,1,87,1,36,1,80,5,51,54,476,1,479,1,483,64,480,3,481,3,482,2;1,3620,2,8115,3,615,20,3,57,61,155,1,62,1,87,1,36,1,80,5,51,55,476,1,479,1,483,32,480,3,481,3,482,2;1,3620,2,8175,3,615,20,3,57,61,155,1,62,1,87,1,36,1,80,5,51,56,476,1,479,1,483,16,480,3,481,3,482,2;1,3620,2,8235,3,615,20,3,57,61,155,1,62,1,87,1,36,1,80,5,51,57,476,1,479,1,483,8,480,3,481,3,482,2;1,3620,2,8295,3,615,20,3,57,61,155,1,62,1,87,1,36,1,80,5,51,58,476,1,479,1,483,4,480,3,481,3,482,2;1,3620,2,8355,3,615,20,3,57,61,155,1,62,1,87,1,36,1,80,5,51,59,476,1,479,1,483,2,480,3,481,3,482,2;1,3620,2,8415,3,615,20,3,57,61,155,1,62,1,87,1,36,1,80,5,51,60,476,1,479,1,483,1,480,3,481,3,482,2;1,914,2,8239,3,656,20,3,155,4,6,315,128,0.5,129,0.5,31,MC44;1,914,2,8179,3,656,20,3,155,4,6,315,128,0.5,129,0.5,31,MS42;1,914,2,8119,3,656,20,3,155,4,6,315,128,0.5,129,0.5,31,My4y;1,914,2,8059,3,656,20,3,155,4,6,315,128,0.5,129,0.5,31,Ni40;1,914,2,8003,3,660,20,3,155,4,6,315,128,0.5,129,0.5,31,MTIuOA==;1,914,2,7943,3,660,20,3,155,4,6,315,128,0.5,129,0.5,31,MjUuNg==;1,914,2,8299,3,656,20,3,155,4,6,315,128,0.5,129,0.5,31,MC40;1,914,2,8359,3,656,20,3,155,4,6,315,128,0.5,129,0.5,31,MC4y;1,914,2,8419,3,655,20,3,155,4,6,315,128,0.5,129,0.5,31,MC4x;1,914,2,7883,3,658,20,3,155,9,6,315,21,8,128,0.5,129,0.5,31,LTUxLjI=;1,3620,2,7875,3,405,20,3,57,61,155,1,62,1,87,1,36,1,80,4,51,41,476,1,479,1,480,3,481,3,482,3;1,901,2,7875,3,345,20,3,57,41,155,1,62,1,87,1,36,1,51,63,28,-1536,29,0,10,0.5,30,0,85,2;1,1817,2,7875,3,315,20,3,57,41,155,1,62,1,87,1,36,1,80,4,77,512,449,1;1,901,2,7935,3,345,20,3,57,42,155,1,62,1,87,1,36,1,51,63,28,768,29,0,10,0.5,30,0,85,2;1,1817,2,7935,3,315,20,3,57,42,155,1,62,1,87,1,36,1,80,4,77,-256,449,1;1,901,2,7995,3,345,20,3,57,43,155,1,62,1,87,1,36,1,51,63,28,384,29,0,10,0.5,30,0,85,2;1,1817,2,7995,3,315,20,3,57,43,155,1,62,1,87,1,36,1,80,4,77,-128,449,1;1,901,2,8055,3,345,20,3,57,44,155,1,62,1,87,1,36,1,51,63,28,192,29,0,10,0.5,30,0,85,2;1,1817,2,8055,3,315,20,3,57,44,155,1,62,1,87,1,36,1,80,4,77,-64,449,1;1,901,2,8115,3,345,20,3,57,45,155,1,62,1,87,1,36,1,51,63,28,96,29,0,10,0.5,30,0,85,2;1,1817,2,8115,3,315,20,3,57,45,155,1,62,1,87,1,36,1,80,4,77,-32,449,1;1,901,2,8175,3,345,20,3,57,46,155,1,62,1,87,1,36,1,51,63,28,48,29,0,10,0.5,30,0,85,2;1,1817,2,8175,3,315,20,3,57,46,155,1,62,1,87,1,36,1,80,4,77,-16,449,1;1,901,2,8235,3,345,20,3,57,47,155,1,62,1,87,1,36,1,51,63,28,24,29,0,10,0.5,30,0,85,2;1,1817,2,8235,3,315,20,3,57,47,155,1,62,1,87,1,36,1,80,4,77,-8,449,1;1,901,2,8295,3,345,20,3,57,48,155,1,62,1,87,1,36,1,51,63,28,12,29,0,10,0.5,30,0,85,2;1,1817,2,8295,3,315,20,3,57,48,155,1,62,1,87,1,36,1,80,4,77,-4,449,1;1,901,2,8355,3,345,20,3,57,49,155,1,62,1,87,1,36,1,51,63,28,6,29,0,10,0.5,30,0,85,2;1,1817,2,8355,3,315,20,3,57,49,155,1,62,1,87,1,36,1,80,4,77,-2,449,1;1,901,2,8415,3,345,20,3,57,50,155,1,62,1,87,1,36,1,51,63,28,3,29,0,10,0.5,30,0,85,2;1,1817,2,8415,3,315,20,3,57,50,155,1,62,1,87,1,36,1,80,4,77,-1,449,1;1,3620,2,7935,3,405,20,3,57,61,155,1,62,1,87,1,36,1,80,4,51,42,476,1,479,1,483,256,480,3,481,3,482,2;1,3620,2,7995,3,405,20,3,57,61,155,1,62,1,87,1,36,1,80,4,51,43,476,1,479,1,483,128,480,3,481,3,482,2;1,3620,2,8055,3,405,20,3,57,61,155,1,62,1,87,1,36,1,80,4,51,44,476,1,479,1,483,64,480,3,481,3,482,2;1,3620,2,8115,3,405,20,3,57,61,155,1,62,1,87,1,36,1,80,4,51,45,476,1,479,1,483,32,480,3,481,3,482,2;1,3620,2,8175,3,405,20,3,57,61,155,1,62,1,87,1,36,1,80,4,51,46,476,1,479,1,483,16,480,3,481,3,482,2;1,3620,2,8235,3,405,20,3,57,61,155,1,62,1,87,1,36,1,80,4,51,47,476,1,479,1,483,8,480,3,481,3,482,2;1,3620,2,8295,3,405,20,3,57,61,155,1,62,1,87,1,36,1,80,4,51,48,476,1,479,1,483,4,480,3,481,3,482,2;1,3620,2,8355,3,405,20,3,57,61,155,1,62,1,87,1,36,1,80,4,51,49,476,1,479,1,483,2,480,3,481,3,482,2;1,3620,2,8415,3,405,20,3,57,61,155,1,62,1,87,1,36,1,80,4,51,50,476,1,479,1,483,1,480,3,481,3,482,2;1,914,2,8239,3,446,20,3,155,4,6,315,128,0.5,129,0.5,31,MC44;1,914,2,8179,3,446,20,3,155,4,6,315,128,0.5,129,0.5,31,MS42;1,914,2,8119,3,446,20,3,155,4,6,315,128,0.5,129,0.5,31,My4y;1,914,2,8059,3,446,20,3,155,4,6,315,128,0.5,129,0.5,31,Ni40;1,914,2,8003,3,450,20,3,155,4,6,315,128,0.5,129,0.5,31,MTIuOA==;1,914,2,7943,3,450,20,3,155,4,6,315,128,0.5,129,0.5,31,MjUuNg==;1,914,2,8299,3,446,20,3,155,4,6,315,128,0.5,129,0.5,31,MC40;1,914,2,8359,3,446,20,3,155,4,6,315,128,0.5,129,0.5,31,MC4y;1,914,2,8419,3,445,20,3,155,4,6,315,128,0.5,129,0.5,31,MC4x;1,914,2,7883,3,448,20,3,155,9,6,315,21,8,128,0.5,129,0.5,31,LTUxLjI=;1,901,2,7815,3,345,20,3,57,61,155,1,62,1,87,1,36,1,51,63,28,0,29,0,10,0,30,0,85,2,71,62,100,1,544,1;1,914,2,7875,3,799,20,3,155,9,6,-90,21,8,31,TmVnYXRpdmUgQ2hlY2s=;1,914,2,7815,3,405,20,3,155,4,31,WCAtPg==;1,914,2,7815,3,615,20,3,155,4,31,WSAtPg==;
```
