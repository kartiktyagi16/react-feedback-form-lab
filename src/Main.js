import React, { useState } from "react";

function Main() {
  const [feedback, setFeedback] = useState({
    name: "",
    rating: "",
    comments: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFeedback({
      ...feedback,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div>
      <h2>Feedback Form</h2>

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        onChange={handleChange}
      />

      <select name="rating" onChange={handleChange}>
        <option value="">Select Rating</option>
        <option value="Excellent">Excellent</option>
        <option value="Good">Good</option>
        <option value="Average">Average</option>
      </select>

      <textarea
        name="comments"
        placeholder="Enter Comments"
        onChange={handleChange}
      ></textarea>

      <button onClick={handleSubmit}>Submit</button>

      {submitted && (
        <div className="feedback">
          <h3>Your Feedback:</h3>
          <p>Name: {feedback.name}</p>
          <p>Rating: {feedback.rating}</p>
          <p>Comments: {feedback.comments}</p>
        </div>
      )}
    </div>
  );
}

export default Main;