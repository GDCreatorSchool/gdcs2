---
draft: false
title: Making Functions
weight: 6170
date: 2026-12-23T00:00:00.000Z
description: null
authors:
  - tildeman123
contributors:
  - tildeman123
  - chuckolate
tags:
  - Grade 2
  - Trigger Abstraction
math: true
seo:
  title: How to Use Variables and Functions in Geometry Dash
  description: Learn how  in Geometry Dash and how to use them for math applications.
  canonical: ""
  noindex: false
---

# Motivation

Throughout the previous guides, we've learned how to use loops and logic gates, and also how to reuse setups with spawn remapping. If you've ever programmed before, you might have noticed that many of these concepts look quite familiar. In fact, we can approach Geometry Dash's trigger system just like a programming language!

This series of guides will explain how you can understand triggers in a more abstract way and how to link that to programming concepts, starting with variables and functions.

{{< callout context="note" icon="outline/photo" >}}

Hello! I’m Kelly, your favorite soybean drone! I talk a lot, so don’t mind me if I go too deep!

{{< /callout >}}

# 1. Your First Variable

{{< youtube VHkBpwVvd7A >}}

If you managed to successfully reproduce this, congratulations! You have made what’s known as a **variable**. The details of it are not important for now, but this allows you to have numbers in your level.

Well… sort of. The keen in you might be yelling at me: “This is the 0️⃣ object, you can only make more 0️⃣s from this!”. You’re valid to say that, as we haven’t added anything to this number. Let’s put something in there! Let's start by increasing the counter with a Pickup trigger.

{{< youtube DZqZ6du2r48 >}}

This is one way to change the number, and it works! You can keep playing around with this simple mechanic, who knows, maybe you can get as high as `100`!

{{< callout context="note" icon="outline/photo" >}}

You may already know this, but how do we subtract? What do the other checkboxes do?

{{< /callout >}}

Our first variable is fun to play around, maybe you’ve already found out its biggest and smallest value, and everything interesting in between. Eventually, it too got bored of itself, and oftentimes we can’t just use one number for everything. This is where you’ll want a second number. Two numbers, double the fun!

{{< youtube 81s7Mpp-8bc >}}

You might have noticed that the number doesn’t change when you hit the pickup trigger. You have just made your second variable! Just like before, you can place another Pickup trigger and set ItemID to 2, so when you touch it only that number will change while the other one stays the same.

{{< youtube VLqJwS8JtWM >}}

You can, of course, call them by their ItemID. Variable 1, variable 2, variable 68, so on and so forth. But what if you want to describe what they actually do? _This is where names come in._

{{< callout context="tip" title="Further Reading" icon="outline/book" >}}

The main ID names we'll be using throughout this guide are **Group ID Names, Item ID Names and Timer ID Names**. These will be indicated in the examples as needed.

For more information, refer to the [Using IDs](/docs/guides/the-editor/using-ids/) guide. You are not required to name your variables the same as the guide, but try to name them something memorable so you and other people can easily understand what they do.

{{< /callout >}}

# 2. Your First Function

{{< callout context="note" icon="outline/photo" >}}

Kelly holding 4 color package CDs next to a PlayStation 5.

{{< /callout >}}

It is very fun to play with the systems, but you soon get bored even with two variables. So far you can only do one thing with these numbers every time: add, subtract, multiply, or divide.

{{< callout context="note" icon="outline/photo" >}}

Kelly holding a spawn trigger, with arrows chaining across item edit triggers

{{< /callout >}}

The answer is the humble Spawn Trigger. If you recall from [previous guides](docs/guides/triggers-2/spawn-order/), the spawn trigger runs triggers left to right. This means you can order triggers by the order they run onto a horizontal sequence.

I will take the quick example of doubling and then subtracting 1. This is broken down into two steps, multiplying by 2 and then adding -1. For instance: 2 × 2 = 4, 4 - 1 = 3; quick math. Let’s see the triggers in action:

{{< youtube oxGQdIuAe-k >}}

Congratulations, you have just made your first function in the game!

## Making It Proper

The attentive among you might have noticed that I’m modifying the input and might be yelling at me for creating so-called “side effects”. Functions that directly modify the input are called **in-place** functions, and if you're not careful it can lead to unexpected behavior. We can use the **out-of-place** approach instead, which makes a copy of the input and changes that, and avoids side effects in the original variable. This is why I instructed you to make two variables rather than one, such that the second one can serve as our function’s output.

Let’s revisit our workflow and improve on it a bit. This is what we'll do now:

1. Copy input to output
2. Multiply output by 2
3. Subtract output by 1

The latter two steps are exactly the same as our previous one, but the first one is different. Up to now we’ve only ever added raw numbers, not other variables. Unfortunately, our Pickup trigger cannot accomplish such a task, so I will introduce you to a new trigger, Item Edit.

{{< callout context="caution" title="Note" icon="outline/info-circle" >}}

You can find more information about this trigger in [Item Edit, Comp, & Pers](/docs/guides/triggers-1/item-edit-comp-pers/) guide.

{{< /callout >}}

Observe closely. Our input will be Variable 1, or `I1`, and our output will be Variable 2, or `I2`. The Item Edit trigger will do `I2 = I1 · 2.000`, copying the multiplied value of `I1` into `I2`.

{{< youtube mHS8zvTUTNY >}}

With this, you now have a proper function. The output is now one less than double the input, and the input stays intact, matching up with how out-of-place functions work.

# 3. Wrap Up Example

...
