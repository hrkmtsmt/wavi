/** Builds the favicons and the social preview image from the Logo component at build time, so they never drift from the header icon. The endpoints in src/pages call these. */
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { type CSSProperties, createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import satori from "satori";
import sharp from "sharp";
import { Logo } from "./components/Logo";
import type { Copy } from "./i18n";
import { kindLabel, linesLabel, sizeLabel } from "./statistics";

export function logoSvg(size: number): string {
  return renderToStaticMarkup(createElement(Logo, { size }));
}

export async function logoPng(size: number): Promise<Buffer> {
  return sharp(Buffer.from(logoSvg(size))).png().toBuffer();
}

/** A 32px favicon.ico for browsers that ask for /favicon.ico before reading the page: an ICO file holding one PNG image. */
export async function faviconIco(): Promise<Buffer> {
  const png = await logoPng(32);
  const header = Buffer.alloc(6 + 16);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // one image
  header.writeUInt8(32, 6); // width
  header.writeUInt8(32, 7); // height
  header.writeUInt8(0, 8); // no palette
  header.writeUInt8(0, 9); // reserved
  header.writeUInt16LE(1, 10); // color planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14); // image size
  header.writeUInt32LE(6 + 16, 18); // image offset
  return Buffer.concat([header, png]);
}

const light = { page: "#f1f1f1", ink: "#202020", muted: "#55555a", window: "#fbfbfc", edge: "rgba(0, 0, 0, 0.14)", raised: "#ffffff" };

const box = (style: CSSProperties, ...children: ReactNode[]) => createElement("div", { style: { display: "flex", boxSizing: "border-box", ...style } }, ...children);

/** 1200×630, the size Open Graph and X's large summary card both crop well: the headline beside the app window, in the light colors of global.css. The window shows the hero's first file, counted the way the hero counts it. */
export async function ogPng(copy: Copy): Promise<Buffer> {
  const require = createRequire(import.meta.url);
  const font = (file: string) => readFile(require.resolve(`@fontsource/${file}-normal.woff`));
  const [regular, bold, japanese, japaneseBold] = await Promise.all([
    font("jetbrains-mono/files/jetbrains-mono-latin-400"),
    font("jetbrains-mono/files/jetbrains-mono-latin-700"),
    font("m-plus-rounded-1c/files/m-plus-rounded-1c-japanese-400"),
    font("m-plus-rounded-1c/files/m-plus-rounded-1c-japanese-700"),
  ]);
  const icon = `data:image/png;base64,${(await logoPng(72)).toString("base64")}`;
  const { demo } = copy;
  const [file] = demo.files;
  const pill: CSSProperties = { alignItems: "center", background: light.raised, border: `1px solid ${light.edge}`, borderRadius: 16 };

  const words = box(
    { flexDirection: "column", width: 528, gap: 40 },
    box({ alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }, createElement("img", { src: icon, width: 72, height: 72 }), "Wavi"),
    box({ flexDirection: "column", fontSize: 44, fontWeight: 700, lineHeight: 1.45 }, ...copy.headline.map((line) => box({}, line))),
    box({ fontSize: 24, fontWeight: 700, color: light.muted }, "macOS"),
  );
  const window = box(
    { flexDirection: "column", width: 544, height: 534, padding: 20, background: light.window, border: `1px solid ${light.edge}`, borderRadius: 28, boxShadow: "0 24px 48px rgba(10, 12, 20, 0.16)", fontSize: 18 },
    box(
      { alignItems: "center", gap: 10 },
      ...["#ff5f57", "#febc2e", "#28c840"].map((background) => box({ width: 14, height: 14, borderRadius: 7, background })),
      box({ ...pill, marginLeft: 10, padding: "8px 18px", fontWeight: 700 }, file.name),
    ),
    box({ flex: 1, padding: "20px 24px", whiteSpace: "pre", lineHeight: 1.4 }, file.text),
    box(
      { ...pill, justifyContent: "space-between", padding: "6px 6px 6px 18px", color: light.muted },
      box({}, kindLabel(file.name)),
      box({ color: light.ink, fontWeight: 700 }, sizeLabel(file.text)),
      box({}, linesLabel(file.text, demo)),
      box({}, "UTF-8"),
      box({ padding: "8px 18px", borderRadius: 12, background: "#1c1c1e", color: "#ffffff", fontWeight: 700 }, demo.copy),
    ),
  );
  const svg = await satori(
    box({ width: "100%", height: "100%", alignItems: "center", justifyContent: "space-between", padding: "0 56px 0 64px", background: light.page, color: light.ink, fontFamily: "JetBrains Mono, M PLUS Rounded 1c" }, words, window),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "JetBrains Mono", data: regular, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: bold, weight: 700, style: "normal" },
        { name: "M PLUS Rounded 1c", data: japanese, weight: 400, style: "normal" },
        { name: "M PLUS Rounded 1c", data: japaneseBold, weight: 700, style: "normal" },
      ],
    },
  );
  return sharp(Buffer.from(svg)).png().toBuffer();
}
