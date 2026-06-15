import React, { useRef, useState } from "react";

const componentThemeClassName =
  "[--ic-background:#ffffff] [--ic-foreground:#111111]";

const FILL_DURATION = 500;
const FILL_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

function getCoverDiameter(width, height, x, y) {
  return Math.ceil(
    2 *
      Math.max(
        Math.hypot(x, y),
        Math.hypot(width - x, y),
        Math.hypot(x, height - y),
        Math.hypot(width - x, height - y)
      )
  );
}

function assignRef(ref, value) {
  if (typeof ref === "function") {
    ref(value);
    return;
  }
  if (ref) {
    ref.current = value;
  }
}

const RippleButton = React.forwardRef(function RippleButton(
  {
    children,
    className = "",
    disabled = false,
    loading = false,
    type = "button",
    onClick,
    ...props
  },
  ref
) {
  const buttonRef = useRef(null);
  const isDisabled = Boolean(disabled || loading);

  const [hovered, setHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [coverSize, setCoverSize] = useState(0);

  const showFill = !isDisabled && (hovered || isPressed);

  const updateOrigin = (x, y) => {
    const node = buttonRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    setOrigin({ x, y });
    setCoverSize(getCoverDiameter(rect.width, rect.height, x, y));
  };

  const updateOriginFromPointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    updateOrigin(event.clientX - rect.left, event.clientY - rect.top);
  };

  const setMergedRef = (node) => {
    buttonRef.current = node;
    assignRef(ref, node);
  };

  return (
    <button
      {...props}
      ref={setMergedRef}
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={[
        componentThemeClassName,
        "relative inline-flex h-12 px-8 rounded-xl overflow-hidden",
        "items-center justify-center cursor-pointer select-none",
        "border border-white/20 bg-white/10 backdrop-blur",
        "font-bold text-[20px] tracking-[-0.02em]",

        // TEXT COLOR TRANSITION
        "transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        showFill ? "text-black" : "text-white",

        "disabled:opacity-50 disabled:pointer-events-none",
        className,
      ].join(" ")}
      onPointerDown={(e) => {
        if (isDisabled) return;
        updateOriginFromPointer(e);
        setIsPressed(true);
        setHovered(true);
      }}
      onPointerEnter={(e) => {
        if (isDisabled) return;
        updateOriginFromPointer(e);
        setHovered(true);
      }}
      onPointerLeave={() => {
        setHovered(false);
        setIsPressed(false);
      }}
      onPointerUp={() => {
        setIsPressed(false);
      }}
    >
      {/* Ripple Fill */}
      <span
        className="pointer-events-none absolute rounded-full bg-white"
        style={{
          width: coverSize,
          height: coverSize,
          left: origin.x,
          top: origin.y,
          transform: `translate(-50%, -50%) scale(${
            showFill && coverSize > 0 ? 1 : 0
          })`,
          transition: `transform ${FILL_DURATION}ms ${FILL_EASE}`,
        }}
      />

      {/* Text */}
      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>
    </button>
  );
});

export default RippleButton;