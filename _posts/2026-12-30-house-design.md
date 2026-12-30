---
title: "Two-Storey House"
published: true
interactive: true
permalink: /notes/house-design/
build_url: /lab/house-design/
image: /public/lab/house-design.jpg
description: "A residential design study in 3D: walk round the house, take the roof off, cut through the walls and read the floor plans."
tags:
  - Build
  - Engineering
---

A house on a sloped lot, worked out in 3D. The front meets the driveway at the main floor, and the ground falls a full storey to a walkout basement and patio at the back.

On [the page](/lab/house-design/) you can turn the model, look at one level at a time, or lower the walls to see how the rooms connect. The [2D floor plans](/lab/house-design/#floor-plans) come from the same numbers, so the drawings and the model always agree.

The same model feeds a [heating and electricity estimate](/lab/house-design/#energy). It runs through ten years of hourly weather and compares electric baseboards alone with a heat pump on each level. Switch the 3D view to Winter or Summer and arrows show where the heat gets out, where it comes in, and how the heat pumps push it back outside.

The whole house is written as code. Every wall, window and roof line is a dimension in one file, and changing a number redraws the model and the plans together. It's a design model, not a set of construction drawings.
