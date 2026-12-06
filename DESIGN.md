---
name: OcelotShift
description: A bilingual product site for inspecting a local research workspace.
colors:
  opening: "#173a31"
  opening-ink: "#f4f7ef"
  download: "#def5a1"
  download-ink: "#17392b"
  selected: "#dce8dc"
  selected-ink: "#203d32"
  canvas: "#f7f7f2"
  paper: "#fffefb"
  ink: "#293b33"
  muted: "#59665d"
  accent: "#097322"
  soft: "#edf0e8"
  line: "#d2d8d1"
typography:
  display:
    fontFamily: '-apple-system, "PingFang SC", sans-serif'
    fontSize: "clamp(40px, 4.6vw, 74px)"
    fontWeight: 690
    lineHeight: 1.08
    letterSpacing: "-.038em"
  body:
    fontFamily: '-apple-system, "PingFang SC", sans-serif'
    fontSize: "16px"
    lineHeight: 1.65
  document-title:
    fontFamily: 'Georgia, "Songti SC", serif'
    fontWeight: 600
    fontSize: "clamp(27px, 3vw, 43px)"
    lineHeight: 1.2
rounded:
  switch: "5px"
  download: "7px"
  figure: "9px"
components:
  download:
    backgroundColor: "{colors.download}"
    textColor: "{colors.download-ink}"
    rounded: "{rounded.download}"
    padding: "12px 20px"
  selected-view:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.selected-ink}"
    rounded: "{rounded.switch}"
    padding: "8px 13px"
---

# OcelotShift design system

## Overview

**Creative North Star: "The research workbench"**

The visitor can inspect a live mathematics workspace and focus on either the book or the agent conversation. The workspace screenshot carries the detail. A short caption explains what to look for.

- Real product views with readable captions
- Compact bilingual navigation beside the cat mark
- Distinct surfaces for source material and agent commentary

## Colors

The opening uses a deep forest gradient with pale lettering. Lime marks the download action. A quieter sage fill identifies the selected workspace view. Below the opening, use canvas for the page, paper for reading and soft for supporting material. These surfaces, the ink, accent and dividers follow the system appearance. Green additions and struck-through red deletions distinguish the two sides of an edit.

## Typography

System sans serves the masthead, headlines, controls and explanatory text in both languages. Balance the display heading across lines and keep its introduction within 55ch. The sample document uses Georgia and Songti SC for its title to distinguish the source from surrounding controls.

## Layout

Center the content within 92% of the viewport, up to 1224px. On wide screens, align the download with the bottom of the introductory copy and place the view selector above the screenshot. Chapters pair a heading and introduction with evidence in a second column. At 730px and below, stack these sections in reading order and show the screenshot at its natural aspect ratio.

## Elevation & Depth

Fine rules divide navigation, the workspace and chapter rows. The embedded exercise has a faint shadow. Enlarged screenshots open against a dark translucent backdrop.

## Shapes

Use modest rounding on controls. Join a screenshot and its caption edge to edge, rounding only the four outer corners. Keep the chapter layout open with horizontal dividers.

## Components

- **Download link.** Pair the platform action with a directional arrow and nearby architecture information.
- **Workspace selector.** Keep the four buttons in workspace, book, conversation and history order. Open on the full workspace and expose the current choice through its filled state and pressed attribute.
- **Evidence figure.** Pair the view with a caption and an underlined full-size link. Keep a visible close control in the enlarged view.
- **Practice exercise.** Keep source text on paper and agent commentary on a tinted surface. Connect each version to its source.
- **Focus.** Give keyboard focus a 3px outline with a 3px offset. Use a light lime outline against the forest surface.

## Do's and Don'ts

- Do keep the citation, version comparison and restored text identifiable in the example.
- Do keep the full-size view reachable by keyboard.
- Don't present illustrative research as a customer record.
