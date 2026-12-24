---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Components.Charts

Source: `src/View/Components/Charts.pudu`

Charts drawn on the server with real text. Each value is text that a browser can select and a screen reader reads, so there is no table to open beside a chart. The drawing is a picture of the same text.

## Interface

- `type Bar = { label, amount, address, tone }` - one bar: its name, its value, the address it leads to (empty when it leads nowhere), and its tone.
- `type Heading = { title, note }` - the title of a chart and what must be known to read it.
- `type Headline = { value, label, strong, rest }` - a figure told large, with what it compares with.
- `const STRONG` (`"strong"`) and `QUIET` (`"quiet"`) - the two tones; a chart may also use `risk-` tones.
- `fn headlines(items: Array[Headline]) -> H.Node` - the figures of a page in one row; the first is the news.
- `fn columns(about: &Heading, one: Str, many: Str, bars: &Array[Bar]) -> H.Node` - columns over time, with gridlines and a scale on the left. The latest year is strong and earlier ones are quiet. Each column carries its value under its name, and the highest carries its value on top. Columns do not link: on a phone each is narrower than a finger.
- `fn ranking(about: &Heading, whole: Int, bars: &Array[Bar]) -> H.Node` - horizontal bars, each with its name, its value, its share of the whole, and a bar. A bar with an address links to it.
- `fn broad(about: &Heading, whole: Int, bars: &Array[Bar]) -> H.Node` - the same bars in a wider layout, for a chart that leads a section.
- `fn legend(items: Array[(Str, Str)]) -> H.Node` - what each tone stands for.
- `fn scattered(about: &Heading, cases: &Array[Case.Exported], from: Int, to: Int) -> H.Node` - every breach with a published figure, placed by the month it was reported and the people it reached. Each line of the scale is ten times the one below. The three largest are named.

## Depends on

- [[src/Domain/Case]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/View/Links]]
- Standard library and packages: Std.Html.Build, Std.Math.Float, Std.Option.

## Invariants

- Every value is real text. Nothing is hidden behind a control, and no chart needs a script to be read.
- The reveal animation is on the drawing (the `svg`), not on the mark. A clipped drawing is its own scroll container, so low bars would never show if the animation were on the mark.
- A column scale starts at zero, has at most four lines, and uses steps of one, two, or five times a power of ten.
- A share that is less than one per cent reads `<1 %`, never zero.
- The points of the scattered chart are out of the tab order. The listing beside them says the same, so only the pointer reaches them.

## Referenced by

[[src/View/Components/Figures]] · [[src/View/Pages/Home]] · [[src/View/Pages/Reports]] · [[src/_MOC]]
