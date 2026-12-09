/**
 * Demo frame shared by the Sandbox and the page examples (Figma: Alexandria, node 6054:6386):
 * a preview canvas with "Show code", "Copy code" and "Reset demo" actions.
 */
import React, { useState } from "react";
import "@design-atlas/react/index.css";
import "./Sandbox.css";
import { usePageDir } from "../header/pageDir";

export interface DemoFrameProps {
  /** Source shown when "Show code" is open. */
  code: string;
  /** Reading direction of the canvas. */
  dir?: "ltr" | "rtl";
  /** Called by "Reset demo" in addition to remounting the preview. */
  onReset?: () => void;
  /** Wraps the frame in its own `.atl-sandbox` container (false inside the Sandbox). */
  standalone?: boolean;
  children: React.ReactNode;
}

/** Tiny JSX highlighter for snippets (tags, attributes, strings, expressions). */
export function highlight(code: string): React.ReactNode[] {
  const token =
    /(<\/?)([A-Za-z][\w.]*)|([A-Za-z-]+)(?==)|("[^"]*"|'[^']*')|(\{[^}]*\})|(\/?>)/g;
  const out: React.ReactNode[] = [];
  let last = 0;
  let inTag = false;
  for (const m of code.matchAll(token)) {
    const i = m.index ?? 0;
    if (i > last) {
      const text = code.slice(last, i);
      out.push(inTag ? <span key={last} className="t-attr">{text}</span> : text);
    }
    if (m[2]) {
      out.push(
        <span key={i} className="t-punct">{m[1]}</span>,
        <span key={`${i}t`} className="t-tag">{m[2]}</span>,
      );
      inTag = true;
    } else if (m[3]) out.push(<span key={i} className="t-attr">{m[3]}</span>);
    else if (m[4]) out.push(<span key={i} className="t-string">{m[4]}</span>);
    else if (m[5]) out.push(<span key={i} className="t-expr">{m[5]}</span>);
    else {
      out.push(<span key={i} className="t-punct">{m[6]}</span>);
      inTag = false;
    }
    last = i + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function DemoFrame({
  code,
  dir: dirProp,
  onReset,
  standalone = true,
  children,
}: DemoFrameProps) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const pageDir = usePageDir();
  // Page examples follow the header direction select; the Sandbox passes its own.
  const dir = dirProp ?? pageDir;
  const source = code.trim();

  const frame = (
    <div className="demo">
      <div className="canvas" dir={dir} key={resetKey}>
        {children}
      </div>
      <div className="actions">
        <div className="group">
          <button
            type="button"
            className="action"
            aria-expanded={showCode}
            onClick={() => setShowCode((s) => !s)}
          >
            {showCode ? "Hide code" : "Show code"}
            <svg className="caret" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M7 10l5 5 5-5z" fill="currentColor" />
            </svg>
          </button>
          {showCode && (
            <button
              type="button"
              className="action"
              onClick={async () => {
                await navigator.clipboard.writeText(source);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              <span aria-live="polite">{copied ? "Copied!" : "Copy code"}</span>
            </button>
          )}
        </div>
        <button
          type="button"
          className="action"
          onClick={() => {
            setResetKey((k) => k + 1);
            onReset?.();
          }}
        >
          Reset demo
        </button>
      </div>
      {showCode && (
        <pre className="code">
          <code>{highlight(source)}</code>
        </pre>
      )}
    </div>
  );

  return standalone ? <div className="atl-sandbox not-content">{frame}</div> : frame;
}

export default DemoFrame;
