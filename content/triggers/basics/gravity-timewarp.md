---
draft: false
authors:
  - notamoderatr
  - tdp9
title: Gravity & Timewarp
seo:
  title: How to Use Gravity and Timewarp Triggers in Geometry Dash
  description: Learn how Gravity and Timewarp triggers change player movement and speed in Geometry Dash.
  canonical: ""
  noindex: false
weight: 3300
date: 2024-07-19T00:00:00.000Z
contributors:
  - notamoderatr
  - tdp9
description: This guide explains how the Gravity & Timewarp triggers work. They let you control the player's gravity and flow of time.
tags:
  - Grade 1
  - Gameplay Triggers
aliases:
  - /docs/guides/triggers-1/gravity-teleport-timewarp/
---

{{< callout context="note" title="TLDR - What this guide covers" icon="outline/info-circle" >}}

- The Gravity Trigger can control the amount of gravity applied to the player or players whether the player is in a dual.
- The Timewarp trigger sets the speed of the game based on a single value. This is incomplete as of 2.206.

{{< /callout >}}

---

# 1: Gravity Trigger

{{< img src="images/gd-emotes/triggers/gravity.png" class="emote">}} The Gravity Trigger changes the amount of gravity inflicted onto the player. Lower values mean a lower gravity and higher ones have higher gravity. This value can be set to a maximum of 2.00.

{{< youtube VDpWQOh8_hg >}}

This trigger has 3 options: P1, P2, and PT. P1 targets Player 1, P2 targets Player 2 if the current gamemode is a dual, and PT targets the player that comes in contact if Touch Triggered is enabled. If all options are disabled, both players will be affected.

{{< youtube fAwEJEViJ04 >}}

# 2: Timewarp Trigger

{{< img src="images/gd-emotes/triggers/time-warp.png" class="emote">}} This trigger speeds up or slows down game speed to a specified value in the 0.10 to 2.00 range. This can affect many things in a level, such as triggers (namely time-related triggers), game physics, etc. This trigger is incomplete as of 2.208, suggested by the triggers UI help button.

**Easings are not possible by default with the trigger;** if you want anything of the sort, you need to place multiple triggers down with different values inside them.

{{< youtube 6PyT0AEI15w >}}
