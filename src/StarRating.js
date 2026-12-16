import { useState } from "react";
import PropTypes from "prop-types";

const containerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "25px",
};

const starsStyle = {
  display: "flex",
  alignItems: "center",
  gap: "5px",
};

StarRating.propTypes = {
  maxRating: PropTypes.number,
  color: PropTypes.string,
  size: PropTypes.number,
  className: PropTypes.string,
  messages: PropTypes.array,
  defaultRating: PropTypes.number,
  onSetMovieRating: PropTypes.func,
};

export default function StarRating({
  maxRating = 5,
  color = "#fcc419",
  size = 50,
  className = "",
  messages = [],
  defaultRating = 0,
  onSetMovieRating = () => {},
}) {
  const [rating, setRating] = useState(defaultRating);
  const [tempRating, setTempRating] = useState(0);
  const textStyle = {
    margin: 0,
    lineHeight: 1,
    fontSize: `${size / 1.5}px`,
    color,
  };

  const starStyle = {
    width: size,
    height: size,
    display: "block",
    cursor: "pointer",
  };

  function handleRating(i) {
    setRating(i + 1);
    onSetMovieRating(i + 1);
  }

  function handleMouseIn(i) {
    setTempRating(i + 1);
  }

  function handleMouseOut() {
    setTempRating(0);
  }
  return (
    <div style={containerStyle} className={className}>
      <div style={starsStyle}>
        {Array.from({ length: maxRating }, (_, i) => (
          <span
            style={starStyle}
            onClick={() => handleRating(i)}
            key={i}
            onMouseEnter={() => handleMouseIn(i)}
            onMouseLeave={() => handleMouseOut()}
          >
            <Star
              fill={tempRating ? tempRating >= i + 1 : rating >= i + 1}
              color={color}
            />
          </span>
        ))}
      </div>
      <p style={textStyle}>
        {messages.length === maxRating
          ? messages[tempRating ? tempRating - 1 : rating - 1]
          : tempRating || rating || ""}
      </p>
    </div>
  );
}

function Star({ fill, color }) {
  return fill ? (
    <svg
      viewBox="0 0 576 512"
      width="100%"
      height="100%"
      fill={color}
      stroke={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path>
    </svg>
  ) : (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.5 12.0405L3.17354 14.3151L4 9.4973L0.5 6.08562L5.33677 5.38324L7.5 1L9.66323 5.38324L14.5 6.08562L11 9.4973L11.8265 14.3151L7.5 12.0405Z"
        stroke={color}
      />
    </svg>
  );
}
