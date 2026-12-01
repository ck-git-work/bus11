// cards.js: everything students can see. Published, so NO answers or scoring notes in here
// (those are in judge/private.mjs, which stays off the website).
//
// To add a decision: copy a block in CARDS, give it a new id, and add the same id to judge/private.mjs.
// **two asterisks** make text bold. Blocks appear in order.

export const SETTINGS = {
  seconds: 240,        // time to answer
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
    id: "0dte",
    title: "Liz’s Zero-Day Option",
    blocks: [
      { p: "Your friend Liz texts you a screenshot: **$100 became $1,100 yesterday.** She says, “I’m buying 0DTE options on the S&P 500. It’s essentially the same thing your professor told you to buy.”" },
      { p: "You look up 0DTE and learn it means “zero days to expiration.” This morning Liz is paying **$100** for an options contract on SPY, an S&P 500 fund priced at **$750**." },
      { p: "Her contract only exists today. When the market closes at 1pm, it pays Liz based on SPY’s price at that moment, and then it’s gone. If SPY is at $754 or less, it pays nothing, even if SPY jumps tomorrow." },
      { p: "You ask AI to make you a table of how it pays off:" },
      { table: {
        head: ["S&P 500 today", "SPY closes at", "Liz gets back", "Liz’s profit", "Profit on $100 in the index fund"],
        rows: [
          ["Down 1%", "$742.50", "$0", "−$100", "−$1.00"],
          ["Flat", "$750.00", "$0", "−$100", "$0"],
          ["Up 0.5%", "$753.75", "$0", "−$100", "+$0.50"],
          ["Up 0.67%", "$755.00", "$100", "$0", "+$0.67"],
          ["Up 1%", "$757.50", "$350", "+$250", "+$1.00"],
          ["Up 2%", "$765.00", "$1,100", "+$1,000", "+$2.00"],
        ] } },
      { p: "You also find Charles Schwab’s page. It says these options can cost less than longer-dated ones, carry limited overnight risk, and are usually cheap to trade in and out of. Schwab offers them, so they must be legit." },
    ],
    question: "Is Liz right that it’s the same thing? Would you buy one?",
  },
  {
    id: "parlay",
    title: "Marcus’s Parlay (DRAFT)",
    blocks: [
      { p: "Your cousin Marcus lives in Arizona, where sports betting apps are legal. He sends you a screenshot of last night’s parlay: five games, and every pick had to be right. **He got 4 out of 5.** “So close! That’s a B in your class. I’m due.”" },
      { p: "His app just offered him another 5-game parlay with $10. He wants you to split it with him. Say every game is a coin flip:" },
      { table: {
        head: ["Games you must get right", "Your chance", "$10 pays back"],
        rows: [["1", "1 in 2", "$19"], ["2", "1 in 4", "$36"], ["3", "1 in 8", "$70"], ["5", "1 in 32", "$254"]],
      } },
      { p: "He never gets a push notification for a one-game bet. It’s always parlays." },
    ],
    question: "Why does the app push parlays? Would you split it with Marcus?",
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
      return `<div class="tw"><table class="pay"><thead><tr>${b.table.head.map((h) => `<th>${rich(h)}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }
    return "";
  };
  const ask = `<p class="ask">${rich(card.question)}</p>`;
  if (!split || !card.blocks.some((b) => b.table)) return card.blocks.map(one).join("") + ask;
  const k = card.blocks.findIndex((b) => b.table);   // the table and everything after it go on the right
  return `<div class="split"><div>${card.blocks.slice(0, k).map(one).join("")}</div><div>${card.blocks.slice(k).map(one).join("")}</div></div>` + ask;
}
