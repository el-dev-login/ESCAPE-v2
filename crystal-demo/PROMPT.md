# Build a clickable design demo of ESCAPE

Build a small web demo of ESCAPE, a personal finance strategy app. I will hand it to one person, Crystal, on an 11-inch iPad and watch how she reacts. I want to learn what is easy to understand, what is confusing, and what catches her interest.

The demo has two home page options that share the same facts and style, so that Crystal reacts to the layout. It also has a credit card guide, a Save & Invest page, and a Make Money page that opens from option 1 only.

This is a throwaway demo: no back end, accounts, analytics or real data. All figures are placeholders.

## How to work with me

I'm comfortable with technical things but I'm not a software engineer. Before writing code, look at the images in `design/`, then give me a short plan and any questions that would change what you build. Wait for my OK. Explain your main choices in plain language.

## Technical rules

- Plain HTML, CSS and JavaScript, with no framework, build step or outside services.
- Put all of Crystal's data and the wording about her finances in one file, `data.json`. Interface labels can live in the code.
- Load everything from this folder, including the font (Manrope) and icons. If you can't bundle Manrope, use the system font.
- Page loads and taps should feel instant. Avoid heavy animation.
- Design for 11-inch iPad Safari in landscape (1194 × 834), allowing for the browser toolbar. Portrait (834 × 1194) must also work.
- Everything works by touch, with targets of at least 44 × 44 pixels. Nothing depends on hover.
- Put everything the demo needs in a `site/` folder, with `index.html` at its top level. Keep this prompt, the `design/` images and the README outside it, because only `site/` gets deployed.
- Use relative links, so the demo works the same locally and when deployed.
- Tell search engines not to index it (`noindex`).
- I'll deploy it to my own Vercel account as a plain static site. Set it up so that works with no build settings. Do not deploy until I say so.
- In a short README, tell me how to preview it on my computer and how to deploy `site/` with the Vercel command line, including how to publish an update.

## Reference images

Match their style. **Where an image and this document differ, follow this document.** The images predate many decisions.

| Image | Use it for | Ignore |
|---|---|---|
| `option-1-reference.jpg` | Layout of option 1 | Progress bars and scores, "Next up" tasks, Taxes under Spend |
| `option-2-reference.jpg` | Layout of option 2 | "4 of 5" scores, the three light blue tags, the white progress box, the "Next step" box |
| `dark-blue-box-reference.jpg` | Look of the dark blue box only | Everything else, including the 60% |
| `save-invest-reference.jpg` | The Save & Invest page | The six boxes under the bars, "Close enough", the $24,000 next step |
| `make-money-reference.jpg` | The "Where my $3,200 goes each month" flow on the Make Money page | Everything else except the page title: the status, plan sentence, three boxes, next step, "See all 7 parts". In the flow, use the labels in this document. |
| `card-guide-reference.jpg` | The card guide's three columns and Close button | Its cards and rates, uneven alignment, and black, white and gray styling |

## Look and feel

- Calm, modern and easy to read. Generous text sizes and white space. It should never feel like a spreadsheet or like work.
- Background `#F4EFE9`, cards `#FBFAF6`, inner cards `#F8F5EE`. Main blue `#1A6A9F`, light blue `#E0F8FF`, dark navy `#002252`. Purple `#5B4E9B` and `#EAE6FF` as sparing accents. Text `#211A13`.
- Status colors: green `#347B5D`, gold `#B4880D`, orange `#C8682E`. Use them for icons and pills, with dark text beside them.
- Use a frosted glass effect only on the bottom menu and the card guide pop-up. Cards stay solid.
- Text contrast meets WCAG AA. Status always has words and an icon, never color alone.
- No sparkle icons, chatbots or purple gradients. Crystal is wary of AI.
- Calm wording with no guilt or fake urgency. Show no due dates.
- Do not add net worth, account balances, overall percentages, scores or bank-linking prompts.

## Shared by both options

- **Top bar:** "ESCAPE" wordmark, a "Buying something?" button, and a circle with "CR".
- **Strategy sentence:** "Grow what you earn, spend it where it earns you travel, and protect it so nothing slips."
- **Reminder:** a slim card with a bell icon below the dark blue box: "Your car payment autopay doesn't work." It is information, not a task, so it has no button.
- **Category status:** three small pills plus words. On track fills three pills (green), Partly set up fills two (gold), Needs work fills one (orange).
- **Bottom corners:** a round menu button on each side.
- **Bottom center:** a small, quiet "1 | 2" switch that I use to change options.

| Category | Status |
|---|---|
| Spend | On track |
| Save & Invest | Partly set up |
| Borrow | On track |
| Taxes | Needs work |
| Accounts & Security | Partly set up |

