// takes.js: Chris's "My take" slides, one per decision. The board shows one only after answers lock.
// Wording master: the "My take slides" section of the Notion page "Class 20 - The Wild West".
// title: the short answer.  table: the picture.  points: up to three.  ideas: ids from cards.js.
// **two asterisks** make text bold. last: true makes the table's last row bold.

export const TAKES = {
  "parlay": {
    title: "He’s half right. The app’s cut compounds, too.",
    table: { last: true, head: ["Games", "Your chance", "Fair payback", "App pays back", "App keeps"], rows: [["1", "1 in 2", "$2,000", "$1,909", "4.5%"], ["2", "1 in 4", "$4,000", "$3,645", "9%"], ["3", "1 in 8", "$8,000", "$6,958", "13%"], ["5", "1 in 32", "$32,000", "$25,359", "21%"]] },
    points: [
      "Long odds aren’t the problem. **Being underpaid for them is.**",
      "The app pushes parlays because it keeps more: **21% vs. 4.5%.**",
      "“So close”? 4 of 5 is **five times as likely** as 5 of 5, and it pays nothing.",
    ],
    ideas: ["compound", "services"],
  },
  "cosign": {
    title: "No, it isn’t free. The risk moved from the bank to you.",
    table: { head: ["", ""], rows: [["Extra interest the bank wanted for the risk", "Almost $3,600"], ["What you’re paid to take the risk", "$0"], ["What you could owe on day one", "$20,000"], ["What you could owe after 18 months", "About $14,800"]] },
    points: [
      "You become **the insurance company,** without collecting a premium.",
      "You don’t own the car, and it’s **on your credit.**",
      "I’m not telling you whether to sign. **I’m telling you what you’re signing.**",
    ],
    ideas: ["insurance", "services", "personal"],
  },
  "0dte": {
    title: "No. The deadline makes it a different game.",
    table: { head: ["", "Index fund", "Liz’s option"], rows: [["S&P 500 closes at $753 today", "+0.4%", "−100%"], ["$765 tomorrow", "+2%", "Already gone"], ["Where the money comes from", "Businesses’ profits", "Whoever took the other side"]] },
    points: [
      "Being right isn’t enough. She needs **the direction, the size and the deadline.**",
      "The screenshot is one day. **Where are the others?**",
      "Schwab’s own page: “generally not a good fit for beginner traders.”",
    ],
    ideas: ["timeline", "compound"],
  },
  "balance": {
    title: "Today, Anne is ahead by $64,000.",
    table: { last: true, head: ["", "Peter", "Anne"], rows: [["Assets", "$66,000", "$44,000"], ["Debts", "−$98,000", "−$12,000"], ["Net worth", "−$32,000", "+$32,000"]] },
    points: [
      "Income is what you make but it doesn’t tell us what we keep. **Net worth shows the total of what we’ve been keeping.**",
      "Most of Peter’s assets are a car that loses value. Most of Anne’s are in index funds that have time to grow.",
      "Earning $48,000 more is a real advantage. **How much is left over every month?**",
    ],
    ideas: ["spendless", "compound", "yourself"],
  },
  "guru": {
    title: "Half right, but luck looks like skill.",
    table: { last: true, head: ["Calls right in a row", "Gurus left, by luck alone"], rows: [["Start", "10,000"], ["1", "5,000"], ["2", "2,500"], ["3", "1,250"], ["4", "625"], ["5", "About 312"]] },
    points: [
      "Who gets paid? If 1,000 of 400,000 followers buy, the trader makes **$997,000,** whether or not it works.",
      "The test: **what does it cost, what will you earn, and how do you know?**",
      "What would change my mind: every call, over a long time, checked by someone independent.",
    ],
    ideas: ["yourself", "services"],
  },
  "predict": {
    title: "No. A stock is a piece of a business.",
    table: { head: ["", "A stock", "Tess’s contract"], rows: [["What you own", "A piece of a business", "Nothing"], ["Where the money comes from", "The business’s profits", "Whoever paid 49¢ for “No”"], ["Can it compound?", "Yes", "No, it ends February 1"]] },
    points: [
      "She’s right that people set the price, and it can be a useful forecast.",
      "“No house” doesn’t mean no one gets paid. **Kalshi gets its fee.**",
      "Following politics isn’t an edge. **Better research than everyone else’s** would be.",
    ],
    ideas: ["services", "compound"],
  },
  "job": {
    title: "Job B pays more, as long as Ari puts in 6%.",
    table: { last: true, head: ["", "Job A", "Job B"], rows: [["Salary", "$65,000", "$62,000"], ["Match (6%)", "$0", "$3,720"], ["Health insurance", "−$3,000", "−$1,200"], ["Worth per year", "$62,000", "$64,520"]] },
    points: [
      "**Your pay isn’t just your salary.**",
      "The match is a **100% return** the day the money goes in.",
      "She has to put in $3,720 of her own. If she puts in nothing, Job A wins by $1,200.",
    ],
    ideas: ["compound", "spendless"],
  },
};
