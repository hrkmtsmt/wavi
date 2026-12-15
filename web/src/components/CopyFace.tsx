import { CheckIcon, CopyIcon } from "@primer/octicons-react";

/** What the app's copy button shows: a copy icon and its label, or a check and its label in green once it has copied. */
export function CopyFace({ label, done = false }: { label: string; done?: boolean }) {
  const Icon = done ? CheckIcon : CopyIcon;
  return (
    <span className={done ? "copy-face done" : "copy-face"}>
      <Icon size={16} aria-hidden="true" />
      {label}
    </span>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");

  describe("CopyFace", () => {
    it("marks only the copied state as done", () => {
      const { container } = render(
        <>
          <CopyFace label="Copy" />
          <CopyFace label="Done" done />
        </>,
      );
      expect([...container.children].map((face) => [face.textContent, face.classList.contains("done")])).toEqual([
        ["Copy", false],
        ["Done", true],
      ]);
    });
  });
}
