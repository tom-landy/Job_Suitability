const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/root/.claude/skills/synced/d3d7d9b1-aa8b-4bd1-9656-82b2dacd6f9c_2d837657-0d10-4e6b-bf9a-f2554e53f910/pptx/scripts/apply_theme.js");

const THEME = {
  name: "Fix It",
  headFontFace: "Arial",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "0B1B3F", lt1: "FFFFFF", dk2: "16295A", lt2: "EEF1F7",
    accent1: "FFD166", accent2: "E4572E", accent3: "17A398", accent4: "2E86DE", accent5: "6C4AB6", accent6: "8E73D1",
    hlink: "2E86DE", folHlink: "6C4AB6"
  }
};

const OUT = process.argv[2];
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Fix It: Sandpiper Bay Hotel";
const C = pres.SchemeColor;
const SOFT = "C9D2E8";      // body text on navy
const INK_SOFT = "4A5568";  // body text on white
const W = 13.333, M = 0.7;

// ---------- Layouts ----------
pres.defineSlideMaster({
  title: "DARK",
  background: { color: "0B1B3F" },
  objects: [
    { placeholder: { options: { name: "eyebrow", type: "body", x: M, y: 0.45, w: W - 2 * M, h: 0.4, fontSize: 14, bold: true, color: C.accent1, charSpacing: 2, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.85, w: W - 2 * M, h: 0.9, fontSize: 40, bold: true, color: C.background1, fontFace: "Arial", margin: 0, valign: "top", align: "left" }, text: "" } }
  ],
  slideNumber: { x: W - 1.0, y: 6.9, w: 0.5, h: 0.3, fontSize: 11, color: SOFT, align: "right" }
});
pres.defineSlideMaster({
  title: "LIGHT",
  background: { color: "FFFFFF" },
  objects: [
    { placeholder: { options: { name: "eyebrow", type: "body", x: M, y: 0.45, w: W - 2 * M, h: 0.4, fontSize: 14, bold: true, color: "8A5A00", charSpacing: 2, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.85, w: W - 2 * M, h: 0.9, fontSize: 40, bold: true, color: C.text1, fontFace: "Arial", margin: 0, valign: "top", align: "left" }, text: "" } }
  ],
  slideNumber: { x: W - 1.0, y: 6.9, w: 0.5, h: 0.3, fontSize: 11, color: INK_SOFT, align: "right" }
});
pres.defineSlideMaster({
  title: "ACCENT",
  background: { color: "FFD166" },
  objects: [
    { placeholder: { options: { name: "eyebrow", type: "body", x: M, y: 0.6, w: W - 2 * M, h: 0.4, fontSize: 14, bold: true, color: C.text1, charSpacing: 2, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: M, y: 1.3, w: 11.2, h: 4.6, fontSize: 30, bold: true, color: C.text1, fontFace: "Arial", margin: 0, valign: "top" }, text: "" } }
  ]
});
pres.defineSlideMaster({
  title: "COVER",
  background: { color: "0B1B3F" },
  objects: [
    { placeholder: { options: { name: "eyebrow", type: "body", x: M, y: 1.5, w: 10, h: 0.4, fontSize: 16, bold: true, color: C.accent1, charSpacing: 2, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 2.0, w: 10, h: 1.8, fontSize: 96, bold: true, color: C.background1, fontFace: "Arial", margin: 0, valign: "top", align: "left" }, text: "" } },
    { placeholder: { options: { name: "sub", type: "body", x: M, y: 3.9, w: 10, h: 0.6, fontSize: 24, color: SOFT, margin: 0 }, text: "" } }
  ]
});

// ---------- Helpers ----------
const SEATS = {
  T: { name: "Coordinator", shape: pres.ShapeType.triangle, color: C.accent2 },
  O: { name: "Operations", shape: pres.ShapeType.ellipse, color: C.accent3 },
  S: { name: "Customer & Comms", shape: pres.ShapeType.rect, color: C.accent4 },
  D: { name: "Finance & Quality", shape: pres.ShapeType.diamond, color: C.accent6 }
};
function seatShape(slide, k, x, y, size) {
  slide.addShape(SEATS[k].shape, { x, y, w: size, h: size, fill: { color: SEATS[k].color }, line: { type: "none" }, objectName: SEATS[k].name + " shape", altText: SEATS[k].name });
}
function card(slide, x, y, w, h, dark, name) {
  slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: dark ? C.text2 : C.background2 }, line: { type: "none" }, objectName: name });
}
function head(slide, eyebrow, title) {
  slide.addText(eyebrow.toUpperCase(), { placeholder: "eyebrow" });
  slide.addText(title, { placeholder: "title" });
}

