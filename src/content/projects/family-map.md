---
title: family-map
description: >
  A family tree you can explore: people, photos, stories and a way to travel
  through the years, with the data on your own computer or server.
tags:
  - react
  - javascript
pubDate: 2026-02-28
repository: https://github.com/fcsonline/family-map
vibeCoded: true
---

My father has spent years putting together our family's history, going all the
way back to the 1800s. All of it lived in notes and spreadsheets, and I wanted
to give it a nicer home: something you can actually look at and move around,
instead of reading down a long list of names.

Family Map draws the tree on a board you can drag around and zoom, with one card
per person. Open a card and you get their dates, their story, their photos and a
timeline of their life, next to the historical events they lived through. You can
tag the faces in a photo and jump from one person to another.

With time travel, you move through the years and see who was
alive and what was happening, or follow one person from birth to today. There is
also a fullscreen slideshow with all the photos, the family in numbers, and a
list of the birthdays and anniversaries coming up.

It opens as read-only, so nobody changes anything by accident. When you unlock
it, you can add relatives from anyone's panel, or go one by one through the
people who still have details missing. If you run your own server, Claude can help
to polish the descriptions, and you check the text before saving it.

By default everything is saved in your own browser. If you want to share it
across devices, you can run your own server with Docker instead. Either way you
can import people from a CSV file, and export everything as a ZIP file or the
whole family as a PDF, so your data is always yours to take.

It works on phones too, in English, Spanish, Catalan and Portuguese.

## Demo
These are made-up people, not my family:

![Family Map with the panel of one person open](/img/projects/family-map/thumbnail.png)

Time travel, stopped in 1992:

![Family Map in time travel mode, with the people alive in 1992](/img/projects/family-map/time-travel.png)