## Option 1: three jobs

**Top left card, titled "When you're ready, Crystal".** Two optional decisions:

- "What airline do you want to prioritize?" Reason: "It would help narrow down which travel card and points to focus on."
- "Do you want to pay extra on your loans?" Reason: "Both loan rates are lower than what your savings earn, so there's no rush."

**Top right dark blue box, titled "Your strategy".** The strategy sentence, then three labels: Make, Spend, Protect.

**Below: three equal cards.** Each has a title, a sentence, its categories with their status, what's working (check icon), what's not there yet (open circle), a light blue "Top next step" box with its reason, and an outlined button at the bottom: "Open Make Money", "Open Spend Money" or "Open Protect Money". Do not give the three cards a status of their own.

| | Make Money | Spend Money | Protect Money |
|---|---|---|---|
| Sentence | Keep a 6-month cushion, fill 401k, HSA and IRA first, then auto-invest the rest. | Put every purchase on the card that earns most, and pay loans on time. | Lock down logins, freeze credit, and keep the right coverage in place. |
| Categories | Save & Invest; Taxes | Spend; Borrow | Accounts & Security |
| Working | Saving is automatic; 401k is on track to max | Best card picked for each kind of purchase; Student loan is on autopay | Password manager and credit freeze are in place |
| Not there yet | More in tech than planned; HSA and IRA contributions aren't set up | No card earns more than 2x on general travel | 2FA is missing on some accounts; Insurance hasn't been reviewed |
| Top next step | Set up HSA contributions | Add a card that earns more than 2x on general travel | Turn on 2FA for every financial account |
| Reason | It lowers your taxes. | You'd earn more on trips you already take. | It makes your accounts harder to break into. |

## Option 2: five categories

**Top left card, titled "Here's what's next, Crystal".**

- Task: "Add a card that earns more than 2x on general travel." Reason: "You'd earn more on trips you already take."
- Task: "Set up HSA contributions." Reason: "It lowers your taxes."
- Optional decision: "What airline do you want to prioritize?" Reason: "It would help narrow down which travel card and points to focus on."

Make tasks and the decision look different, as in the reference image.

**Top right dark blue box, titled "My 2027 financial plan".** "2 of 5 areas on track", then "Biggest opportunity: Taxes".

**Below: one wide card.** The label "Your strategy" and the strategy sentence run across the top. The five categories are listed on the left with their status. The selected category opens on the right, starting with Taxes. The right side shows the category name, status, "Strategy" sentence, "2027 plan" items with their state, and an "Open [category]" button.

| Category | Strategy | 2027 plan items |
|---|---|---|
| Spend | Put every purchase on the card that earns most, and turn points into travel. | Use the best card for each kind of purchase: in place. Add a card that earns more than 2x on general travel: not started. |
| Save & Invest | Keep a cushion, and invest the rest mostly in broad US funds. | Save $3,200 a month automatically: in place. Keep 95% of my money working: 85% today. Hold 30% in sector funds: 70% today. |
| Borrow | Pay every loan on time. | Student loan on autopay: in place. Car loan paid by hand each month: in place. |
| Taxes | Use every tax-advantaged account before investing in taxable ones. | Max my 401k: on track. Max my HSA: not started. Max my IRA: not started. |
| Accounts & Security | Make accounts hard to break into, and keep money insured. | Password manager and credit freeze: in place. 2FA on every account: partly done. Insurance review: not started. |

## Credit card guide

A pop-up over the current page, opened from "Buying something?". Follow the idea in `card-guide-reference.jpg`, in ESCAPE's own style: a simple three-column table with a clear "Close" button at the bottom right.

Crystal should find her answer in a second or two. Make the text large, make the card name the boldest thing in each row, left-align each column, and show all nine rows and the Close button without scrolling in landscape.

| Category | Card to use | You earn |
|---|---|---|
| General spend | Capital One Venture Rewards | 2x miles |
| Groceries | Amex Blue Cash Preferred | 6% cash back |
| Restaurants | Chase Sapphire Preferred | 3x points |
| Gas | Chase Sapphire Preferred | 3x points |
| Travel | Chase Sapphire Preferred | 2x points |
| Flights | Chase Sapphire Preferred | 2x points |
| United flights | United Explorer | 3x miles |
| Vacation homes | Chase Sapphire Preferred | 3x points |
| Streaming | Amex Blue Cash Preferred | 6% cash back |

## Save & Invest page

The same page for both options. It answers "Is my money where I said I wanted it?" and "If not, what exactly do I need to do?"

