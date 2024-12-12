declare class MyInput extends HTMLElement {
    private input;
    constructor();
    static get observedAttributes(): string[];
    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    connectedCallback(): void;
    get value(): string;
    set value(val: string);
}
export default MyInput;
