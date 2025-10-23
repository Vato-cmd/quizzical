import React from "react";
import Questions from "./Questions";

export default function App() {
  const [questions, setQuestions] = React.useState([]);
  const [showQuiz, setShowQuiz] = React.useState(false);
  const [correct, setCorrect] = React.useState(0);
  const [showResult, setShowResult] = React.useState(false);
  const [difficulty, setDifficulty] = React.useState("easy");
  const [playAgain, setPlayAgain] = React.useState(false);

  const [formData, setFormData] = React.useState({
    0: "",
    1: "",
    2: "",
    3: "",
    4: "",
  });

  function handleStart() {
    setShowQuiz(true);
  }

  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  React.useEffect(() => {
    if (showQuiz) {
      fetch(`https://opentdb.com/api.php?amount=5&difficulty=${difficulty}`)
        .then((res) => res.json())
        .then((data) => {
          const shuffled = data.results.map((q) => {
            const allAnswers = shuffle([
              q.correct_answer,
              ...q.incorrect_answers,
            ]);
            return { ...q, allAnswers };
          });
          setQuestions(shuffled);
          setShowResult(false);
          setCorrect(0);
          setFormData({ 0: "", 1: "", 2: "", 3: "", 4: "" });
        })
        .catch((err) => console.error("Error fetching questions:", err));
    }
  }, [playAgain, difficulty, showQuiz]);

  function handleChange(event, correctAnswer, index) {
    const { value } = event.target;
    setFormData((prev) => ({ ...prev, [index]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!showResult) {
      let count = 0;
      questions.forEach((q, index) => {
        if (formData[index] === q.correct_answer) count++;
      });
      setCorrect(count);
      setShowResult(true);
    } else {
      // reset for new game
      setPlayAgain((prev) => !prev);
    }
  }

  const questionElements = questions.map((q, index) => (
    <Questions
      key={index}
      index={index}
      question={q.question}
      answers={q.allAnswers}
      correctAnswer={q.correct_answer}
      selectedAnswer={formData[index]}
      handleChange={handleChange}
      showResult={showResult}
    />
  ));

  return (
    <div className="quizzical-container">
      <img src="./images/blob5.png" alt="decor-top" />
      {!showQuiz && (
        <div className="quizzical">
          <h1>Quizzical</h1>
          <p>Test your knowledge across various topics!</p>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <button onClick={handleStart}>Start quiz</button>
        </div>
      )}
      {showQuiz && (
        <form onSubmit={handleSubmit}>
          {questionElements}
          {showResult && (
            <p className="result-text">Correct answers: {correct}/5</p>
          )}
          <button className="check-button">
            {showResult ? "Play again" : "Check answers"}
          </button>
        </form>
      )}
      <img
        className="blob_blue"
        src="./images/blobBlue.png"
        alt="decor-bottom"
      />
    </div>
  );
}
