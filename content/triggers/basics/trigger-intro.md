---
draft: false
title: Trigger Intro
weight: 3010
date: 2025-06-05T00:00:00.000Z
description: Triggers are objects which can affect other objects, like making them move or change color. This guide explains some of the basic things all triggers have, and gives some tips for using them well.
authors:
  - komatic5
contributors:
  - komatic5
  - unknown
tags:
  - Grade 1
  - Basic Triggers
seo:
  title: How to Use Geometry Dash Triggers
  description: The basics of what triggers are, how to set them up, and when to use them.
  canonical: ""
  noindex: false
aliases:
  - /docs/guides/triggers-1/trigger-intro/
---

{{< callout context="note" title="TLDR - What this guide covers" icon="outline/info-circle" >}}

- Triggers are objects that change the properties of other objects.
- Some triggers take a certain time to work, known as Duration. Most use Groups, which tell them what objects to target. Some even use special IDs besides groups too.
- To use triggers, decide which one you want, then place it down and set it up. Playtest to make sure the effect works as you expected.

{{< /callout >}}

---

# 1: What Are Triggers?

Triggers are objects that can change the properties of other objects. You can use triggers to make objects change colors, move around, rotate, and so on. In the editor, triggers are just colored circles with a tag and a number on them. However, when you’re playing a level, they are invisible.

At a low level, you can do very simple things with triggers, like in Stereo Madness where only the background and ground colors change. At the most advanced level, you can do seemingly mind-blowing things, like in HOW.

{{< youtube ZUrPev0g1qE >}}

{{< youtube -XcPfH9MDFk >}}

People have even made entire games inside of GD; some examples include Geometry Dash and MasterGame. Triggers made all of these levels possible.

{{< youtube 88HtsbRIWfI >}}

{{< youtube azgK0u-MsNI >}}

# 2: Trigger Features

As you may expect, some triggers are easier to use than others. However, we can categorize them based on what features they have.

One of these features is duration; some triggers work instantly, while others may work over a period of time. **The time a trigger takes to work** is known as its **duration**. You can see how long a trigger’s duration is by going to Editor Settings and enabling Duration Lines.

Another one is groups. **Groups** allow you to **specify what objects a trigger should target**, and are a part of almost every trigger. We’ll discuss them more in a few lessons.

And yet another one is **Special IDs**. Alongside groups, **some triggers need separate IDs to function properly**. For example, Collision triggers require a group and two Collision Blocks to function. This’ll be covered in later lessons.

# 3: How to Use Triggers

First, decide what you will do with the trigger. If you want to change an object’s color, use a Color trigger. If you want to move it, use a Move trigger. You have a lot of possibilities, but the simpler each action is, the better.

Next, place down the trigger and set it up. Each trigger lets you choose what objects it will target and how it will affect them. We’ll show you how each of the triggers works in each guide.

Finally, test if the trigger did what you want. Remember that some triggers don’t work without playtesting in the editor or in-game. You may need to adjust its options before getting a satisfying result.
