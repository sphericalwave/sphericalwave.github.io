# Email list, mailing address and weekly numbers

Checked 2026-12-26. Prices are USD unless marked. This is a plain summary, not legal advice.

## Setup

**Visitor statistics**
1. In the Cloudflare dashboard, open Web Analytics and choose **Add a site**. Enter `sphericalwave.com` and press **Done**.
2. Open **Manage site** and copy the `token` value from the snippet.
3. Put it in `_config.yml` as `cloudflare_analytics_token`, set `analytics_id` to `""` to switch Google Analytics off, and push. No DNS change is needed.

**Email list**
1. Get a mailing address (see below) and create a Kit account on the free plan.
2. In Kit, go to Settings > Email and set the mailing address. The box starts with an address of Kit's own.
3. Go to Grow > Landing Pages & Forms and create a form. In its settings, under Confirmation Email, keep **Send confirmation email** on and **Auto-confirm new subscribers** off. That is the double opt-in.
4. Rewrite the confirmation email in your own words. The free plan has no automatic welcome sequence, so this email is the welcome.
5. Create custom fields named exactly `signup_page` and `signup_source`. For the two optional questions, add `trains` and `stuck_on`.
6. Create four tags: Nutrition, Movement, Mind, Lab. To find each tag's ID, open the tag; the number is in the address bar. *(Not confirmed: this needs an account.)*
7. Open the form's **Embed > HTML**. The form ID is the number in `app.kit.com/forms/<number>/subscriptions`.
8. Fill in `signup:` in `_config.yml`, push, and sign up with your own address. Check that the confirmation arrives and that the page, source and tags are saved.
9. Only then try `ask_questions: true`. Check that sending the answers doesn't trigger a second confirmation email; I couldn't test that without an account.

## One list, several doors

Lab pages on physics, geometry and engineering bring people in. Each door then offers one free gift that leads somewhere:

| Door | Gift (not written yet) | Leads to |
|---|---|---|
| `nutrition` | Guide: calories, macros, measuring, adjusting, planning meals | bioChemist |
| `movement` | Band routine for grapplers | bioMechanic |
| `mind` | Meditation and non-duality | The mind notes and apps |
| `lab` | None needed; the general form shows | The other doors |

To open a door when its gift is ready:
1. In Kit, create a form for that gift. Under Confirmation Email, choose **Download** and upload the file. Confirming then delivers the gift, on the free plan. Someone who takes two gifts is still one subscriber.
2. Fill in that door's `tag`, `form_id`, `gift` and `gift_line` in `_config.yml`.
3. Add `door: nutrition` (or `movement`, `mind`) to the front matter of each page that should offer it.

The page then shows that gift instead of the general form, and tags the person with that door. Until a gift exists, its pages show the general form, so nothing is promised early. The sign-up wording says they also join the list. Put the guide on an open page too, so an app never depends on giving an email.

There's no separate Apps tag: each door already leads to its app.

## Which email service

| | Free plan | Tags | Fit |
|---|---|---|---|
| **Kit** (recommended) | 10,000 subscribers, unlimited forms and sends | Included | No automations or sequences, and Kit's branding stays. Creator is $33/mo for 1,000 subscribers |
| **beehiiv** (used before) | 2,500 subscribers, unlimited sends | Only through paid automations; 3 segments | Custom domain needs a paid plan, from $49/mo |
| **Buttondown** | 100 subscribers | $9/mo add-on | Simple and privacy-minded, but paid almost at once |

Kit is still the right pick: one list with tags, at no cost. One thing changed since the content dashboard design: third-party reviews say sequences left the free plan in September 2026, and Kit's pricing page agrees. So the idea of offering the philosophy track in a welcome email becomes the Mind tick box on the form.

