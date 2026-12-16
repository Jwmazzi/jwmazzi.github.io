import { LitElement, type PropertyValues } from "lit";
/**
 * A single tarot card with an optional note.
 *
 * Card art is the 1909/1910 Rider-Waite-Smith deck by Pamela Colman Smith,
 * which is in the public domain. See CREDITS.md.
 *
 * @slot - Your notes about this draw (shown beneath the card).
 *
 * @csspart card - The card face.
 * @csspart notes - The notes beneath the card.
 *
 * @cssprop [--tarot-card-width=140px] - Card width.
 * @cssprop [--tarot-card-accent] - Accent colour (defaults per suit).
 */
export declare class TarotCard extends LitElement {
    /** Card name or slug, e.g. "the-fool" or "Ace of Cups". */
    name: string;
    /** Draw the card upside down. */
    reversed: boolean;
    /** Optional spread position label, e.g. "past". */
    position: string;
    /** True if this card's image failed to load; we show the placeholder face. */
    private _artFailed;
    static styles: import("lit").CSSResult;
    protected willUpdate(changed: PropertyValues<this>): void;
    /**
     * Images ship next to this module in ./cards/, so the URL resolves wherever
     * it is hosted. The path is built in a variable on purpose: a literal
     * `new URL("./...", import.meta.url)` makes the bundler inline every image
     * into the JavaScript (see vite.config.ts).
     */
    private _artUrl;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tarot-card": TarotCard;
    }
}
