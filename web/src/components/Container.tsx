import type { ReactNode } from "react";

/** Keeps its content on the page's width and edges, one thing below another. */
export function Container({ children }: { children: ReactNode }) {
  return <div className="container">{children}</div>;
}
