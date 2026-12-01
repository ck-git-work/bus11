// cards.js: everything students can see. Published, so NO answers or scoring notes in here
// (those are in judge/private.mjs, which stays off the website).
//
// To add a decision: copy a block in CARDS, give it a new id, and add the same id to judge/private.mjs.
// **two asterisks** make text bold. Blocks appear in order. A card with bonus: "..." gets a number box on the phones.

export const SETTINGS = {
  seconds: 300,        // time to answer
  warn: 30,            // the clock turns red with this many seconds left
  maxChars: 700,       // longest answer
  course: "Powerful Ideas & Skills Game",
};

export const IDEAS = [
  { id: "compound", text: "Compound interest + time is an incredibly powerful force—have it work for you." },
  { id: "personal", text: "Personal finance is…personal. You decide how best to employ the ideas we discuss in this class." },
  { id: "spendless", text: "Spend less than you earn. Save and invest the difference." },
  { id: "services", text: "Use financial services. Don’t let them use you." },
  { id: "yourself", text: "Investing in yourself is often the best return." },
  { id: "timeline", text: "Your timeline picks your investment." },
  { id: "insurance", text: "Insurance exists for catastrophes, not wealth accumulation." },
];

export const CARDS = [
  {
    id: "parlay",
    title: "Donnie’s Parlay",
    blocks: [
      { p: "Your cousin Donnie lives in Arizona, where sports betting apps are legal. He bets five-game parlays which means every pick has to be right for his bet to pay. Last night **he got 4 out of 5.** “So close!”" },
      { p: "Tonight he wants you to split a $1,000 parlay. **“It’s compounding! Every win rolls into the next game. Your professor loves compounding.”**" },
      { p: "Each game uses a point spread, which is set to make the odds of winning the bet about a coin flip (50/50):" },
      { table: { head: ["Games you must get right", "$1,000 pays back"], rows: [["1", "$1,909"], ["2", "$3,645"], ["3", "$6,958"], ["5", "$25,359"]] } },
      { p: "The app keeps sending alerts to his phone with offers for parlays and he wants you to join in." },
    ],
    question: "Is Donnie right that it’s compounding? Would you split it with him?",
  },
  {
    id: "cosign",
    title: "Vanessa’s Car Loan",
    blocks: [
      { p: "Your best friend Vanessa needs a $20,000 car to get to a new job. Vanessa has missed some payments in the past, so the bank quotes two prices for a five-year loan:" },
      { table: { head: ["", "Rate", "Monthly payment", "Total interest"], rows: [["Vanessa alone", "14%", "$465", "$7,922"], ["With a co-signer", "8%", "$406", "$4,332"]] } },
      { p: "**“You learned to use financial services, so let’s use them! Your good credit saves me almost $3,600, and it costs you nothing, so co-sign my loan for me please.”**" },
    ],
    question: "Is Vanessa right that it costs you nothing? It’s the same borrower and the same car, so why does the bank charge almost $3,600 less when you sign?",
  },
  {
    id: "0dte",
    title: "Liz’s Zero-Day Option",
    blocks: [
      { p: "Your friend Liz texts you a screenshot of her Robinhood account showing that she invested **$100 yesterday morning and it turned into $1,100 by the end of the day.** She says, “I have been buying 0DTE options on the S&P 500. It’s essentially the same thing your professor told you to buy. You should be doing this too—you are missing out!”" },
      { p: "You look up 0DTE and learn it means “zero days to expiration.” This morning Liz is paying **$100** for an options contract on the S&P 500 which is currently trading at a price of $750 per share." },
      { p: "Her contract only exists today. When the market closes at 1pm, it pays Liz based on the S&P 500’s price at that moment, and then it’s gone. If the S&P 500 is at $754 or less at the end of the trading day, it pays nothing." },
      { p: "You ask AI to make you a table of how it pays off:" },
      { table: {
        head: ["S&P 500 today", "S&P 500 closes at", "Liz gets back", "Liz’s profit", "Profit on $100 in the index fund"],
        rows: [
          ["Down 1%", "$742.50", "$0", "−$100", "−$1.00"],
          ["Flat", "$750.00", "$0", "−$100", "$0"],
          ["Up 1%", "$757.50", "$350", "+$250", "+$1.00"],
          ["Up 2%", "$765.00", "$1,100", "+$1,000", "+$2.00"],
        ] } },
      { p: "You also find Charles Schwab’s page on 0DTE options. It says these options can cost less than longer-dated ones, carry limited overnight risk, and are usually cheap to trade in and out of. Schwab offers them, so they must be legit." },
    ],
    question: "Is Liz right that it’s the same thing your professor told you about? Would you buy one?",
  },
  {
    id: "balance",
    title: "Peter and Anne’s Balance Sheets",
    blocks: [
      { p: "Peter and Anne graduated together five years ago." },
      { p: "Peter says, **“I invested in myself, and it paid off. I make almost twice as much as Anne, and I have $66,000 in assets. Anne owns $44,000. I’m way ahead.”**" },
      { table: { head: ["", "Peter", "Anne"], rows: [["Salary", "$110,000", "$62,000"], ["Car", "$55,000", "$9,000"], ["Savings", "$3,000", "$8,000"], ["401(k), in index funds", "$8,000", "$27,000"], ["Car loan", "$52,000", "$0"], ["Student loans", "$40,000", "$12,000"], ["Credit card balance", "$6,000", "$0"]] } },
    ],
    question: "Is Peter right? Who is in better financial shape, and what’s one more thing you’d want to know?",
  },
  {
    id: "guru",
    title: "Leon’s Guru",
    blocks: [
      { p: "Your roommate, Leon, follows a trader on TikTok with 400,000 followers. Before each of the last five months, the trader posted whether the market would go up or down. **All five calls were right.** You check the dates, and they’re real." },
      { p: "The trader sells a course for **$999**. It teaches the method and includes a private group chat to share trading ideas. The reviews are full of screenshots of people’s winnings." },
      { p: "Leon wants to buy it. **“Your professor said investing in yourself is often the best return. I’m investing in myself! I’ll make it back in one good month.”**" },
    ],
    question: "Is Leon right that it’s investing in yourself? Would you buy it?",
  },
  {
    id: "predict",
    title: "Tess’ Prediction Market",
    blocks: [
      { p: "Your friend Tess uses Kalshi, a prediction market app. Each contract pays **$1 if something happens and $0 if it doesn’t.** Right now, “Gavin Newsom announces a run for president before February 1” costs **51¢**." },
      { table: { head: ["Tess’ plan: 100 “Yes” contracts", ""], rows: [["Cost", "$51.00"], ["Kalshi’s fee", "$1.75"], ["Newsom announces", "Gets $100"], ["Newsom doesn’t", "Gets $0"]] } },
      { p: "**“I did my research. I follow politics. This isn’t gambling. It’s not a casino, there’s no house. It’s people buying and selling, just like the stock market. Your professor told you to own stocks! This is no different.”**" },
    ],
    question: "Is Tess right that prediction markets are like buying stock?",
  },
  {
    id: "job",
    title: "Ari’s Job Offers",
    blocks: [
      { p: "Your friend Ari is 25 and has two job offers. The work hours, commute and potential for advancement are about the same at each job." },
      { p: "Ari asks for your advice: **“I’m leaning toward Job A. It pays more, so I can save and invest more.”**" },
      { table: { wrap: true, head: ["", "Job A", "Job B"], rows: [["Salary", "$65,000", "$62,000"], ["401(k) match", "None", "Dollar for dollar, up to 6% of her pay, hers right away"], ["Health insurance (same plan), Ari’s share comes out of her paycheck", "$250 a month", "$100 a month"]] } },
    ],
    question: "What do you tell her? Which job, and why?",
    bonus: "If Ari saves and invests the difference in total pay and benefits between the two jobs each year, what will that difference be worth when she’s 65 if she earns 8% on her savings?",
    bonusMax: 5,
  },
];

