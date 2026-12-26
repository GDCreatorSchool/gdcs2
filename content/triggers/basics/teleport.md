---
draft: false
authors:
  - notamoderatr
  - tdp9
title: Teleport
seo:
  title: How to Use The Teleport Trigger in Geometry Dash
  description: Learn how to teleport the player in Geometry Dash.
  canonical: ""
  noindex: false
weight: 3300
date: 2024-07-19T00:00:00.000Z
contributors:
  - notamoderatr
  - tdp9
description: This guide explains how to control the player's location using Teleport triggers.
tags:
  - Grade 1
  - Gameplay Triggers
---

{{< callout context="note" title="TLDR - What this guide covers" icon="outline/info-circle" >}}

- The Teleport Trigger teleports the player to a specified Group ID. There are also many options to customize the behavior of the trigger.

{{< /callout >}}

---

# 1: Teleport Trigger

{{< img src="images/gd-emotes/triggers/teleport.png" class="emote">}} The Teleport Trigger teleports the player to the position of an object with a target Group ID. If multiple objects have the Group ID, a random one will be chosen to be teleported to. The blue unlinked teleport portal in the orb tab has the same options as this trigger.

**Teleport Triggers only work on Player 1, as of the time of writing.** If you wish to teleport the second player (e.g. for a dual), you need to use the normal teleport portal.

{{< youtube LP7mvG8ROyE >}}

- **Gravity:** Allows you to determine if the player's gravity is normal, upside-down, or switched between the two on teleport.
- **Rotate Force:** Sets the force applied to the player when teleported. This force is done at the angle the target object’s rotation is at. Rotating the trigger itself can have an effect on this force as well.
- **Static Force:** Sets the player's exit force to a set value. Enabling “Additive” will add the specified force to the player’s current force instead.
- **Redirect Force:** Multiplies the player’s force by the mod value. You can set the minimum and maximum force output using the respective sliders; keeping it at 0 will have it ignored.

{{< youtube qsBNjMI5bo8 >}}

- **Smooth Ease:** Eases the camera to the new teleport position. This operates much like the Smooth Ease option on teleport portals in 2.113.
- **Save Offset:** Offsets the teleport position to the target object based on where the player hits the teleport trigger instead of teleporting them to the center of the target object.

{{< youtube N-8tVyueWy0 >}}

- **Ignore X/Ignore Y:** Teleports you to only the X or Y position of the target object respectively.
- **Instant Camera:** Snaps the camera to the teleported position instantly.
- **Snap Ground:** Useless as of 2.208.
- **Redirect Dash:** Redirects a dash orb into the angle of the target object’s rotation.

{{< youtube 4LjpSZAYof8 >}}