// ---------- Slides ----------
pres.addSection({ title: "Welcome and roles" });

let s = pres.addSlide({ masterName: "COVER", sectionTitle: "Welcome and roles" });
s.addText("T LEVEL MANAGEMENT AND ADMINISTRATION", { placeholder: "eyebrow" });
s.addText("Fix It", { placeholder: "title" });
s.addText("Case study: Sandpiper Bay Hotel, Bexhill-on-Sea", { placeholder: "sub" });
["T", "O", "S", "D"].forEach((k, i) => seatShape(s, k, M + i * 0.85, 5.6, 0.6));
s.addNotes("Students sit in the role the quiz gave them last lesson. Every team works on the same case study.");

s = pres.addSlide({ masterName: "DARK", sectionTitle: "Welcome and roles" });
head(s, "Use your role from the quiz", "Roles");
const seatText = {
  T: "Leads the team and chooses the change model. Makes the final decision on each stakeholder card. Writes the summary.",
  O: "Works out what is going wrong. Draws up the 12-week plan and critical path.",
  S: "Plans how to get staff and guests back on side. Keeps the stakeholder log.",
  D: "Keeps the package within budget, works out the savings and how to measure success."
};
["T", "O", "S", "D"].forEach((k, i) => {
  const cw = 2.8, gap = 0.21, x = M + i * (cw + gap), y = 2.1;
  card(s, x, y, cw, 4.4, true, SEATS[k].name + " card");
  seatShape(s, k, x + 0.35, y + 0.35, 0.7);
  s.addText(SEATS[k].name, { x: x + 0.35, y: y + 1.25, w: cw - 0.6, h: 0.9, valign: "top", fontSize: 22, bold: true, fontFace: "Arial", color: C.background1, margin: 0, isTextBox: true });
  s.addText(seatText[k], { x: x + 0.35, y: y + 2.25, w: cw - 0.6, h: 2.0, fontSize: 17, color: SOFT, margin: 0, valign: "top", isTextBox: true });
});
s.addNotes("One person in each role. In a team of three, Operations also does Finance and Quality. Names go on the Roles page of the pack.");

pres.addSection({ title: "The case study" });

s = pres.addSlide({ masterName: "DARK", sectionTitle: "The case study" });
head(s, "The case study", "Sandpiper Bay Hotel");
[["52", "rooms"], ["38", "staff, 14 on reception"], ["£2.4m", "turnover a year"], ["30", "years family owned"]].forEach((f, i) => {
  const cw = 2.8, gap = 0.21, x = M + i * (cw + gap);
  card(s, x, 2.1, cw, 2.1, true, "Fact " + (i + 1));
  s.addText(f[0], { x: x + 0.3, y: 2.3, w: cw - 0.6, h: 1.0, fontSize: 54, bold: true, fontFace: "Arial", color: C.accent1, margin: 0, isTextBox: true });
  s.addText(f[1], { x: x + 0.3, y: 3.35, w: cw - 0.6, h: 0.6, fontSize: 17, color: SOFT, margin: 0, isTextBox: true });
});
s.addText("A seafront hotel in Bexhill with a restaurant and a function suite for weddings. Busy in summer, coach tours in winter and always fully booked at Easter.",
  { x: M, y: 4.7, w: 10.5, h: 1.2, fontSize: 22, color: C.background1, margin: 0, valign: "top", isTextBox: true });
s.addNotes("Family owned, with a good local reputation. Easter is its busiest time of year.");

