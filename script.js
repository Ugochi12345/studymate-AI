const topics = [
  {
    name: "Photosynthesis",
    keys: ["photosynthesis", "chlorophyll", "plants make food"],
    explain: [
      "Photosynthesis is the process green plants use to make food. Chlorophyll in the leaves absorbs sunlight, and the plant uses that energy to turn carbon dioxide and water into glucose and oxygen.",
      "Equation: carbon dioxide + water, in the presence of light and chlorophyll, gives glucose + oxygen."
    ],
    simple: [
      "Plants cook their own food using sunlight. They take in air and water, and they give out the oxygen we breathe."
    ],
    quiz: [
      { q: "Which green pigment absorbs sunlight?", a: "Chlorophyll." },
      { q: "Name the gas plants take in during photosynthesis.", a: "Carbon dioxide." },
      { q: "What gas is released?", a: "Oxygen." }
    ]
  },
  {
    name: "Newton's laws",
    keys: ["newton", "laws of motion", "inertia"],
    explain: [
      "First law: an object stays at rest or keeps moving at constant speed unless a net force acts on it (inertia).",
      "Second law: force equals mass times acceleration (F = ma).",
      "Third law: for every action there is an equal and opposite reaction."
    ],
    simple: [
      "Things keep doing what they are doing until pushed. A bigger push makes a bigger change, and heavier things need more push. When you push something, it pushes back on you equally."
    ],
    quiz: [
      { q: "What is the formula for Newton's second law?", a: "F = ma." },
      { q: "Which law is also called the law of inertia?", a: "The first law." },
      { q: "A rocket pushes gas down and moves up. Which law is this?", a: "The third law." }
    ]
  },
  {
    name: "Pythagoras theorem",
    keys: ["pythagoras", "right angle", "hypotenuse"],
    explain: [
      "In a right-angled triangle, the square of the hypotenuse (the longest side) equals the sum of the squares of the other two sides: a\u00B2 + b\u00B2 = c\u00B2.",
      "Example: sides 3 and 4 give 9 + 16 = 25, so the hypotenuse is 5."
    ],
    simple: [
      "In a triangle with a square corner, square the two short sides, add them, and you get the square of the long side."
    ],
    quiz: [
      { q: "Which side is the hypotenuse?", a: "The longest side, opposite the right angle." },
      { q: "Sides are 6 and 8. What is the hypotenuse?", a: "10, because 36 + 64 = 100." }
    ]
  },
  {
    name: "Water cycle",
    keys: ["water cycle", "evaporation", "condensation"],
    explain: [
      "The water cycle moves water around the Earth. Heat from the sun causes evaporation from oceans and rivers. The vapour rises and cools, forming clouds by condensation. Water then falls as rain or snow (precipitation) and flows back to rivers and seas (collection)."
    ],
    simple: [
      "Sun heats water, it rises as vapour, makes clouds, falls as rain, and flows back to the sea. Then it starts again."
    ],
    quiz: [
      { q: "What is it called when water vapour cools into clouds?", a: "Condensation." },
      { q: "Which process turns liquid water into vapour?", a: "Evaporation." }
    ]
  },
  {
    name: "Cell",
    keys: ["cell", "nucleus", "mitochondria"],
    explain: [
      "The cell is the basic unit of life. The nucleus controls the cell's activities, the cytoplasm holds the parts, the cell membrane controls what goes in and out, and the mitochondria release energy. Plant cells also have a cell wall and chloroplasts."
    ],
    simple: [
      "A cell is a tiny building block of every living thing. The nucleus is the boss, and the mitochondria are the power stations."
    ],
    quiz: [
      { q: "Which part controls the cell's activities?", a: "The nucleus." },
      { q: "Which part releases energy?", a: "The mitochondria." },
      { q: "Name one part found only in plant cells.", a: "The cell wall or chloroplasts." }
    ]
  }
];

const input = document.getElementById("question");
const askBtn = document.getElementById("askBtn");
const response = document.getElementById("response");
const chips = document.getElementById("chips");
const modeButtons = document.querySelectorAll(".mode");
let mode = "explain";

function findTopic(text) {
  const t = text.toLowerCase();
  return topics.find(function (topic) {
    return topic.keys.some(function (k) { return t.includes(k); });
  });
}

function addParagraph(text) {
  const p = document.createElement("p");
  p.textContent = text;
  response.appendChild(p);
}

function showTopic(topic) {
  response.innerHTML = "";
  const h = document.createElement("h4");
  h.textContent = topic.name;
  response.appendChild(h);

  if (mode === "quiz") {
    topic.quiz.forEach(function (item, i) {
      const box = document.createElement("div");
      box.className = "qa";
      const q = document.createElement("p");
      q.textContent = (i + 1) + ". " + item.q;
      const btn = document.createElement("button");
      btn.className = "show";
      btn.textContent = "Show answer";
      const ans = document.createElement("p");
      ans.className = "answer";
      ans.textContent = item.a;
      ans.hidden = true;
      btn.addEventListener("click", function () {
        ans.hidden = !ans.hidden;
        btn.textContent = ans.hidden ? "Show answer" : "Hide answer";
      });
      box.append(q, btn, ans);
      response.appendChild(box);
    });
  } else {
    topic[mode].forEach(addParagraph);
  }
}

function showNotFound() {
  response.innerHTML = "";
  addParagraph("I don't have that topic in this demo yet. Try one of: " +
    topics.map(function (t) { return t.name; }).join(", ") + ".");
}

function ask() {
  const text = input.value.trim();
  if (!text) {
    response.innerHTML = "";
    addParagraph("Type a topic first, for example photosynthesis.");
    input.focus();
    return;
  }
  response.innerHTML = "";
  addParagraph("Thinking...");
  setTimeout(function () {
    const topic = findTopic(text);
    if (topic) { showTopic(topic); } else { showNotFound(); }
  }, 500);
}

modeButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    mode = btn.dataset.mode;
    modeButtons.forEach(function (b) { b.classList.toggle("active", b === btn); });
    if (input.value.trim()) { ask(); }
  });
});

topics.forEach(function (topic) {
  const chip = document.createElement("button");
  chip.className = "chip";
  chip.textContent = topic.name;
  chip.addEventListener("click", function () {
    input.value = topic.name;
    ask();
  });
  chips.appendChild(chip);
});

askBtn.addEventListener("click", ask);
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") { ask(); }
});

document.getElementById("startBtn").addEventListener("click", function () {
  document.getElementById("assistant").scrollIntoView({ behavior: "smooth" });
  input.focus({ preventScroll: true });
});
