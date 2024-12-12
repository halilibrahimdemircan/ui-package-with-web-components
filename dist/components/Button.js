export default class MyButton extends HTMLElement {
    constructor() {
        var _a;
        super();
        this.attachShadow({ mode: "open" });
        const button = document.createElement("button");
        // Varsayılan stiller
        const style = document.createElement("style");
        style.textContent = `
        button {
          padding: var(--padding, 10px 20px);
          background-color: var(--bg-color, blue);
          color: var(--text-color, white);
          border: none;
          border-radius: var(--border-radius, 5px);
          cursor: pointer;
        }
      `;
        // Shadow DOM'a ekleme
        (_a = this.shadowRoot) === null || _a === void 0 ? void 0 : _a.append(style, button);
        // Event listener
        button.addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent("myClick", { detail: "Tıklandı!", bubbles: true }));
        });
        // Buton elementini referans olarak saklama
        this.button = button;
    }
    static get observedAttributes() {
        return ["label", "style"];
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (name === "label" && this.button) {
            this.button.textContent = newValue || "Default Label";
        }
        if (name === "style" && this.button && newValue) {
            // Inline stil uygulama
            this.button.style.cssText = newValue;
        }
    }
    connectedCallback() {
        // İlk attribute'ları uygula
        if (this.hasAttribute("label")) {
            this.button.textContent = this.getAttribute("label") || "Default Label";
        }
        if (this.hasAttribute("style")) {
            this.button.style.cssText = this.getAttribute("style") || "";
        }
    }
}
customElements.define("my-button", MyButton);