s = pres.addSlide({ masterName: "DARK", sectionTitle: "The case study" });
head(s, "Background", "What happened");
[["1", "September", "The hotel replaced its paper diary and spreadsheet with a new booking system, StayDesk. It cost £22,000."],
 ["2", "The launch", "It was switched on over one weekend. Staff had a two-hour training session on the Sunday. The night staff didn't attend."],
 ["3", "Now", "Twelve weeks later, most of reception still write every booking in the paper diary as well as on StayDesk."]].forEach((b, i) => {
  const cw = 3.8, gap = 0.17, x = M + i * (cw + gap), y = 2.1;
  card(s, x, y, cw, 4.3, true, "Step " + b[0]);
  s.addShape(pres.ShapeType.ellipse, { x: x + 0.35, y: y + 0.35, w: 0.8, h: 0.8, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Step number " + b[0] });
  s.addText(b[0], { x: x + 0.35, y: y + 0.35, w: 0.8, h: 0.8, fontSize: 28, bold: true, fontFace: "Arial", color: C.text1, align: "center", valign: "middle", margin: 0, isTextBox: true });
  s.addText(b[1], { x: x + 0.35, y: y + 1.4, w: cw - 0.7, h: 0.5, fontSize: 24, bold: true, fontFace: "Arial", color: C.background1, margin: 0, isTextBox: true });
  s.addText(b[2], { x: x + 0.35, y: y + 2.0, w: cw - 0.7, h: 2.0, fontSize: 18, color: SOFT, margin: 0, valign: "top", isTextBox: true });
});
s.addNotes("Ask what they would have done differently at the launch. Their answers are a starting point for finding the causes.");

s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "The case study" });
head(s, "The figures", "Twelve weeks of StayDesk");
const hdr = (t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.text1 } } });
const rows = [[hdr(""), hdr("Since September"), hdr("Same weeks last year")]].concat([
  ["Double bookings", "41", "3"], ["Average check-in time", "11 minutes", "4 minutes"], ["Online review score (out of 5)", "3.9", "4.6"],
  ["Reception sickness days", "32", "20"], ["Reception staff who left", "2", "0"], ["Bookings made online", "35%", "12%"],
  ["Reception overtime", "£6,500", "£1,200"], ["Refunds and compensation", "£7,400", "£600"]
].map((r, i) => r.map((c, j) => ({ text: c, options: { bold: j === 0, fill: { color: i % 2 ? C.background1 : C.background2 } } }))));
s.addTable(rows, { x: M, y: 2.0, w: 11.9, colW: [5.3, 3.3, 3.3], fontSize: 18, color: C.text1, rowH: 0.48, border: { type: "none" }, margin: [0.06, 0.15, 0.06, 0.15], objectName: "Figures table" });
s.addNotes("Online bookings went up, so not everything about StayDesk is bad. Ask which of these are symptoms and what might be causing them.");

s = pres.addSlide({ masterName: "ACCENT", sectionTitle: "The case study" });
s.addText("YOUR TASK", { placeholder: "eyebrow" });
s.addText([
  { text: "“Easter is twelve weeks away and we are fully booked. I need to decide whether we keep StayDesk and sort it out, replace it, or go back to paper. I have £12,000 to spend. I’d like a report from your team with your recommendation, the management tools you used to reach it, and why it is the best option.”", options: { breakLine: true } },
  { text: " ", options: { fontSize: 14, breakLine: true } },
  { text: "Helen Marsh, owner", options: { fontSize: 20, bold: true, fontFace: "Calibri" } }
], { placeholder: "body" });
s.addNotes("The output is a written report to Helen. It needs a recommendation, the tools used, and the reasons.");

pres.addSection({ title: "Options and tools" });

