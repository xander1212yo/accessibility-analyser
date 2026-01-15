import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function ScoreBar({ score }) {
  const color = score >= 80 ? "#16a34a" : score >= 50 ? "#facc15" : "#dc2626";

  return (
    <div className="w-40 mx-auto my-4">
      <CircularProgressbar
        value={score}
        text={`${score}%`}
        styles={buildStyles({
          pathColor: color,
          textColor: color,
        })}
      />
      <p className="text-center mt-2 font-medium">Usability Score</p>
    </div>
  );
}
