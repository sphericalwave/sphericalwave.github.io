---
title: "Mat Ratings"
published: true
interactive: true
permalink: /notes/mat-ratings/
build_url: /lab/mat-ratings/
image: /public/lab/mat-ratings.jpg
description: "Elo ratings for a jiu-jitsu team, kept on your phone. Pick two people, tap who won, and watch the ratings move."
tags:
  - Build
  - Jiu-jitsu
  - Math
---

Chess players have had Elo ratings for decades. This does the same for a jiu-jitsu team.

Everyone starts at 1000. Pick two people and the page shows the score each is expected to get. Tap who won, and points move from one to the other. Beat someone rated well above you and you gain a lot. Beat someone well below you and you gain very little.

Every rating is worked out from the full match history, so if you delete a match that was logged wrong, all the ratings after it correct themselves. Anyone with fewer than 5 matches is marked provisional.

It ignores belts, weight and how the match was won. For now, a win is a win.

Names and matches stay in your own browser, and the page has no analytics. Back up now and then, because a browser can clear its data. To see how it works first, load the sample team.
