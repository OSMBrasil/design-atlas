"use client";

import React, { useState } from "react";
import { AtlToggleSwitch } from "@design-atlas/react";

export function ToggleSwitchDemo() {
	const [checked, setChecked] = useState(true);

	return (
		<div style={{ width: "100%", maxWidth: "360px" }}>
			<AtlToggleSwitch
				label="Notifications"
				description="Receive email alerts for updates."
				checked={checked}
				onCheckedChange={setChecked}
				labelA="Off"
				labelB="On"
			/>
		</div>
	);
}
