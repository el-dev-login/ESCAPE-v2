Update the Make Money page only. Add a section showing what's inside each account, and simplify the monthly flow above it. Leave every other page as it is.

If this folder uses Git, commit the current version first. Then tell me your plan in a few lines and wait for my OK.

Where this differs from PROMPT.md, follow this update.

## 1. Simplify the flow card

In "Where my $3,200 goes each month", remove the "Inside" text. Keep one short label per account:

- 401k: "On plan"
- HSA: "Not set up yet"
- IRA: "No monthly deposits yet"
- Brokerage: "More than planned"

Keep the amounts, line thickness and dotted lines as they are.

## 2. Add a new card directly below the flow

Title: "What's inside each account". Line under it: "Where you hold an investment affects how it's taxed."

Show five account rows in three groups, with the group name as a small heading. Each row has the account name, one horizontal bar showing its mix, and one fit label.

| Group | Account | Mix | Fit label |
|---|---|---|---|
| Taxed along the way | Brokerage | Sector funds 55%, International funds 25%, Muni bonds 20% | Good place for munis |
| Taxed later, when you take it out | 401k | Sector funds 85%, US broad-market funds 15% | Good place to add regular bonds |
| Taxed later, when you take it out | IRA | Sector funds 95%, US broad-market funds 5% | Good place to trim tech first |
| Not taxed again | Roth IRA | Sector funds 100% | Good place for high growth |
| Not taxed again | HSA, for medical costs | Empty dotted bar | Not set up yet |

- Use `positions.png` in the design folder for the colors and rounded bar style only. Do not copy its "Today" and "Plan" pairs. Each account gets one bar.
- Use the same color for each investment type as on the Save & Invest page. Muni bonds use the bonds color.
- All bars are the same length, because each shows a mix and not a dollar amount.
- Put percentages on segments wide enough to hold them, and one shared legend under the rows. Label sector funds "Sector funds, mostly tech".
- Fit labels have an icon and words, never color alone. Use a calm style, with no warnings.
- Below the legend, add in small text: "Cash and savings are held outside these accounts."
- Do not show dollar balances or add tax explanations beyond the wording here.

Put the new wording and numbers in `data.json` with the rest of Crystal's data.

## 3. Page order

Header, sentence, flow card, new card, "What to do next", then the two link rows.

## Before you tell me it's done

Look at the page at 1194 × 834 and 834 × 1194. Check that nothing is cut off or squeezed, the flow lines still meet their rows, both cards are easy to tell apart, and the other pages haven't changed. Do not deploy until I say so.
