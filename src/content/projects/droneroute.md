---
title: droneroute
description: >
  A free, open-source mission planner for DJI drones. Plan waypoints on a map,
  set up the flight, and save a KMZ file ready to fly.
tags:
  - react
  - typescript
pubDate: 2026-04-06
repository: https://github.com/fcsonline/droneroute
vibeCoded: true
---

I fly a DJI drone, and I wanted my own tool to plan the routes. The idea was
simple: run it on my own machine, lay out the flight in 3D, and keep my data to
myself instead of handing it to someone else's cloud. The apps out there either
cost money, only work in one place, or make you tap the whole route into a tiny
phone screen while you stand in a field.

So I built DroneRoute. You click on the map to add waypoints and points of
interest, then set the height, speed, camera angle and direction for each one,
and the app draws the path the drone will fly. When you point the camera at a
point of interest, it works out the right angle for you. There are also a few
ready-made shapes, like orbits, grid surveys and facade scans, or you can draw
the path freehand, so you don't have to place every point yourself.

The map has a 3D view with real terrain and buildings, where the route floats at
the height you set. Select a waypoint and you see what the camera will cover. You
can mark obstacles, or click a building to turn it into one. For Spain, France
and the United Kingdom, it can also show the zones where flying is restricted or
prohibited, and warn you if your route crosses one.

When you are done, it saves a KMZ file your drone can read. You can send it
straight to the controller over USB with `npx droneroute`, or open it in the
official app. With an account you can save your missions and share them with a
read-only link. And if you prefer to keep everything at home, you can run the
whole thing on your own machine or server with Docker.

It works with the M300 and M350 RTK, the M30 and M30T, the Mavic 3 Enterprise
models and the Mini 4 Pro.

## Demo
[![DroneRoute showing an orbit around a village in 3D](/img/projects/droneroute/thumbnail.png)](https://app.droneroute.io)

Orbits, grids and scans start from a template, with a live preview on the map:

![DroneRoute orbit template with its radius, altitude and number of points](/img/projects/droneroute/template.png)

There is a [live demo](https://app.droneroute.io) if you want to try it without
installing anything.