Sources: [Kit pricing](https://kit.com/pricing), [Kit confirmation email](https://help.kit.com/en/articles/2502655-the-confirmation-email), [beehiiv pricing](https://www.beehiiv.com/pricing), [Buttondown pricing](https://buttondown.com/pricing).

**What exists today**
- `newsletter.sphericalwave.com` is a live beehiiv site with at least four old issues. The site footer still posted to it with double opt-in switched off. That form is now in `_includes/newsletter-beehiiv.html`, unused.
- `_includes/moosendEmail.html` is an unused Moosend page. Nothing loads it.
- The waitlist form on superfluidjiujitsu.com only opens a mail app. It lives in another repo and isn't changed here. Once Kit works, point it at the same list.
- Old beehiiv subscribers weren't asked to confirm. Import only people whose consent you can show, or email them once from beehiiv with a link to the new form.

## Mailing address

Canada's anti-spam rules ask for a mailing address in every marketing email **and in the sign-up request itself**. The form therefore stays hidden until an address is set. It must stay valid for at least 60 days after each email. A street address, PO box, rural route or general delivery address all count.

| Option | Cost | Notes |
|---|---|---|
| **Canada Post PO box** (recommended) | From CA$69 for 3 months. Other sites quote about CA$214 a year for a small city box | You get the mail, and it's named as acceptable. Confirm the price at your post office |
| Private mailbox (UPS Store or similar) | About CA$24–30 a month at two Canadian providers | Gives a street address |
| Kit's own address | Free | Kit doesn't accept or forward your mail and offers it for US law. I wouldn't rely on it in Canada |
| Home address | Free | Would be public on every page |

Sources: [CRTC bulletin 2012-548](https://crtc.gc.ca/eng/archive/2012/2012-548.htm), [CRTC bulletin 2012-549](https://crtc.gc.ca/eng/archive/2012/2012-549.htm) (no pre-ticked boxes), [the regulations](https://laws-lois.justice.gc.ca/eng/regulations/SOR-2012-36/FullText.html), [Canada Post](https://www.canadapost-postescanada.ca/cpc/en/small-business/rent-post-office-box.page), [Kit on addresses](https://help.kit.com/en/articles/2502494-alternatives-for-your-physical-address). The government pages block automated reading, so I used their text as quoted in search results. Read the bulletin once before the first email.

## Weekly numbers

Ten minutes, once a week. Compare with last week and write down one thing to do more of.

| Number | Where | Question it answers |
|---|---|---|
| Visits | Cloudflare, last 7 days, **Exclude Bots** on | Is the audience growing? |
| Sources | Cloudflare, Referer | Which platform sends people? |
| Top 5 pages | Cloudflare, Path | What should I make more of? |
| Confirmed sign-ups by page and source | Kit, filter by `signup_page` and `signup_source` | Which page earns the email? |
| App Store visits and downloads by campaign | App Store Connect > Analytics > Acquisition > Campaigns | Which link sells the app? |

**Link labels.** Tag links you post, for example `sphericalwave.com/lab/?utm_source=youtube&utm_medium=video&utm_campaign=kimura`. Use lower case and the same few names every time.
- Cloudflare **drops everything after the `?`**, so these labels never show up there. The sign-up form saves them with the subscriber, which is where they count.
- To count visits per campaign, post a link to a page made for it. Its path then has its own row in Cloudflare.

**App Store links.** Create one per place you post in App Store Connect (Campaigns, then **+**). Cloudflare can't count clicks, so Apple's numbers stand in for them. A figure appears only once it reaches 5. The only App Store link on the site today is AudioWave's, in its Lab note.

**Limits.** Cloudflare counts visits, not people, so there is no "unique visitors". History goes back six months, so copy the weekly numbers somewhere. Ad blockers hide some visits.

Sources: [dimensions](https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/), [visits](https://developers.cloudflare.com/web-analytics/data-metrics/high-level-metrics/), [query strings and history](https://developers.cloudflare.com/web-analytics/faq/), [no DNS change](https://developers.cloudflare.com/web-analytics/about/), [cookies](https://www.cloudflare.com/web-analytics/), [Apple campaign links](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/).
