---
title: Tarot Elements
description: Learning Tarot with Lit & Markdown
order: 1
templateEngineOverride: njk,md
---

# Tarot Elements

<div class="tarot-archive">

[tarot-elements](https://www.npmjs.com/package/tarot-elements) is a small `<tarot-card>` web component, built with Lit, for writing tarot readings in plain Markdown or HTML. Drop a tag in a post with the card's name and it renders the card art, with optional notes inside the tag. It's what powers the Daily Tarot on the home page.

<tarot-card name="Seven of Swords" reversed></tarot-card>
<tarot-card name="The Fool"></tarot-card>
<tarot-card name="Four of Wands"></tarot-card>

Daily Tarot Archive

<ul>
  {%- for reading in collections.tarot | reverse %}
    <li><a href="{{ reading.url }}">{{ reading.data.title }}</a></li>
  {%- endfor %}
</ul>

</div>
