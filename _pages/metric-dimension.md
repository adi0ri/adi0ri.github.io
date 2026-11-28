---
layout: portfolio-article
title: Metric dimension of random geometric graphs
description: Graduate research on landmark selection and whole-graph collision repair.
permalink: /metric-dimension/
area: research
---

My graduate research at California State University, Chico studies how to approximate the smallest set of landmarks that uniquely identifies every vertex in a random geometric graph. Each vertex is identified by its vector of graph distances to the landmarks.

<figure>
  <img src="{{ '/assets/img/projects/landmark-graph.webp' | relative_url }}" alt="A random geometric graph with six landmark vertices drawn in orange" width="1508" height="832">
  <figcaption>In this 44-vertex example, the six orange landmarks give every vertex a distinct distance signature.</figcaption>
</figure>

## My contribution

Two vertices can have identical distance signatures even when each local region is resolved on its own. I implemented a shared whole-graph repair that finds those pairs, adds landmarks to distinguish them, and verifies the result after pruning.

## Paired benchmark

| Method        | Valid before repair | Valid after repair |
| ------------- | ------------------: | -----------------: |
| Grid          |            36 of 48 |           48 of 48 |
| Zoomed Square |            47 of 48 |           48 of 48 |

These are validity results on the same 48 benchmark graphs. Validity means every vertex has a distinct distance signature. It does not establish that the resulting landmark set is minimum-sized.

[Merged pull request and benchmark details](https://github.com/rctillquist20/random-geometric-graphs/pull/1) · [Research code and results](https://github.com/rctillquist20/random-geometric-graphs/tree/main/local%20RGG) · [Targeted swap comparison](https://github.com/rctillquist20/random-geometric-graphs/blob/main/local%20RGG/outputs/targeted_swap_final_comparison.xlsx)

## Reverse elimination

I also tested how starting with a larger set and removing redundant landmarks affects runtime and the size of the final set.

<figure>
  <a href="{{ '/assets/img/projects/rgg-reverse-elimination.png' | relative_url }}">
    <img src="{{ '/assets/img/projects/rgg-reverse-elimination.png' | relative_url }}" alt="Open the full paired benchmark plot of landmark counts and runtime ratios across graph radii" width="2160" height="864" loading="lazy">
  </a>
  <figcaption>Paired runs on 500-vertex graphs, with medians and ranges across point clouds.</figcaption>
</figure>
