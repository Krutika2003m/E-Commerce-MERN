import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

function Rating({ value = 0, count = 0, size = 14 }) {
  return (
    <div className="d-flex align-items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        if (value >= star) return <FaStar key={star} color="#ffb703" size={size} />;
        if (value >= star - 0.5)
          return <FaStarHalfAlt key={star} color="#ffb703" size={size} />;
        return <FaRegStar key={star} color="#ffb703" size={size} />;
      })}
      {count !== undefined && (
        <span className="text-muted small ms-1">({count})</span>
      )}
    </div>
  );
}

export default Rating;