export const cardById = (id) => CARDS.find((c) => c.id === id) || null;
export const ideaById = (id) => IDEAS.find((i) => i.id === id) || null;

const escText = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rich = (s) => escText(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
// split = true puts the table beside the text (for the board).
export function cardHtml(card, split = false) {
  const one = (b) => {
    if (b.p) return `<p>${rich(b.p)}</p>`;
    if (b.table) {
      return `<div class="tw"><table class="pay${b.table.wrap ? " wrap" : ""}"><thead><tr>${b.table.head.map((h) => `<th>${rich(h)}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }
    return "";
  };
  const ask = `<p class="ask">${rich(card.question)}</p>` + (card.bonus ? `<p class="bonus"><b>Bonus (up to ${card.bonusMax} points):</b> ${rich(card.bonus)}</p>` : "");
  if (!split || !card.blocks.some((b) => b.table)) return card.blocks.map(one).join("") + ask;
  const k = card.blocks.findIndex((b) => b.table);   // the table and everything after it go on the right
  return `<div class="split"><div>${card.blocks.slice(0, k).map(one).join("")}</div><div>${card.blocks.slice(k).map(one).join("")}</div></div>` + ask;
}

// "$12,000", "12k" and "0.012 million" all become plain dollars. Anything else is null.
export function dollars(s) {
  const m = String(s ?? "").toLowerCase().replace(/[$,\s~]/g, "").replace(/^(about|around|approx\.?|approximately)/, "").match(/^(\d+(?:\.\d+)?|\.\d+)(k|thousand|m|mil|mm|million)?(dollars)?\.?$/);
  if (!m) return null;
  return Number(m[1]) * (!m[2] ? 1 : m[2] === "k" || m[2] === "thousand" ? 1e3 : 1e6);
}