1. **Header:** back arrow, "Save & Invest", status "Partly set up".
2. **"My 2027 plan" card:**
   - Sentence: "Save $3,200 a month automatically, keep 95% of my money working, and use US broad-market funds as the base."
   - Three boxes, each with today, plan and a gap label:
     - Saved each month: $3,200 today, plan $3,200. On plan
     - Money working: 85% today, plan 95%. A bit off
     - Sector funds, mostly tech: 70% today, plan 30%. Far off
   - Two stacked horizontal bars, "Today" and "My plan", in the same color order, with percentages on the segments wide enough to hold them. Under them, a one- or two-line legend with names and colors only.
3. **"What to do next" card:** "Move about $70,000 from tech funds into US broad-market funds." Second line: "Start in your IRA, where selling isn't taxed." Button: "Add to my to-dos".
4. **Collapsed row:** "See all 7 parts of my plan". It expands to the list below.

| Investment mix | Today | Plan |
|---|---|---|
| Cash | 15% | 5% |
| High-yield savings | 5% | 10% |
| Bonds | 2% | 10% |
| US broad-market funds | 6% | 35% |
| Sector funds | 70% | 30% |
| International funds | 2% | 10% |

| Part of my plan | Today | Plan | Gap label |
|---|---|---|---|
| Saved each month | $3,200 | $3,200 | On plan |
| Money working | 85% | 95% | A bit off |
| Sector funds, mostly tech | 70% | 30% | Far off |
| US broad-market funds | 6% | 35% | Far off |
| Bonds | 2% | 10% | A bit off |
| International funds | 2% | 10% | A bit off |
| High-yield savings | 5% | 10% | On plan |

Gap labels: within 5 points is "On plan", more than 5 and up to 15 is "A bit off", and more than 15 is "Far off". "Money working" means everything except cash.

## Make Money page

Opens from option 1 only. It shows whether each month's savings go into the right accounts. Reuse the header, cards and menu from the Save & Invest page.

1. **Header:** back arrow, "Make Money". No status.
2. **Sentence:** "Keep a 6-month cushion, fill 401k, HSA and IRA first, then auto-invest the rest."
3. **Flow card, "Where my $3,200 goes each month":** match the reference. One "$3,200 a month, automatically" block on the left, with lines to four account rows. Line thickness shows today's amount. A dotted line means no deposits yet. Draw the lines so they stay attached to the rows at both iPad sizes.

| Account | Today | Plan | Inside | Label |
|---|---|---|---|---|
| 401k | $2,000/mo | $2,000 | Mostly tech funds | Fits this account |
| HSA | $0/mo, dotted | $350 | (leave blank) | Not set up yet |
| IRA | $0/mo, dotted | $600 | Mostly tech funds | No monthly deposits yet |
| Brokerage | $1,200/mo | $250 | Tech funds, cash, some bonds | Bonds may fit better in your 401k |

   Show one label per row. In the key, the dotted line reads "No deposits yet".

4. **"What to do next" card:** "Set up your HSA and send it $350 a month from what now goes to brokerage." Second line: "It lowers your taxes." Button: "Add to my to-dos".
5. **Two link rows with status:** "Save & Invest, Partly set up" and "Taxes, Needs work".

## What each tap does

| Tap | Result |
|---|---|
| "Buying something?" | Opens the card guide. The Close button or a tap outside closes it. |
| Save & Invest in option 1 | Opens the Save & Invest page |
| "Open Make Money" in option 1 | Opens the Make Money page |
| "Save & Invest" on the Make Money page | Opens the Save & Invest page |
| A category in option 2 | Shows it on the right |
| "Open Save & Invest" in option 2 | Opens the Save & Invest page |
| "See all 7 parts of my plan" | Expands or collapses the list |
| "Add to my to-dos" | The button changes to "Added" |
| Back arrow | Returns to the previous page |
| ESCAPE wordmark | Returns to the home page of the current option |
| Either menu button | Expands a strip of icons across the bottom that scrolls sideways if needed: Home, My info, To-dos, Spend, Save & Invest, Borrow, Taxes, Accounts & Security, Settings. Only Home and Save & Invest open. |
| "1 \| 2" switch | Shows that option's home page |
| Anything else that looks tappable | Shows a brief "Coming later" note |

Reloading the page resets everything.

## Before you tell me it's done

Open the demo at both iPad sizes and look at it. Check that:

- Every tap in the table works wherever it applies, and nothing is a dead end.
- No text is cut off, overlapping or squeezed.
- The wording and numbers match this document, and shared content is identical in both options.
- There are no console errors, and nothing loads from the internet.

Then tell me how to preview it, and list anything you changed or couldn't do.
