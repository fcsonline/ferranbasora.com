---
title: poker
description: >
  Texas Hold'em with friends in a 3D room, right in the browser. No accounts:
  pick a room ID, share the link and play.
tags:
  - javascript
  - threejs
  - webrtc
pubDate: 2026-12-23
repository: https://github.com/fcsonline/poker
vibeCoded: true
---

Hold'em Night is a poker night with your friends, online. You pick a room ID,
send the link, and everybody sits at the same 3D table. There is nothing to
install, no account to create and no real money. If nobody is around, you can
practice against bots.

There is no game server. The whole game is a static page, and the browser of the person who creates the room runs the
table. Friends connect straight to it over WebRTC. If the host wants to leave,
the table moves to another player's browser, even in the middle of a hand. If
the host just disappears, the next player takes over.

It follows the standard rules: no limit, pot limit and fixed limit, side pots,
antes, a turn timer and the dead button rule used in tournaments. You can also
say how long the game should last, and the blinds rise to match.

Around the table there is voice chat, text chat, a history of previous hands
and room for people who just want to watch. There is also a TV mode: the
table goes on the big screen, and each phone shows only its player's cards.

It is built with [three.js](https://threejs.org), can be installed as an app,
and speaks English, French, Spanish, Italian and Catalan.

## Demo
[![Hold'em Night table with the five shared cards on the felt](/img/projects/poker/thumbnail.png)](https://poker.ferranbasora.com)

You can [play it here](https://poker.ferranbasora.com).
