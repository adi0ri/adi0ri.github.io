---
layout: portfolio
title: Home
permalink: /
description: Aditya Ori, AI/ML engineer working on agent evaluation, software engineering, and graph algorithms.
---
<section class="home-intro">
  <div class="hero-copy">
    <h1>Aditya Ori<span class="accent" aria-hidden="true">.</span></h1>
    <p class="hero-role">AI/ML engineer and graph algorithms researcher</p>
    <p class="lede">I build tools to evaluate AI agents, study how to distinguish vertices in large graphs, and co-build software for Seeryn.</p>
    <div class="hero-actions">
      <a class="button button-primary" href="{{ '/projects/' | relative_url }}">View projects</a>
      <a class="button button-secondary" href="{{ '/cv/' | relative_url }}">View CV</a>
    </div>
  </div>
  <figure class="hero-portrait">
    <img src="{{ '/assets/img/projects/aditya-portrait.webp' | relative_url }}" alt="Aditya Ori outdoors" width="900" height="954" fetchpriority="high">
    <figcaption>Chico, California</figcaption>
  </figure>
</section>

<section class="home-selected" aria-labelledby="selected-work">
  <header class="section-header">
    <h2 id="selected-work">Selected work</h2>
    <a class="text-link" href="{{ '/projects/' | relative_url }}">All projects</a>
  </header>
  {% include portfolio-featured.liquid heading=3 lazy=true %}
</section>

<section class="home-about" aria-labelledby="about-aditya">
  <h2 id="about-aditya">About</h2>
  <p>I have an M.S. in Computer Science from California State University, Chico, where I work on metric dimension in random geometric graphs. Away from my desk, I enjoy hiking, cooking, video games, and karaoke.</p>
</section>
