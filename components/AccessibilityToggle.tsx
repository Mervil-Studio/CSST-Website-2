"use client";

import { useA11y } from "@/app/a11y-context";

export default function AccessibilityToggle({
  prominent = false,
}: {
  prominent?: boolean;
}) {
  const { on, ready, setOn } = useA11y();
  const pressed = ready && on;

  if (prominent) {
    return (
      <button
        type="button"
        aria-pressed={pressed}
        onClick={() => setOn(!pressed)}
        className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold"
        style={{
          background: pressed ? "var(--text-primary)" : "var(--accent)",
          color: pressed ? "var(--bg-primary)" : "var(--on-accent)",
        }}
      >
        {pressed ? "Accessibility view is on" : "Turn on accessibility view"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => setOn(!pressed)}
      className="px-3 py-2 rounded-lg text-sm font-semibold border"
      style={{
        borderColor: "var(--border-accent)",
        color: pressed ? "var(--on-accent)" : "var(--text-primary)",
        background: pressed ? "var(--accent)" : "transparent",
      }}
    >
      {pressed ? "Accessibility on" : "Accessibility"}
    </button>
  );
}
