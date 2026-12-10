/**
 * Generic, config-driven component sandbox for the docs (Figma: Alexandria, node 6054:6386).
 *
 * A component page wraps this in a small island (e.g. CheckboxSandbox.tsx) that passes the
 * component and a list of controls. The sandbox renders a live preview, a controls table
 * (props + slots), generated JSX and a reset button.
 */
import React, { useId, useMemo, useState } from "react";
import {
  AtlRadio,
  AtlRadioGroup,
  AtlSelect,
  AtlTextInput,
  AtlToggleSwitch,
} from "@design-atlas/react";
import "@design-atlas/react/index.css";
import "./Sandbox.css";
import { DemoFrame } from "./DemoFrame";
import { usePageDir } from "../header/pageDir";

type Value = string | boolean;

/** Select controls with fewer options than this render as a radio group. */
const RADIO_MAX = 5;

interface BaseControl {
  /** Prop name on the component; use `children` for the default slot. */
  name: string;
  /** Row label in the controls table. */
  label: string;
}

export type SandboxControl =
  | (BaseControl & { type: "boolean"; default?: boolean })
  | (BaseControl & { type: "text"; default?: string })
  | (BaseControl & { type: "select"; options: string[]; default?: string });

export interface SandboxProps {
  /** Component rendered in the preview. */
  component: React.ElementType;
  /** Tag name shown in the generated code, e.g. `AtlCheckbox`. */
  tagName: string;
  /** Prop controls, listed under "Props". */
  props?: SandboxControl[];
  /** Slot controls (text content), listed under "Slots". */
  slots?: SandboxControl[];
  /** Maps control values to the props passed to the preview (for derived props). */
  mapProps?: (values: Record<string, Value>) => Record<string, unknown>;
  /** Builds the shown code from the preview props, replacing the default single-tag output. */
  codeFor?: (props: Record<string, unknown>) => string;
}

function defaultValue(control: SandboxControl): Value {
  if (control.default !== undefined) return control.default;
  if (control.type === "boolean") return false;
  if (control.type === "select") return control.options[0] ?? "";
  return "";
}

function initialValues(controls: SandboxControl[]) {
  return Object.fromEntries(controls.map((c) => [c.name, defaultValue(c)]));
}

/** Builds JSX for the current values, leaving out props that are at their default. */
function toCode(
  tagName: string,
  controls: SandboxControl[],
  props: Record<string, unknown>,
) {
  const defaults = initialValues(controls);
  const attrs: string[] = [];
  let children = "";
  for (const [name, value] of Object.entries(props)) {
    if (name === "children") {
      children = String(value ?? "");
      continue;
    }
    const isControl = name in defaults;
    if (
      value === undefined ||
      value === "" ||
      (isControl && value === defaults[name])
    )
      continue;
    if (value === true) attrs.push(name);
    else if (value === false) attrs.push(`${name}={false}`);
    else if (typeof value === "string") attrs.push(`${name}="${value}"`);
    else attrs.push(`${name}={${JSON.stringify(value)}}`);
  }
  const open = [tagName, ...attrs].join(" ");
  return children ? `<${open}>${children}</${tagName}>` : `<${open} />`;
}

export function Sandbox({
  component: Component,
  tagName,
  props = [],
  slots = [],
  mapProps,
  codeFor,
}: SandboxProps) {
  const controls = useMemo(() => [...props, ...slots], [props, slots]);
  const [values, setValues] = useState<Record<string, Value>>(() =>
    initialValues(controls),
  );
  // Reading direction comes from the direction picker in the page header.
  const dir = usePageDir();
  const [resetKey, setResetKey] = useState(0);
  const uid = useId();

  const previewProps = mapProps ? mapProps(values) : values;
  const code = codeFor
    ? codeFor(previewProps)
    : toCode(tagName, controls, previewProps);
  // Remount when values change so uncontrolled components pick up new defaults.
  const previewKey = `${resetKey}:${JSON.stringify(values)}`;

  const set = (name: string, value: Value) =>
    setValues((v) => ({ ...v, [name]: value }));

  const reset = () => {
    setValues(initialValues(controls));
    setResetKey((k) => k + 1);
  };

  const renderControl = (control: SandboxControl) => {
    const id = `${uid}-${control.name}`;
    const value = values[control.name];
    switch (control.type) {
      case "boolean":
        return (
          <AtlToggleSwitch
            id={id}
            label={control.label}
            hideLabel
            checked={Boolean(value)}
            onCheckedChange={(checked) => set(control.name, checked)}
          />
        );
      case "select":
        // Few options read faster as a radio group than behind a dropdown.
        if (control.options.length < RADIO_MAX)
          return (
            <AtlRadioGroup
              id={id}
              aria-label={control.label}
              orientation="horizontal"
              value={String(value)}
              onValueChange={(next) => set(control.name, next)}
            >
              {control.options.map((option) => (
                <AtlRadio key={option} value={option} label={option || "none"} />
              ))}
            </AtlRadioGroup>
          );
        return (
          <AtlSelect
            id={id}
            aria-label={control.label}
            options={control.options}
            value={String(value)}
            onValueChange={(next) => set(control.name, next)}
          />
        );
      default:
        return (
          <AtlTextInput
            id={id}
            aria-label={control.label}
            value={String(value)}
            onChange={(event) => set(control.name, event.currentTarget.value)}
          />
        );
    }
  };

  const section = (title: string, list: SandboxControl[]) =>
    list.length > 0 && (
      <>
        <div className="cell section" role="rowheader">
          {title}
        </div>
        {list.map((control) => (
          <React.Fragment key={control.name}>
            <label className="cell name" htmlFor={`${uid}-${control.name}`}>
              {control.label}
            </label>
            <div className="cell value">{renderControl(control)}</div>
          </React.Fragment>
        ))}
      </>
    );

  return (
    <div className="atl-sandbox not-content">
      <DemoFrame code={code} dir={dir} onReset={reset} standalone={false}>
        <Component key={previewKey} {...previewProps} />
      </DemoFrame>

      <div className="controls">
        <div className="cell head">Name</div>
        <div className="cell head">Value</div>
        {section("Props", props)}
        {section("Slots", slots)}
      </div>
    </div>
  );
}

export default Sandbox;
