---
draft: false
title: Other Masks
seo:
  title: How to Use Masks in Geometry Dash Part 3
  description: Learn how to make other types of masks in Geometry Dash.
  canonical: ""
  noindex: false
date: 2023-10-13T00:00:00.000Z
weight: 5170
description: These masks use the principles taught in the prior guides to create more complex effects. You'll notice that they'll use both blending and layering properties, as opposed to just one or the other.
authors:
  - unknown
contributors:
  - unknown
tags:
  - Grade 1
  - Visual Effects
aliases:
  - /docs/guides/deco-1/other-masks/
---

{{< callout context="note" title="TLDR - What this guide covers" icon="outline/info-circle" >}}

- This guide explains some miscellaneous masks, which we didn't cover in the prior guides.
  {{< /callout >}}

# 1: Saturation Cancel Mask

When two complementary colors are layered, their saturation completely cancels out, resulting in a monochromatic gray. For example, red `(255, 0, 0)` and cyan `(0, 255, 255)` combine to make white, a fully unsaturated color.

In order to make two objects with complementary colors, set them to the same color channel, then adjust the HSV of the second object by `±180`. This method guarantees that the colors are completely opposite, rather than using the more imprecise color selector.

{{< img src="https://lh3.googleusercontent.com/d/1Qu8OIIHdJUbbzxfSKU-wDUy700qHDAs9" >}}

{{< img src="https://lh3.googleusercontent.com/d/1C6aJA8rlnxOQfaQ8cdI2X7JfL4-7Er9E" >}}

## Setup

1. Create a pattern consisting of a blending color at around `.50` to `.65x` opacity. Put this on layer B3. For best results, make sure this color is fully saturated.
2. Copy this pattern and make the color of this block hue `±180`. Put this on B1. The end result should be a gray color, completely devoid of saturation.

{{< img src="https://lh3.googleusercontent.com/d/1ByI0KLbC24Co3Md8t1IhcpEIBucSXJZJ" >}}

Only when you put a block in between the designs - preferably gray - is when you can see the mask.

{{< img src="https://lh3.googleusercontent.com/d/171S9SV9jt9kq2FVJzyqcCf_yAeCs5eIm" >}}

Here's an example of how this looks in action.

{{< img src="https://lh3.googleusercontent.com/d/1V72SbUyk7Mks9kICLmUfGuZaLQWJ8QPA" >}}

{{< img src="https://lh3.googleusercontent.com/d/1WuAVrkso_iPfmTcJ_uGCiAwyagpX7WDh" >}}

This mask can make colors look a bit pale, so make sure your background colors and details compensate for that.

## Pros

- Insane range of colors
- Very versatile, can allow for multiple masks
- Widely increasing in popularity

## Cons

- Background colors may look a bit faded
- Masked patterns cannot feature any overlapping
- Can be object heavy

## Examples

- Invinciwolf 2 by WerewolfGD (blocks)

{{< gif src="https://lh3.googleusercontent.com/d/1777jCx1YX51O2akH2AMUU-y3t9PSjf9W" >}}

- Key by ilrell and Swirl

{{< gif src="https://lh3.googleusercontent.com/d/13zCxxQUxEQ5FW0MBWCAPnce-8qEbKpOc" >}}

- Onward Refresh by MrKoolTrix (blocks)

{{< gif src="https://lh3.googleusercontent.com/d/108pJcl_rPMwaOdlwcTn2b_WWmiHbWvzO" >}}

# 2: Color Pair Mask (Blending)

This masking technique is similar to the normal [color pair mask](/docs/guides/deco-1/layering-masks/), however it uses the addition of blending colors to perform its goal. To do this, it sandwiches a gray block between a layer of non-blending colors and another of blending colors.

## Setup

1. Choose a primary color and a secondary color. White is the easiest secondary color to work with due to its useful properties regarding blending.

{{< img src="https://lh3.googleusercontent.com/d/1JpfVNv7CIAXS6hd86UUYxMEZg-KlGj9w" >}}

2. Now create _blending versions_ of these colors. This can be easily done using "Color Copy" in a color channel. Make sure to switch their positions so both colors can show correctly.
3. Layer these at least one layer above the base objects.

