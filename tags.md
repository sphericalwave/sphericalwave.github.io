---
layout: default
title: "Tags"
permalink: /tags/
description: "Every note on sphericalWave, grouped by tag."
---

<div class="sw-home sw-notes">

  <section class="sw-home__hero sw-enter">
    <span class="sw-home__chip">
      <span class="sw-home__dot"></span>
      <span class="sw-home__label">Notes</span>
    </span>
    <h1 class="sw-home__title">Tags</h1>
    <p class="sw-home__lead">Every note, grouped by what it's about.</p>
  </section>

  {% assign tags = site.tags | sort %}
  <nav class="sw-notes__tags" aria-label="Tags">
    {% for tag in tags %}<a class="sw-note-tag" href="#{{ tag[0] | slugify }}">{{ tag[0] }} <small>{{ tag[1] | size }}</small></a>{% endfor %}
  </nav>

  {% for tag in tags %}
  <section class="sw-notes__group" id="{{ tag[0] | slugify }}">
    <h2>{{ tag[0] }}</h2>
    <ul>
      {% for post in tag[1] %}
      <li><a href="{{ post.url | relative_url }}">{{ post.title }}</a> <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %Y" }}</time></li>
      {% endfor %}
    </ul>
  </section>
  {% endfor %}

</div>
