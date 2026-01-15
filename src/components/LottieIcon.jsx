import Lottie from "lottie-react";

export default function LottieIcon({ animation, size = 120 }) {
  return (
    <div style={{ width: size, height: size }}>
      <Lottie animationData={animation} loop autoplay />
    </div>
  );
}
