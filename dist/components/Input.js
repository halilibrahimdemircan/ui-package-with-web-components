class MyInput extends HTMLElement {
    constructor() {
        super();
        // Input elementini oluştur
        this.input = document.createElement("input");
        // Varsayılan stiller
        const style = document.createElement("style");
        style.textContent = `
      input {
        padding: var(--padding, 10px);
        border: var(--border, 1px solid gray);
        border-radius: var(--border-radius, 4px);
        width: var(--width, 100%);
        font-size: var(--font-size, 16px);
        color: var(--color, black);
        background-color: var(--background-color, white);
      }
    `;
        // Shadow DOM'a ekleme
        const shadow = this.attachShadow({ mode: "open" });
        shadow.appendChild(style);
        shadow.appendChild(this.input);
        // Event listener
        this.input.addEventListener("input", (e) => {
            var _a;
            const value = ((_a = e.target) === null || _a === void 0 ? void 0 : _a.value) || "";
            this.dispatchEvent(new CustomEvent("myInput", {
                detail: { value },
                bubbles: true,
            }));
        });
    }
    static get observedAttributes() {
        return ["placeholder", "value"];
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (name === "placeholder" && this.input) {
            this.input.placeholder = newValue || "";
        }
        if (name === "value" && this.input) {
            this.input.value = newValue || "";
        }
    }
    connectedCallback() {
        // Varsayılan attribute değerlerini uygula
        if (this.hasAttribute("placeholder")) {
            this.input.placeholder = this.getAttribute("placeholder") || "";
        }
        if (this.hasAttribute("value")) {
            this.input.value = this.getAttribute("value") || "";
        }
    }
    get value() {
        return this.input.value;
    }
    set value(val) {
        this.input.value = val;
    }
}
customElements.define("my-input", MyInput);
export default MyInput;
