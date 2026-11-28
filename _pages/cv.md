---
layout: portfolio
permalink: /cv/
title: CV
area: cv
nav: true
nav_order: 5
description: Aditya Ori’s experience, education, projects, and skills.
cv_pdf: adi_resume.pdf
---
{% assign resume = site.data.resume %}
<header class="page-intro cv-intro">
  <div>
    <h1>CV<span class="accent" aria-hidden="true">.</span></h1>
    <p class="lede">{{ resume.basics.summary }}</p>
  </div>
  <a class="button button-primary" href="{{ page.cv_pdf | prepend: '/assets/pdf/' | relative_url }}" download="Aditya_Ori_Resume.pdf">Download résumé (PDF)</a>
</header>

<div class="cv-layout">
  <aside class="cv-aside">
    <nav aria-label="On this page">
      <a href="#experience">Experience</a>
      <a href="#education">Education</a>
      <a href="#cv-projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#languages">Languages</a>
    </nav>
    <a class="text-link cv-email" href="mailto:{{ resume.basics.email }}">{{ resume.basics.email }}</a>
    <a class="text-link cv-phone" href="tel:{{ resume.basics.phone }}">{{ resume.basics.phone }}</a>
  </aside>

  <div class="cv-content">
    <section class="cv-section" id="experience">
      <h2>Experience</h2>
      {% for role in resume.work %}
        <article class="cv-record">
          <p class="cv-date">{% include portfolio-dates.liquid record=role %}</p>
          <div>
            <h3>{% if role.url %}<a class="text-link" href="{{ role.url | relative_url }}">{{ role.position }}</a>{% else %}{{ role.position }}{% endif %}</h3>
            <p class="cv-meta">{{ role.name }} · {{ role.location }}</p>
            <ul>{% for highlight in role.highlights %}<li>{{ highlight }}</li>{% endfor %}</ul>
          </div>
        </article>
      {% endfor %}
    </section>

    <section class="cv-section" id="education">
      <h2>Education</h2>
      {% for degree in resume.education %}
        <article class="cv-record">
          <p class="cv-date">{% include portfolio-dates.liquid record=degree %}</p>
          <div>
            <h3>{{ degree.studyType }} in {{ degree.area }}</h3>
            <p class="cv-meta">{{ degree.institution }} · {{ degree.location }}</p>
          </div>
        </article>
      {% endfor %}
    </section>

    <section class="cv-section" id="cv-projects">
      <h2>Projects</h2>
      {% for project in resume.projects %}
        <article class="cv-record cv-record-full">
          <h3><a class="text-link" href="{{ project.url | relative_url }}">{{ project.name }}</a></h3>
          <p class="cv-meta">{{ project.summary }}</p>
          {% for highlight in project.highlights %}<p>{{ highlight }}</p>{% endfor %}
        </article>
      {% endfor %}
    </section>

    <section class="cv-section" id="skills">
      <h2>Skills</h2>
      <dl class="cv-facts">
        {% for group in resume.skills %}
          <dt>{{ group.name }}</dt>
          <dd>{{ group.keywords | join: ', ' }}</dd>
        {% endfor %}
      </dl>
    </section>

    <section class="cv-section" id="languages">
      <h2>Languages</h2>
      <dl class="cv-facts">
        {% for item in resume.languages %}
          <dt>{{ item.language }}</dt>
          <dd>{{ item.fluency }}</dd>
        {% endfor %}
      </dl>
    </section>
  </div>
</div>
