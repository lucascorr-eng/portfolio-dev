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
  const returnMotion = useRef(null);
  const stopTimer = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(stopTimer.current);
      returnMotion.current?.cancel();
      animation.current?.cancel();
    };
  }, []);

  function startShake(event) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    clearTimeout(stopTimer.current);
    if (animation.current) return;

    const element = button.current;
    const currentPose = getComputedStyle(element).transform;
    returnMotion.current?.cancel();
    animation.current = element.animate(keyframes, {
      duration,
      iterations: Infinity,
    });
    // Blend any unfinished return into the new cycle instead of snapping to zero.
    if (currentPose !== "none") {
      returnMotion.current = element.animate(
        [{ transform: currentPose }, { transform: restTransform }],
        { duration: 100, easing: "ease-out", composite: "add" },
      );
    }
  }

  function stopShake() {
    const shake = animation.current;
    if (!shake) return;

    clearTimeout(stopTimer.current);
    stopTimer.current = setTimeout(() => {
      const element = button.current;
      const currentPose = getComputedStyle(element).transform;
      returnMotion.current?.cancel();
      shake.cancel();
      animation.current = null;
      returnMotion.current = element.animate(
        [{ transform: currentPose }, { transform: restTransform }],
        { duration: 250, easing: "ease-out" },
      );
    }, 150);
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
