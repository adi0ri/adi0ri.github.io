---
layout: portfolio
title: Projects
permalink: /projects/
area: projects
nav: true
nav_order: 3
description: Software built for Seeryn, research in graph algorithms, and tools for evaluating AI agents.
---
<header class="page-intro project-intro">
  <h1>Projects<span class="accent" aria-hidden="true">.</span></h1>
  <p class="lede">Software built for Seeryn, research in graph algorithms, and tools for evaluating AI agents.</p>
</header>

{% include portfolio-featured.liquid heading=2 %}

<section class="project-archive" aria-labelledby="more-projects">
  <header class="section-header">
    <h2 id="more-projects">More projects</h2>
  </header>
  {% for project in site.data.portfolio_projects.additional %}
    <article class="archive-entry">
      <h3>{{ project.title }}</h3>
      <p>{{ project.description }}</p>
      <div class="project-links">
        {% for link in project.links %}
          <a class="text-link" href="{{ link.url | relative_url }}">{{ link.label }}</a>
        {% endfor %}
      </div>
    </article>
  {% endfor %}
</section>
