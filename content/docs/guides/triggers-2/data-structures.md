---
draft: false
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

# Appendix

## Objects

(this is probably its own guide after data structures)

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