{{< img src="https://lh3.googleusercontent.com/d/14NEzFrJyFvtzvO5bqd9-eklhn4YaL7Rq" >}}

4. Overlay the layers. Place a gray block in between these two layers, and if done correctly, both colors will show on the block. Tweak the colors if the background color does not match with the mask color, using the HSV slider.

- _This is not an exact science._ If using a secondary color that isn’t white, the colors will not match 100% correctly. However, given the mask color and base color only connect at corners, it is very difficult to notice.

{{< img src="https://lh3.googleusercontent.com/d/1MLZsyVJap0asOncMkLNONOqH9dtV0ZdF" >}}

Here's how this mask looks in action.

{{< img src="https://lh3.googleusercontent.com/d/1_98pP3VM4kYUYRRPqgK_esnoajVazFmY" >}}

{{< img src="https://lh3.googleusercontent.com/d/1Dqa_lX1gBVeMtAtqzfgB4uiQ412vFgBN" >}}

Using the same method, you can create a large array of color combinations, like here.

Note that the colors are slightly off, as previously stated.

{{< img src="https://lh3.googleusercontent.com/d/1l62WV1I7VP8V-N-dMLBkR4U88BraBSFf" >}}

{{< img src="https://lh3.googleusercontent.com/d/1h-aPQcmTTox0_C5Mrv9jCgwXSGSaxkvM" >}}

## Pros

- Large range of colors
- Blocks can include overlapping

## Cons

- Block designs usually look simplistic
- Tricky to incorporate other colors

## Examples

- ChargeleSS by Optical

{{< gif src="https://lh3.googleusercontent.com/d/1h83wcmWS7aNlNkOzdHKj9rfHQ8DDUAKj" >}}

- Bifurcate by RNBW

{{< gif src="https://lh3.googleusercontent.com/d/1ERKS1oZZ9jM_rO7sGjNrswewEwJxBPO3" >}}

- Zeotrix's part in Teslawolf

{{< gif src="https://lh3.googleusercontent.com/d/1giftl13bNQISOL1jMBoLC9HM_-3o697c" >}}

# 3: Color Pair Mask (Lightened)

This masking method is similar to the [color pair mask](/docs/guides/deco-1/layering-masks/), but instead of darkening overlapping blocks, the end result becomes lighter.

Once again, it uses multiple layers to do this.

## Setup

1. Take a black block and put it on a low layer.
2. Copy-paste it and make the copy blending white at around `0.65` opacity. Put it on a higher layer and the end result should be gray.

{{< img src="https://lh3.googleusercontent.com/d/1077-myvZIk1Licfj3VLrcVHbW0KvNmQY" >}}

- You'll notice when two of these blocks intersect it produces a light gray.

{{< img src="https://lh3.googleusercontent.com/d/1Yxv8QS542nAZAce_xuZjmvUlTNI8ZQGj" >}}

3. Make your structures. Similar to a Background Mask, make a cutout of the gameplay, filling in everything except the block structures.

- Make this around the same dark gray as the color combination, and put it between the two layers.
- Behind this, put a light gray background which should be as identical to the light gray from before as possible.
- The layering is tricky, so make sure to use the labeled layers in the images while learning the effect.

{{< img src="https://lh3.googleusercontent.com/d/15wrvXayiFdIk4gCh7RGfinK1-wpZMF-2" >}}

4. Add details to the blocks using the black and blending objects. These can be whatever you want, as long as it doesn’t overlap.

{{< img src="https://lh3.googleusercontent.com/d/1dVD7_CPdpGT0n1ATU3wkSC3rHZVH1VzD" >}}

You can add color to the effect, by overlaying gradients and low opacity colors. Here, I used a blending cyan gradient and a reddish-pink low opacity overlay, but this can be made much more complex.

{{< img src="https://lh3.googleusercontent.com/d/10Urq_CFw2OcH9FpdEho7JAqEmZNq0-Gw" >}}

## Pros

- Interesting visuals

## Cons

- Hard to use
- Colors are difficult to manage

## Examples

- Curl Up by ilrell and Millepatte

{{< gif src="https://lh3.googleusercontent.com/d/15Q6x2UmS1JPyIvGIXTHrcmG6g7X46Zsf" >}}
