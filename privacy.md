---
layout: page
title: Privacy
permalink: /privacy/
description: "What sphericalwave.com records about visitors, what the email list keeps, and how to have your details deleted."
---
{%- assign google = false -%}{%- if site.analytics_id and site.analytics_id != "" -%}{%- assign google = true -%}{%- endif -%}
{%- assign analytics = false -%}{%- if site.cloudflare_analytics_token and site.cloudflare_analytics_token != "" -%}{%- assign analytics = true -%}{%- endif -%}
{%- assign list = false -%}{%- if site.signup.form_id and site.signup.form_id != "" and site.signup.mailing_address and site.signup.mailing_address != "" -%}{%- assign list = true -%}{%- endif %}
<div class="sw-home sw-notes">
<article class="sw-note">
<header class="sw-home__hero sw-enter sw-note__head">
  <h1 class="sw-home__title">Privacy</h1>
  <p class="sw-note__meta">Last updated January 1, 2027</p>
</header>

<div class="sw-note__body" markdown="1">

I'm Aaron, and sphericalwave.com is my site. This page says what it records about you and who else is involved. It covers the website. The apps have their own pages: [Breathe](/breathe/privacy/), [MindHeist](/mindheist/privacy/) and [Be Still and Know](/visualize/privacy/).

## The short version

- {% if google %}This site uses Google Analytics, which sets cookies. It shows no ads.{% else %}This site sets no cookies of its own and shows no ads.{% endif %}
- {% if google %}I use it to see how many people visit and what they read.{% elsif analytics %}I count visits with a tool that doesn't use cookies or follow you around.{% else %}I'm not running any visitor statistics right now.{% endif %}
- I only have your email address if you give it to me.
- I don't sell or rent anyone's details.

## Visitor statistics
{% if google %}
I use Google Analytics to see how many people visit, which pages they read, which site they came from, their approximate location, and their type of device and browser. It can also record things like scrolling and clicks on links to other sites.

It sets cookies in your browser, with names starting with `_ga`, so it can tell a returning visitor from a new one. They can last up to two years. Your browser sends this information to Google, which also sees your IP address. Google explains [how it uses information from sites like this one](https://policies.google.com/technologies/partner-sites).

**To opt out,** block or delete the cookies in your browser settings, use an ad blocker, or install [Google's opt-out add-on](https://tools.google.com/dlpage/gaoptout). The site works the same without it.
{% endif %}{% if analytics %}
I use Cloudflare Web Analytics to see totals: page views, visits, which pages people read, which site they came from, their country, and their type of device, browser and operating system. It also measures how fast pages load.

Cloudflare says it uses no cookies or browser storage for this, and doesn't fingerprint people by IP address or browser. Your browser does contact Cloudflare to send the count, so Cloudflare's servers see your IP address in passing. I never see it. Some ad blockers block the script, and that's fine by me.
{% elsif google == false %}
None at the moment. If I turn them on, I'll use Cloudflare Web Analytics, which doesn't use cookies, and this page will say so.
{% endif %}{% unless google %}
Earlier versions of this site used Google Analytics, which did set cookies. They have names starting with `_ga`. The site no longer uses them, and you can delete them in your browser settings.
{% endunless %}

## Email list
{% if list %}
If you sign up, I keep your email address, your first name if you give it, any topics you tick, the free guide you asked for, any answers you give to the optional questions, the page you signed up on, and the campaign label in the link you followed, if it had one. I use them to send the emails you asked for and to decide what to write about.

You're only added after you click the link in a confirmation email. The list is run by [Kit](https://kit.com/privacy), a US company, so your details are stored in the United States and possibly other countries. Email services like Kit can record when an email is opened or a link in it is clicked.

**To unsubscribe,** use the link at the bottom of any email, or write to me. **To have your details deleted,** email [hello@sphericalwave.com](mailto:hello@sphericalwave.com) and I'll do it within 30 days.
{% else %}
Sign-ups are closed at the moment.
{% endif %}
An older newsletter of mine ran on [beehiiv](https://www.beehiiv.com/privacy). If you joined that one, your address may still be stored there. Ask me and I'll delete it.

## Server logs

The site is hosted on GitHub Pages. GitHub [logs visitors' IP addresses](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) for security. I can't see those logs or change how long they're kept. [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) covers them.

## Other companies your browser contacts

When a page loads something from another company, that company sees your IP address and browser type.

{% if google %}- **Most pages, but not the app pages or Mat Ratings:** Google, for the visitor statistics above.
{% endif %}- **Every page:** jsDelivr, which serves some of the code for layout and menus. A few Lab pages also load drawing code from jsDelivr or Cloudflare's cdnjs.
- **Notes with a video:** YouTube (Google), in its privacy-enhanced mode. It doesn't set cookies when the page loads. Once you press play, YouTube's own rules apply.
- **House of Wolverines:** Google, for the video list and thumbnails.
- **Merch:** Fourthwall, which runs the shop. It supplies the products and photos, and handles checkout and payment.
- **App pages** (Breathe, MindHeist, Be Still and Know) and **BeltChain:** Google Fonts. BeltChain also uses jsDelivr.
- **The Grant's Martial Arts demo site:** YouTube and Google Maps, which set cookies.

Links to other sites, such as my booking page on Cal.com or my social accounts, contact those sites only when you click.

## Saved in your browser

Some pages remember things on your own device: the shopping cart, your settings in a few Lab tools, the names and matches you enter in [Mat Ratings](/lab/mat-ratings/), the dates you save in the [13-Month Calendar](/lab/13-month-calendar/), and your best game score. That stays in your browser and isn't sent to me. Clearing your site data removes it.

## If you email me

I keep the message so I can reply. My email is hosted by Apple's iCloud.

## Your details, your call

You can ask what I have about you, or ask me to correct or delete it. Write to [hello@sphericalwave.com](mailto:hello@sphericalwave.com).

If this page changes, the date at the top changes with it.

</div>
</article>
</div>
