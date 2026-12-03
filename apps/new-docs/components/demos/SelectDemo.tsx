"use client";

import React, { useState } from "react";
import { AtlSelect } from "@design-atlas/react";

export function SelectDemo() {
	const [country, setCountry] = useState("Brazil");

	return (
		<div style={{ width: "100%", maxWidth: "320px" }}>
			<AtlSelect
				label="Country"
				description="Select your primary region."
				value={country}
				onValueChange={setCountry}
				options={["Brazil", "Portugal", "Spain", "United States"]}
			/>
		</div>
	);
}
