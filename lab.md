---
layout: page
title: "Lab"
permalink: /lab/
description: "Models to play with and notes on math, astronomy, engineering, jiu-jitsu and whatever else Aaron is curious about. Browse by topic or search."
---

{% comment %}
  One feed for everything: interactive pages, apps and writing. It lists every
  post with `published: true`, newest first, and builds the topic buttons from
  their tags. To add an interactive page, put it in lab/ and write a short post
  with `build_url` pointing at it and `interactive: true`.
{% endcomment %}
<div class="sw-home sw-notes sw-lab">

  <section class="sw-home__hero sw-enter">
    <span class="sw-home__chip">
      <span class="sw-home__dot"></span>
      <span class="sw-home__label">Explorations</span>
    </span>
    <h1 class="sw-home__title">Lab</h1>
    <p class="sw-home__lead">When I get curious about something, I build a model of it or write it down. Pick a topic and dig in.</p>
  </section>

  <div class="sw-lab__find">
    <nav class="sw-lab__topics" aria-label="Topics">
      <a class="sw-note-tag" href="#all" data-topic="" aria-current="true">Everything <small>{{ site.posts | size }}</small></a>
      {% assign playable = site.posts | where: "interactive", true %}
      <a class="sw-note-tag" href="#interactive" data-topic="interactive">Interactive <small>{{ playable | size }}</small></a>
      {% assign tags = site.tags | sort %}
      {% for n in (1..site.posts.size) reversed %}{% for tag in tags %}{% if tag[1].size == n %}<a class="sw-note-tag" href="#{{ tag[0] | slugify }}" data-topic="{{ tag[0] | slugify }}">{{ tag[0] }} <small>{{ n }}</small></a>
      {% endif %}{% endfor %}{% endfor %}
    </nav>
    <input type="search" id="lab-q" placeholder="Search the Lab" aria-label="Search the Lab" autocomplete="off">
  </div>
  <p class="sw-lab__count" id="lab-count" role="status"></p>

  <div class="sw-home__grid sw-lab__feed" id="lab-feed">
    {% for post in site.posts %}{% include postCard.html %}{% endfor %}
  </div>

</div>

<script>
(function () {
  var cards = [].slice.call(document.querySelectorAll("#lab-feed .sw-note-card"));
  var topics = [].slice.call(document.querySelectorAll("[data-topic]"));
  var feed = document.getElementById("lab-feed");
  var q = document.getElementById("lab-q");
  var count = document.getElementById("lab-count");

  function show() {
    var hash = location.hash.slice(1);
    var on = topics.filter(function (t) { return t.dataset.topic && t.dataset.topic === hash; })[0] || topics[0];
    var topic = on.dataset.topic;
    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    var n = 0;
    cards.forEach(function (c) {
      var text = c.textContent.toLowerCase();
      var ok = (!topic || c.dataset.topics.split(" ").indexOf(topic) > -1) &&
        words.every(function (w) { return text.indexOf(w) > -1; });
      c.hidden = !ok;
      if (ok) n++;
    });
    topics.forEach(function (t) {
      if (t === on) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
    });
    // the newest card runs wide only when nothing is filtered out
    feed.classList.toggle("is-filtered", n !== cards.length);
    count.textContent = n === cards.length ? "" : n ? n + " of " + cards.length : "Nothing matches. Try another word or topic.";
  }

  // Filter in place. Without this script the page is still the full list.
  document.addEventListener("click", function (e) {
    var a = e.target.closest(".sw-lab a.sw-note-tag");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (!a.dataset.topic && !a.closest(".sw-lab__topics")) window.scrollTo(0, 0);
    history.pushState(null, "", a.hash);
    show();
  });
  window.addEventListener("popstate", show);
  window.addEventListener("hashchange", show);
  q.addEventListener("input", show);
  show();
})();
</script>
