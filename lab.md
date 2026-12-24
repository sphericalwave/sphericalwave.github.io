---
layout: page
title: "Lab"
permalink: /lab/
description: "Interactive explorations in math, geometry and astronomy, built by Aaron to be turned, dragged and played with."
---

<div class="sw-home">

  <section class="sw-home__hero sw-enter">
    <span class="sw-home__chip">
      <span class="sw-home__dot"></span>
      <span class="sw-home__label">Explorations</span>
    </span>
    <h1 class="sw-home__title">Lab</h1>
    <p class="sw-home__lead">When I get curious about something, I build a model of it. This is where I keep them.</p>
  </section>

  <div class="sw-home__grid sw-home__grid--2 sw-enter-2">
    {% for item in site.data.lab %}
    <article class="sw-home__glass sw-home__card sw-home__pick">
      <span class="sw-home__label">{{ item.kind }}</span>
      <h3>{{ item.title | escape }}</h3>
      <p class="mb-3">{{ item.text | escape }}</p>
      <a href="{{ site.baseurl }}{{ item.url }}" class="sw-home__btn sw-home__btn--ghost" aria-label="Open {{ item.title | escape }}">Open</a>
    </article>
    {% endfor %}
  </div>

</div>
