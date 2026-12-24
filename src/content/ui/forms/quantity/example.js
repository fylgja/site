class QtyField extends HTMLElement {
	/**
	 * The number input, read on use so the element works even when it is defined before its children are parsed.
	 * @returns {HTMLInputElement}
	 */
	get input() {
		return this.querySelector("input[type=number]");
	}

	connectedCallback() {
		this.addEventListener("click", this);
		this.addEventListener("input", this);
		if (document.readyState === "loading") {
			document.addEventListener("DOMContentLoaded", () => this.sync(), { once: true });
		} else {
			this.sync();
		}
	}

	/**
	 * Steps the value for a click on a plus or minus button, or updates the buttons after typing.
	 * @param {Event} event
	 * @returns {void}
	 */
	handleEvent(event) {
		const button = event.type === "click" && event.target.closest("button[data-step]");
		if (!button) {
			if (event.type === "input") this.sync();
			return;
		}

		const input = this.input;
		if (button.dataset.step === "up") input.stepUp();
		else input.stepDown();
		input.dispatchEvent(new Event("input", { bubbles: true }));
		input.dispatchEvent(new Event("change", { bubbles: true }));
	}

	/**
	 * Disables the button that would step past min or max.
	 * @returns {void}
	 */
	sync() {
		const input = this.input;
		const value = input.valueAsNumber;
		for (const button of this.querySelectorAll("button[data-step]")) {
			const limit = button.dataset.step === "up" ? input.max : input.min;
			const atLimit = limit !== "" && !Number.isNaN(value) && value === Number(limit);
			// A disabled button drops focus, so it goes to the input instead of the page.
			if (atLimit && document.activeElement === button) input.focus();
			button.disabled = atLimit;
		}
	}
}

customElements.define("qty-field", QtyField);
