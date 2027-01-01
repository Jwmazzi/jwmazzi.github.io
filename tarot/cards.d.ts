export type Suit = "major" | "wands" | "cups" | "swords" | "pentacles";
export interface CardData {
    slug: string;
    name: string;
    suit: Suit;
    /** Roman numeral for majors, rank label for minors. */
    label: string;
    upright: string;
    reversed: string;
}
export declare const CARDS: CardData[];
/** Accepts "the-fool", "The Fool", "the_fool"; ignores case. */
export declare function findCard(name: string): CardData | undefined;
