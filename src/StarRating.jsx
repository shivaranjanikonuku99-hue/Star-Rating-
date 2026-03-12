import { useState } from "react";
import "./App.css";
import { FaStar } from "react-icons/fa"; //npm i react-icons

function StarRating({ totalStars = 5 }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  function handleClick(currentIndex) {
    setRating(currentIndex);
  }

  function handleMouseMove(currentIndex) {
    setHover(currentIndex);
  }

  function handleMouseLeave() {
    setHover(rating);
  }

  return (
    <div>
      {[...Array(totalStars)].map((_, index) => {
        const startValue = index + 1;

        return (
          <span
            key={index}
            className={startValue <= (hover || rating) ? "active" : "inactive"}
            onClick={() => {
              handleClick(startValue);
            }}
            onMouseLeave={handleMouseLeave}
            onMouseMove={() => {
              handleMouseMove(startValue);
            }}
          >
            <FaStar size={40} />
          </span>
        );
      })}
      <h2>Rating: {rating}</h2>
      <h2>Hover: {hover}</h2>
    </div>
  );
}

export default StarRating;
