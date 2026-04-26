const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// GitHub repository: https://github.com/YOUR-USERNAME/YOUR-REPOSITORY

const words = [
  {
    word: "abundant",
    definition: "existing in large quantities"
  },
  {
    word: "benevolent",
    definition: "kind and generous"},
  {
    word: "cautious",
    definition: "careful to avoid danger or mistakes"
  }
];
app.get("/", (req, res) => {
  res.render("quiz", {
    word: words[0],
    index: 0,
    result: null,
    correctDefinition: null,
    correctCount: 0,
    totalAsked: 0,
    finished: false});
});

app.post("/answer", (req, res) => {
  const index = Number(req.body.index);
  let correctCount = Number(req.body.correctCount);
  let totalAsked = Number(req.body.totalAsked);

  const userAnswer = req.body.answer.trim().toLowerCase();
  const correctAnswer = words[index].definition.toLowerCase();

  totalAsked++;
  const isCorrect = userAnswer === correctAnswer;
  if (isCorrect) {
    correctCount++;
  }
  const nextIndex = index + 1;
  const finished = nextIndex >= words.length;
  res.render("quiz", {
    word: finished ? null : words[nextIndex],
    index: nextIndex,
    result: isCorrect ? "Correct!" : "Incorrect!",
    correctDefinition: isCorrect ? null : words[index].definition,
    correctCount,
    totalAsked,
    finished
  });
});
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});