s = pres.addSlide({ masterName: "DARK", sectionTitle: "Options and tools" });
head(s, "The decision", "The options");
[["Keep and fix it", "Your choice", "Keep StayDesk and choose fixes from the list in your pack, such as training or proper set-up."],
 ["Replace it", "£18,000", "Move to a different system. Set-up and training are included."],
 ["Go back to paper", "£800", "Return to the paper diary and spreadsheet. Online booking would stop."]].forEach((o, i) => {
  const cw = 3.8, gap = 0.17, x = M + i * (cw + gap), y = 2.1;
  card(s, x, y, cw, 3.5, true, o[0]);
  s.addText(o[0], { x: x + 0.35, y: y + 0.35, w: cw - 0.7, h: 0.5, fontSize: 24, bold: true, fontFace: "Arial", color: C.background1, margin: 0, isTextBox: true });
  s.addText(o[1], { x: x + 0.35, y: y + 0.95, w: cw - 0.7, h: 0.7, fontSize: 36, bold: true, fontFace: "Arial", color: C.accent1, margin: 0, isTextBox: true });
  s.addText(o[2], { x: x + 0.35, y: y + 1.8, w: cw - 0.7, h: 1.5, fontSize: 18, color: SOFT, margin: 0, valign: "top", isTextBox: true });
});
s.addShape(pres.ShapeType.roundRect, { x: M, y: 5.95, w: 5.4, h: 0.65, rectRadius: 0.32, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Budget pill" });
s.addText("Budget: £12,000. Time: 12 weeks.", { x: M, y: 5.95, w: 5.4, h: 0.65, fontSize: 20, bold: true, color: C.text1, align: "center", valign: "middle", margin: 0, isTextBox: true });
s.addNotes("Teams can choose one option or a mix. Don't steer them. The £22,000 already spent is on the Costs page of the pack.");

s = pres.addSlide({ masterName: "DARK", sectionTitle: "Options and tools" });
head(s, "Toolbox", "You can use any of these tools");
const tools = {
  T: ["Kotter's 8 steps", "Lewin's 3 stages", "McKinsey 7S"],
  O: ["Gantt chart", "Critical path", "PRINCE2", "Agile or Scrum"],
  S: ["ADKAR", "Nudge theory", "Kübler-Ross curve"],
  D: ["Cost-benefit", "Kaizen", "TQM", "Six Sigma"]
};
["T", "O", "S", "D"].forEach((k, i) => {
  const cw = 2.8, gap = 0.21, x = M + i * (cw + gap), y = 1.95;
  card(s, x, y, cw, 3.65, true, SEATS[k].name + " tools");
  seatShape(s, k, x + 0.3, y + 0.3, 0.42);
  s.addText(SEATS[k].name, { x: x + 0.85, y: y + 0.28, w: cw - 1.0, h: 0.46, fontSize: 16, bold: true, color: C.background1, margin: 0, valign: "middle", isTextBox: true });
  s.addText(tools[k].map((t, j) => ({ text: t, options: { breakLine: j < tools[k].length - 1 } })),
    { x: x + 0.3, y: y + 0.95, w: cw - 0.5, h: 2.5, fontSize: 20, bold: true, color: C.background1, margin: 0, valign: "top", paraSpaceAfter: 10, isTextBox: true });
});
s.addText("ANY ROLE", { x: M, y: 5.95, w: 1.5, h: 0.6, fontSize: 16, bold: true, color: C.accent1, margin: 0, valign: "middle", isTextBox: true });
["SWOT", "PESTLE", "Stakeholder map"].forEach((t, i) => {
  const x = M + 1.6 + i * 2.75;
  s.addShape(pres.ShapeType.roundRect, { x, y: 5.95, w: 2.55, h: 0.6, rectRadius: 0.1, fill: { color: C.text1 }, line: { color: C.accent1, width: 1.5 }, objectName: t });
  s.addText(t, { x, y: 5.95, w: 2.55, h: 0.6, fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0, isTextBox: true });
});
s.addNotes("All the tools from Managing Change. They are grouped by the role that would usually use them, but anyone can use any of them. The rule in the pack: up to five tools, everyone uses at least one, and be ready to explain why you left one out.");

pres.addSection({ title: "How the lesson runs" });

s = pres.addSlide({ masterName: "DARK", sectionTitle: "How the lesson runs" });
head(s, "During the lesson", "Stakeholder cards");
[["1", "Read it out", "The person in the role named on the card reads it to the team."],
 ["2", "Discuss it", "How much power and interest do they have? Does it change your plan?"],
 ["3", "Decide and record it", "The Coordinator decides. Add it to your stakeholder log and map."]].forEach((b, i) => {
  const cw = 3.8, gap = 0.17, x = M + i * (cw + gap), y = 2.1;
  card(s, x, y, cw, 3.2, true, "Card step " + b[0]);
  s.addShape(pres.ShapeType.ellipse, { x: x + 0.35, y: y + 0.35, w: 0.8, h: 0.8, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "Card step number " + b[0] });
  s.addText(b[0], { x: x + 0.35, y: y + 0.35, w: 0.8, h: 0.8, fontSize: 28, bold: true, fontFace: "Arial", color: C.text1, align: "center", valign: "middle", margin: 0, isTextBox: true });
  s.addText(b[1], { x: x + 0.35, y: y + 1.4, w: cw - 0.7, h: 0.5, fontSize: 22, bold: true, fontFace: "Arial", color: C.background1, margin: 0, isTextBox: true });
  s.addText(b[2], { x: x + 0.35, y: y + 1.95, w: cw - 0.7, h: 1.1, fontSize: 18, color: SOFT, margin: 0, valign: "top", isTextBox: true });
});
["Accept", "Adapt", "Reject"].forEach((t, i) => {
  const x = M + i * 2.3;
  s.addShape(pres.ShapeType.roundRect, { x, y: 5.75, w: 2.0, h: 0.7, rectRadius: 0.35, fill: { color: C.accent1 }, line: { type: "none" }, objectName: t + " pill" });
  s.addText(t, { x, y: 5.75, w: 2.0, h: 0.7, fontSize: 22, bold: true, color: C.text1, align: "center", valign: "middle", margin: 0, isTextBox: true });
});
s.addNotes("Two cards per team at a time, three rounds. Some cards are helpful and some contradict each other. Rejecting a card is fine if they can explain why.");

s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "How the lesson runs" });
head(s, "What you hand in", "A report to Helen Marsh");
const rh = (t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.text1 } } });
const rep = [["1. Summary and recommendation", "T"], ["2. What went wrong", "O"], ["3. The plan", "O"], ["4. Staff and guests", "S"], ["5. Costs and measuring success", "D"], ["6. Why this is the best option", null]];
s.addTable([[rh("Section"), rh("Written by")]].concat(rep.map((r, i) => [
  { text: r[0], options: { bold: true, fill: { color: i % 2 ? C.background1 : C.background2 } } },
  { text: r[1] ? SEATS[r[1]].name : "Whole team", options: { fill: { color: i % 2 ? C.background1 : C.background2 } } }
])), { x: M, y: 2.0, w: 9.0, colW: [5.4, 3.6], fontSize: 20, color: C.text1, rowH: 0.55, border: { type: "none" }, margin: [0.06, 0.15, 0.06, 0.15], objectName: "Report sections table" });
rep.forEach((r, i) => { if (r[1]) seatShape(s, r[1], M + 9.25, 2.0 + 0.55 * (i + 1) + 0.12, 0.32); });
s.addText("What to include in each section is on the last page of your pack.", { x: M, y: 6.1, w: 11, h: 0.5, fontSize: 18, italic: true, color: INK_SOFT, margin: 0, isTextBox: true });
s.addNotes("Typed or handwritten. Point out the checklist at the bottom of the Your report page before they start writing.");

s = pres.addSlide({ masterName: "DARK", sectionTitle: "How the lesson runs" });
head(s, "Getting started", "First steps");
["The Coordinator reads the brief to the team.", "Use the figures to agree the three main causes of the problems.", "Choose your tools and fill in Planning sheet 1."].forEach((t, i) => {
  const y = 2.2 + i * 1.25;
  s.addShape(pres.ShapeType.ellipse, { x: M, y, w: 0.8, h: 0.8, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "First step " + (i + 1) });
  s.addText(String(i + 1), { x: M, y, w: 0.8, h: 0.8, fontSize: 28, bold: true, fontFace: "Arial", color: C.text1, align: "center", valign: "middle", margin: 0, isTextBox: true });
  s.addText(t, { x: M + 1.1, y, w: 10.5, h: 0.8, fontSize: 26, color: C.background1, valign: "middle", margin: 0, isTextBox: true });
});
s.addNotes("Hand out the team packs. Give out the first round of cards once every team has written down its three causes.");

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
