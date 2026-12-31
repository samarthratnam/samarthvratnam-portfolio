import { useEffect, useId, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUp02Icon } from "@hugeicons/core-free-icons";
import "./SlingButton.css";

const GAP = 4;
const SLOP = { fine: 4, coarse: 8 };
const FINGER_MAX = 3000;
const HAND_MAX = 6000;
const CANCEL = 0.5;
const POWER_CAP = 1.5;
const DOT_MS = 300;
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const rubberband = (offset, dimension, constant = 0.55) =>
  (offset * dimension * constant) / (dimension + constant * Math.abs(offset));

export default function SlingButton({
  children,
  onSend,
  padColor = "#f5f5f5",
  iconColor = "#18181b",
  accentColor = "#f5f5f5",
  wellColor = "#27272a",
  bandColor = "#52525b",
  size = 56,
  strokeWidth = 3,
  armAt = 48,
  maxPull = 160,
  launchSpeed = 2600,
  recoil = 0.2,
  flight = 120,
  particles = 14,
  spread = 60,
  axis = "any",
  tapSends = true,
  disabled = false,
  ariaLabel = "Send email",
  className = "",
}) {
  const reduce = useReducedMotion();
  const radius = maxPull;
  const armDistance = Math.min(armAt, 0.8 * radius);
  const wellRadius = size / 2 + GAP + strokeWidth;
  const padRadius = size / 2 - strokeWidth / 2;
  const height = wellRadius + strokeWidth + 2;
  const dotSize = Math.max(6, Math.round(size / 7));
  const dotCount = Math.max(0, Math.round(particles));
  const [held, setHeld] = useState(false);
  const [armed, setArmed] = useState(false);
  const [sent, setSent] = useState(false);
  const rootRef = useRef(null);
  const padRef = useRef(null);
  const fxRef = useRef(null);
  const bandRef = useRef(null);
  const hotRef = useRef(null);
  const arcRef = useRef(null);
  const dotRefs = useRef([]);
  const power = useRef(0);
  const iconRef = useRef(null);
  const grip = useRef(null);
  const direction = useRef({ x: 0, y: -1 });
  const animX = useRef(null);
  const animY = useRef(null);
  const armedRef = useRef(false);
  const dotPending = useRef(false);
  const dotTimer = useRef(undefined);
  const paintQueued = useRef(false);
  const guideRef = useRef(null);
  const hintId = useId();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const padTransform = useMotionTemplate`translate(${x}px, ${y}px)`;

  const relaxIcon = () => {
    if (!iconRef.current) return;
    iconRef.current.style.transition = reduce
      ? "none"
      : "transform 360ms cubic-bezier(0.23, 1, 0.32, 1)";
    iconRef.current.style.transform = "rotate(0deg)";
  };

  const launchDots = () => {
    dotPending.current = false;
    clearTimeout(dotTimer.current);
    const { x: ux, y: uy } = direction.current;
    relaxIcon();
    const baseAngle = Math.atan2(-uy, -ux);
    const cone = (spread * Math.PI) / 180;
    const push = 0.85 + 0.35 * power.current;

    dotRefs.current.forEach((dot, index) => {
      if (!dot) return;
      const lead = index === 0;
      const angle = baseAngle + (lead ? 0 : (Math.random() + Math.random() - 1) * (cone / 2));
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const reach = (lead ? flight : flight * (0.3 + Math.random())) * push;
      const drift = lead ? 0 : (Math.random() - 0.5) * flight * 0.4;
      const scale = lead ? 1 : 0.3 + Math.random() * 0.6;
      const shrink = lead ? 0.6 : scale * (0.2 + Math.random() * 0.4);
      const duration = lead ? DOT_MS : DOT_MS * (0.7 + Math.random());
      const delay = lead ? 0 : Math.random() * 70;
      const distance = wellRadius + reach;

      dot.animate(
        [
          { transform: `translate(${cos * wellRadius}px, ${sin * wellRadius}px) scale(${scale})` },
          {
            transform: `translate(${cos * distance - sin * drift}px, ${sin * distance + cos * drift}px) scale(${shrink})`,
          },
        ],
        { duration, delay, easing: EASE_OUT, fill: "none" },
      );
      dot.animate(
        [
          { opacity: 1, offset: 0 },
          { opacity: 1, offset: 0.55 },
          { opacity: 0, offset: 1 },
        ],
        { duration, delay, easing: "linear", fill: "none" },
      );
    });
  };

  const aimIcon = (ux, uy, distance) => {
    if (!iconRef.current) return;
    const angle = (Math.atan2(-uy, -ux) * 180) / Math.PI + 90;
    iconRef.current.style.transition = "none";
    iconRef.current.style.transform = `rotate(${angle * clamp(distance / 12, 0, 1)}deg)`;
  };

  const paint = () => {
    paintQueued.current = false;
    const band = bandRef.current;
    const hot = hotRef.current;
    const arc = arcRef.current;
    const fx = fxRef.current;
    if (!band || !hot || !arc || !fx) return;

    const offsetX = x.get();
    const offsetY = y.get();
    const { x: ux, y: uy } = direction.current;
    const projection = offsetX * ux + offsetY * uy;
    const progress = clamp(projection / armDistance, 0, 1);
    const distance = Math.hypot(offsetX, offsetY);
    let path = "";

    if (distance > 0.5) {
      const angle = Math.atan2(offsetY, offsetX);
      const tangent = Math.acos(clamp((wellRadius - padRadius) / distance, -1, 1));
      path = [angle + tangent, angle - tangent]
        .map((point) => {
          const cos = Math.cos(point);
          const sin = Math.sin(point);
          return `M${(wellRadius * cos).toFixed(2)},${(wellRadius * sin).toFixed(2)}L${(offsetX + padRadius * cos).toFixed(2)},${(offsetY + padRadius * sin).toFixed(2)}`;
        })
        .join("");
    }

    band.setAttribute("d", path);
    hot.setAttribute("d", path);
    hot.style.opacity = String(progress);
    fx.style.opacity = String(clamp(projection / 6, 0, 1));
    arc.setAttribute("stroke-dasharray", `${progress} ${1 - progress}`);
    arc.setAttribute("stroke-dashoffset", String(progress / 2));
    arc.style.opacity = progress > 0.01 ? "1" : "0";
    if (guideRef.current) {
      guideRef.current.style.opacity = grip.current && !reduce ? String(progress) : "0";
      guideRef.current.setAttribute(
        "transform",
        `rotate(${(Math.atan2(-uy, -ux) * 180) / Math.PI}) translate(${wellRadius + 9}) scale(${0.65 + progress * 0.35})`,
      );
    }
    if (grip.current) aimIcon(ux, uy, distance);
    arc.setAttribute("transform", `rotate(${(Math.atan2(-uy, -ux) * 180) / Math.PI})`);
    if (dotPending.current && projection <= size / 4) launchDots();
  };

  const schedulePaint = () => {
    if (paintQueued.current) return;
    paintQueued.current = true;
    requestAnimationFrame(paint);
  };

  useMotionValueEvent(x, "change", schedulePaint);
  useMotionValueEvent(y, "change", schedulePaint);

  useEffect(() => {
    animX.current?.stop();
    animY.current?.stop();
    x.jump(0);
    y.jump(0);
    paint();
    // Motion values are intentionally read/written imperatively here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, strokeWidth, armAt, maxPull, axis]);

  const settle = (velocity) => {
    if (reduce) {
      x.jump(0);
      y.jump(0);
      return;
    }
    animX.current = animate(x, 0, {
      type: "spring",
      duration: 0.4,
      bounce: recoil,
      velocity: velocity.x,
    });
    animY.current = animate(y, 0, {
      type: "spring",
      duration: 0.4,
      bounce: recoil,
      velocity: velocity.y,
    });
  };

  const onPointerDown = (event) => {
    if (disabled || grip.current || event.button !== 0) return;
    const element = rootRef.current;
    if (!element) return;
    if (dotPending.current) launchDots();
    const rect = element.getBoundingClientRect();
    const scale = rect.width / (element.offsetWidth || rect.width) || 1;
    animX.current?.stop();
    animY.current?.stop();
    const currentX = x.get();
    const currentY = y.get();
    const distance = Math.hypot(currentX, currentY);
    const clampedDistance = Math.min(distance, 0.95 * radius);
    const rawDistance = distance > 0.5 ? (radius * clampedDistance) / (radius - clampedDistance) : 0;

    grip.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      scale,
      moved: false,
      history: [],
      rawOrigin:
        distance > 0.5
          ? { x: (rawDistance * currentX) / distance, y: (rawDistance * currentY) / distance }
          : { x: 0, y: 0 },
      slop: event.pointerType === "touch" ? SLOP.coarse : SLOP.fine,
    };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {}
    setHeld(true);
  };

  const onPointerMove = (event) => {
    const currentGrip = grip.current;
    if (!currentGrip || currentGrip.id !== event.pointerId) return;
    const dx = (event.clientX - currentGrip.startX) / currentGrip.scale;
    const dy = (event.clientY - currentGrip.startY) / currentGrip.scale;
    let rawX = currentGrip.rawOrigin.x + dx;
    let rawY = currentGrip.rawOrigin.y + dy;
    if (axis === "horizontal") rawY = rubberband(rawY, size / 4);
    else if (axis === "vertical") rawX = rubberband(rawX, size / 4);
    if (!currentGrip.moved && Math.hypot(dx, dy) > currentGrip.slop) currentGrip.moved = true;

    const rawDistance = Math.hypot(rawX, rawY);
    if (rawDistance < 0.01) {
      x.set(0);
      y.set(0);
      currentGrip.history = [];
      armedRef.current = false;
      setArmed(false);
      return;
    }

    const distance = (radius * rawDistance) / (radius + rawDistance);
    const ux = rawX / rawDistance;
    const uy = rawY / rawDistance;
    direction.current = { x: ux, y: uy };
    x.set(distance * ux);
    y.set(distance * uy);

    const now = performance.now();
    currentGrip.history.push({ x: distance * ux, y: distance * uy, time: now });
    while (
      currentGrip.history.length > 4 ||
      now - currentGrip.history[0].time > 80
    ) {
      currentGrip.history.shift();
    }
    const isArmed = distance >= armDistance;
    if (isArmed !== armedRef.current) {
      armedRef.current = isArmed;
      setArmed(isArmed);
    }
  };

  const flash = () => {
    clearTimeout(dotTimer.current);
    setSent(true);
    dotTimer.current = setTimeout(() => setSent(false), 200);
  };

  const tap = () => {
    direction.current = { x: 0, y: 1 };
    power.current = 0;
    if (reduce) flash();
    else launchDots();
    onSend?.();
  };

  const release = (pointerId, cancelled) => {
    const currentGrip = grip.current;
    if (!currentGrip || currentGrip.id !== pointerId) return;
    grip.current = null;
    if (guideRef.current) guideRef.current.style.opacity = "0";
    try {
      padRef.current?.releasePointerCapture(pointerId);
    } catch {}

    const distance = Math.hypot(x.get(), y.get());
    const strength = distance / armDistance;
    const { x: ux, y: uy } = direction.current;
    let vx = 0;
    let vy = 0;
    if (!cancelled && currentGrip.history.length > 1) {
      const first = currentGrip.history[0];
      const last = currentGrip.history[currentGrip.history.length - 1];
      const elapsed = last.time - first.time;
      if (elapsed > 0 && performance.now() - last.time < 50) {
        vx = ((last.x - first.x) / elapsed) * 1000;
        vy = ((last.y - first.y) / elapsed) * 1000;
      }
    }
    const fingerSpeed = Math.hypot(vx, vy);
    if (fingerSpeed > FINGER_MAX) {
      vx *= FINGER_MAX / fingerSpeed;
      vy *= FINGER_MAX / fingerSpeed;
    }

    if (!currentGrip.moved) {
      relaxIcon();
      x.jump(0);
      y.jump(0);
      if (tapSends && !cancelled && !disabled) tap();
    } else {
      const shouldSend = armedRef.current && !cancelled && !disabled;
      const launch = shouldSend
        ? launchSpeed * Math.min(strength, POWER_CAP)
        : CANCEL * launchSpeed * Math.min(strength, 1);
      let velocityX = vx - ux * launch;
      let velocityY = vy - uy * launch;
      const velocity = Math.hypot(velocityX, velocityY);
      if (velocity > HAND_MAX) {
        velocityX *= HAND_MAX / velocity;
        velocityY *= HAND_MAX / velocity;
      }
      if (!shouldSend || reduce) relaxIcon();
      if (shouldSend) {
        onSend?.();
        if (reduce) {
          flash();
        } else {
          power.current = clamp((Math.min(strength, POWER_CAP) - 1) / (POWER_CAP - 1), 0, 1);
          dotPending.current = true;
          dotTimer.current = setTimeout(launchDots, 150);
        }
      }
      settle({ x: velocityX, y: velocityY });
    }

    armedRef.current = false;
    setHeld(false);
    setArmed(false);
  };

  useEffect(
    () => () => {
      animX.current?.stop();
      animY.current?.stop();
      clearTimeout(dotTimer.current);
    },
    [],
  );

  return (
    <span
      ref={rootRef}
      className={`sling-button${className ? ` ${className}` : ""}`}
      data-armed={armed ? "" : undefined}
      data-sent={sent ? "" : undefined}
      style={{
        "--sl-size": `${size}px`,
        "--sl-svg": `${2 * height}px`,
        "--sl-pad": padColor,
        "--sl-icon": iconColor,
        "--sl-accent": accentColor,
        "--sl-well": wellColor,
        "--sl-band": bandColor,
        "--sl-stroke": `${strokeWidth}px`,
        "--sl-dot": `${dotSize}px`,
      }}
    >
      <svg
        className="sling-button__fx"
        viewBox={`${-height} ${-height} ${2 * height} ${2 * height}`}
        aria-hidden="true"
      >
        <g ref={guideRef} fill="var(--sl-accent)" style={{ opacity: 0 }}>
          {[1, 0.72, 0.46, 0.24].map((alpha, index) => (
            <circle
              key={index}
              cx={index * size * 0.18}
              r={Math.max(1.3, size * 0.035)}
              opacity={alpha}
            />
          ))}
        </g>
        <g ref={fxRef} className="sling-button__tension" style={{ opacity: 0 }}>
          <path ref={bandRef} className="sling-button__band" />
          <path ref={hotRef} className="sling-button__band sling-button__band--hot" />
        </g>
        <circle className="sling-button__well" r={wellRadius} />
        <circle
          ref={arcRef}
          className="sling-button__arc"
          r={wellRadius}
          pathLength="1"
          strokeDasharray="0 1"
          style={{ opacity: 0 }}
        />
      </svg>
      {Array.from({ length: dotCount }, (_, index) => (
        <span
          key={index}
          ref={(element) => {
            dotRefs.current[index] = element;
          }}
          className="sling-button__dot"
          aria-hidden="true"
        />
      ))}
      <motion.span className="sling-button__move" style={{ transform: padTransform }}>
        <button
          ref={padRef}
          type="button"
          className="sling-button__pad"
          aria-label={ariaLabel}
          aria-describedby={hintId}
          aria-disabled={disabled || undefined}
          data-held={held ? "" : undefined}
          data-armed={armed ? "" : undefined}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => release(event.pointerId, false)}
          onPointerCancel={(event) => release(event.pointerId, true)}
          onLostPointerCapture={(event) => release(event.pointerId, true)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && grip.current) release(grip.current.id, true);
          }}
          onClick={(event) => {
            if (event.detail === 0 && !disabled && !grip.current) tap();
          }}
        >
          <span className="sling-button__face">
            <span ref={iconRef} className="sling-button__icon">
              {children ?? (
                <HugeiconsIcon
                  icon={ArrowUp02Icon}
                  size={Math.round(size * 0.4)}
                  strokeWidth={2.2}
                />
              )}
            </span>
          </span>
        </button>
      </motion.span>
      <span id={hintId} className="sling-button__sr">
        Press Enter to send, or drag away and release.
      </span>
    </span>
  );
}
