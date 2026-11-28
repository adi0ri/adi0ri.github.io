---
layout: page
title: Projects
permalink: /projects/
description: Selected work in software engineering, AI evaluation, and graph algorithms.
nav: true
nav_order: 3
_styles: |
  .work-index {
    --work-link: #76286e;
  }

  html[data-theme="dark"] .work-index {
    --work-link: #8ed7e8;
  }

  .work-index a {
    color: var(--work-link);
    text-decoration: underline;
    text-underline-offset: 0.25em;
  }

  .work-index a:focus-visible {
    outline: 2px solid var(--work-link);
    outline-offset: 4px;
  }

  .work-index .work-feature {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
    gap: clamp(1.5rem, 4vw, 2.75rem);
    align-items: start;
    padding-block: 2rem;
    border-top: 1px solid var(--global-divider-color);
  }

  .work-index h2,
  .work-index h3 {
    margin: 0 0 0.6rem;
    font-weight: 500;
    letter-spacing: -0.025em;
  }

  .work-index h2 {
    font-size: clamp(1.55rem, 3vw, 2rem);
  }

  .work-index h3 {
    font-size: 1.2rem;
  }

  .work-index .work-context {
    margin-bottom: 0.8rem;
    font-weight: 500;
    font-size: 0.9rem;
  }

  .work-index .work-preview {
    margin: 0;
    min-width: 0;
  }

  .work-index .work-preview a {
    display: block;
    border: 1px solid var(--global-divider-color);
    border-radius: 0.65rem;
    overflow: hidden;
  }

  .work-index .work-preview img {
    display: block;
    width: 100%;
    height: auto;
  }

  .work-index .work-preview figcaption {
    margin: 0.55rem 0 0;
    font-size: 0.83rem;
    color: inherit;
    text-align: left;
  }

  .work-index .work-links {
    display: flex;
    flex-wrap: wrap;
    column-gap: 1.15rem;
    margin: 0;
  }

  .work-index .work-links a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-weight: 500;
  }

  .work-index .work-more {
    border-top: 1px solid var(--global-divider-color);
    padding-top: 2rem;
  }

  .work-index .work-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: clamp(1.5rem, 4vw, 2.75rem);
    margin-top: 1.25rem;
  }

  .work-index .work-entry {
    padding-block: 1.1rem;
    border-top: 1px solid var(--global-divider-color);
  }

  .work-index .work-entry p {
    margin-bottom: 0.45rem;
  }

  @media (max-width: 680px) {
    .work-index .work-feature,
    .work-index .work-list {
      grid-template-columns: minmax(0, 1fr);
    }
    .work-index .work-feature {
      gap: 1rem;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .work-index .work-feature:first-child {
      animation: work-enter 380ms cubic-bezier(0.2, 0.65, 0.3, 1);
    }

    @keyframes work-enter {
      from { transform: translateY(5px); }
    }
  }
---

<div class="work-index">
  {% for project in site.data.portfolio_projects.featured %}
    <section class="work-feature" aria-labelledby="{{ project.id }}">
      <div>
        <h2 id="{{ project.id }}">{{ project.title }}</h2>
        <p class="work-context">{{ project.context }}</p>
        <p>{{ project.description }}</p>
        <p class="work-links">
          {% for link in project.links %}
            <a href="{{ link.url | relative_url }}">{{ link.label }}</a>
          {% endfor %}
        </p>
      </div>
      <figure class="work-preview">
        <a href="{{ project.image | relative_url }}">
          <img src="{{ project.image | relative_url }}" alt="{{ project.alt }}" width="{{ project.width }}" height="{{ project.height }}"{% unless forloop.first %} loading="lazy"{% endunless %}>
        </a>
        <figcaption>{{ project.caption }}</figcaption>
      </figure>
    </section>
  {% endfor %}

  <section class="work-more" aria-labelledby="more-projects">
    <h2 id="more-projects">More projects</h2>
    <div class="work-list">
      {% for project in site.data.portfolio_projects.additional %}
        <article class="work-entry">
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
          <p class="work-links">
            {% for link in project.links %}
              <a href="{{ link.url | relative_url }}">{{ link.label }}</a>
            {% endfor %}
          </p>
        </article>
      {% endfor %}
    </div>
  </section>
</div>
