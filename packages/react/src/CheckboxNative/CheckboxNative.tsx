import React, { useState } from "react";
import "./CheckboxNative.css";

export interface CheckboxNativeProps {
  checked?: boolean;
  defaultChecked?: boolean;
  error?: boolean;
  onChange?: (checked: boolean) => void;
  children?: React.ReactNode;
}

export function CheckboxNative({
  checked,
  defaultChecked = false,
  error = false,
  onChange,
  children,
}: CheckboxNativeProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const currentChecked = isControlled ? checked : internalChecked;

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const next = event.target.checked;
    if (!isControlled) {
      setInternalChecked(next);
    }
    onChange?.(next);
  }

  return (
    <div className="atl-checkbox-native">
      <input
        type="checkbox"
        checked={currentChecked}
        className={error ? "error" : ""}
        onChange={handleChange}
      />
      {children}
    </div>
  );
}
