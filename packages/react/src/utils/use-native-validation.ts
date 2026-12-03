import type React from "react";
import { useEffect, useRef, useState } from "react";
import { useAtlField } from "../Field";

type NativeControl = HTMLInputElement | HTMLTextAreaElement;

export interface UseNativeValidationOptions<E extends NativeControl> {
	onBlur?: React.FocusEventHandler<E>;
	onInvalid?: React.FormEventHandler<E>;
	/**
	 * Extra listener for the native message (e.g. a radio group sharing one state).
	 */
	report?: (message: string | null) => void;
}

/**
 * Native HTML validation for Atlas form controls.
 *
 * The browser checks the control's constraints (`required`, `minLength`,
 * `pattern`, `type="email"`, …). Nothing is shown until the user leaves the
 * control or a form submit fails; after that the state is re-checked on every
 * change. Inside `AtlField`, the browser's `validationMessage` is reported to
 * the field (shown as its error) and the native bubble is suppressed.
 */
export function useNativeValidation<E extends NativeControl>({
	onBlur,
	onInvalid,
	report,
}: UseNativeValidationOptions<E> = {}) {
	const field = useAtlField();
	const setFieldNativeError = field?.setNativeError;
	const touchedRef = useRef(false);
	const [message, setMessage] = useState<string | null>(null);

	function check(el: E) {
		const next = el.validity.valid ? null : el.validationMessage;
		setMessage(next);
		setFieldNativeError?.(next);
		report?.(next);
	}

	// Clear the field's native error when the control unmounts.
	useEffect(() => () => setFieldNativeError?.(null), [setFieldNativeError]);

	return {
		/** `true` once a checked value is invalid. */
		nativeInvalid: message !== null,
		/** Re-checks after a change, only once the control was touched. */
		revalidate(el: E) {
			if (touchedRef.current) check(el);
		},
		onBlur(event: React.FocusEvent<E>) {
			touchedRef.current = true;
			check(event.currentTarget);
			onBlur?.(event);
		},
		onInvalid(event: React.FormEvent<E>) {
			touchedRef.current = true;
			check(event.currentTarget);
			if (setFieldNativeError) {
				// AtlField shows the message inline: skip the native bubble, and
				// focus the first invalid control as the browser would have.
				event.preventDefault();
				const el = event.currentTarget;
				// (fieldsets and the form also match :invalid, so list controls only)
				const firstInvalid = el.form?.querySelector(
					":is(input, textarea, select):invalid",
				);
				if (firstInvalid === el) el.focus();
			}
			onInvalid?.(event);
		},
	};
}
