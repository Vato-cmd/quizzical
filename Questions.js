import React from "react";

export default function Questions(props) {
  return (
    <div className="question-container">
      <h4 dangerouslySetInnerHTML={{ __html: props.question }}></h4>
      <div className="answers-grid">
        {props.answers.map((answer, i) => {
          const isSelected = props.selectedAnswer === answer;
          const isCorrect = props.correctAnswer === answer;
          let className = "answer-label";

          if (props.showResult) {
            if (isCorrect) className += " correct";
            else if (isSelected && !isCorrect) className += " incorrect";
            else className += " gray";
          } else if (isSelected) {
            className += " selected";
          }

          return (
            <label
              key={i}
              className={className}
              dangerouslySetInnerHTML={{ __html: answer }}
            >
              <input
                type="radio"
                name={props.index}
                value={answer}
                checked={isSelected}
                onChange={(e) =>
                  props.handleChange(e, props.correctAnswer, props.index)
                }
              />
            </label>
          );
        })}
      </div>
      <hr />
    </div>
  );
}
