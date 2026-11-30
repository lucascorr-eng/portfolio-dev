import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const duration = 600;
const restTransform = "translateX(0) rotateY(0)";
const keyframes = [
  { offset: 0, transform: restTransform, easing: "ease-out" },
  { offset: 0.17, transform: "translateX(-5.4px) rotateY(-9deg)", easing: "ease-in-out" },
  { offset: 0.4, transform: "translateX(4.2px) rotateY(7deg)", easing: "ease-in-out" },
  { offset: 0.63, transform: "translateX(-3px) rotateY(-5deg)", easing: "ease-in-out" },
  { offset: 0.85, transform: "translateX(1.8px) rotateY(3deg)", easing: "ease-in" },
  { offset: 1, transform: restTransform },
];

function HeadShakeLink({ as = Link, buttonClassName, children, ...props }) {
  const LinkComponent = as;
  const button = useRef(null);
  const animation = useRef(null);
  const stopFrame = useRef(null);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(stopFrame.current);
      animation.current?.cancel();
    };
  }, []);

  function startShake(event) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    cancelAnimationFrame(stopFrame.current);
    if (animation.current) {
      animation.current.play();
      return;
    }

    animation.current = button.current.animate(keyframes, {
      duration,
      iterations: Infinity,
    });
  }

  function stopShake() {
    const shake = animation.current;
    if (!shake) return;

    cancelAnimationFrame(stopFrame.current);
    const releaseTime = performance.now() + 150;

    function settle(now) {
      if (now < releaseTime) {
        stopFrame.current = requestAnimationFrame(settle);
        return;
      }

      const startTime = shake.currentTime ?? 0;
      const phase = startTime % duration;
      const remaining = duration - phase;

      shake.pause();
      // Ease the current cycle to its natural resting pose without restarting it.
      function slowDown(frameTime) {
        const progress = Math.min((frameTime - now) / (remaining * 2), 1);
        const eased = 1 - (1 - progress) ** 2;
        shake.currentTime = startTime + remaining * eased;

        if (progress < 1) {
          stopFrame.current = requestAnimationFrame(slowDown);
        } else {
          shake.cancel();
          animation.current = null;
        }
      }

      stopFrame.current = requestAnimationFrame(slowDown);
    }

    stopFrame.current = requestAnimationFrame(settle);
  }

  return (
    <LinkComponent {...props} onPointerEnter={startShake} onPointerLeave={stopShake}>
      <span ref={button} className={`pointer-events-none ${buttonClassName}`}>
        {children}
      </span>
    </LinkComponent>
  );
}

export default HeadShakeLink;
