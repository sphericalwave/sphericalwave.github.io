---
layout: default
title: "Lab"
permalink: /lab/
description: "Things Aaron has built: apps, math toys and experiments, each with a note on how and why."
---

<div class="sw-home sw-notes">

  <section class="sw-home__hero sw-enter">
    <span class="sw-home__chip">
      <span class="sw-home__dot"></span>
      <span class="sw-home__label">Lab</span>
    </span>
    <h1 class="sw-home__title">Lab</h1>
    <p class="sw-home__lead">Things I've built: apps, math toys and experiments. Each one has a note on how and why, and a link to the real thing.</p>
    <div class="sw-home__cta">
      <a href="{{ site.baseurl }}/notes/" class="sw-home__btn sw-home__btn--ghost">All notes</a>
    </div>
  </section>

  {% assign builds = site.tags.Build %}
  {% if builds.size > 0 %}
  <div class="sw-home__grid">
    {% for post in builds %}{% include postCard.html %}{% endfor %}
  </div>
  {% else %}
  <p>Build notes are on their way.</p>
  {% endif %}

</div>
