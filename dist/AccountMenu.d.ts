export interface AccountMenuProps<T extends string> {
    /** The signed-in person. Left out, the menu is Appearance only and is named for it. */
    name?: string;
    /** The address "Sign out" posts to. Left out, the menu has no Sign out. */
    signOut?: string;
    /** The theme in use. */
    theme: T;
    /** The themes to choose from, in groups that a line separates. */
    themes: {
        value: T;
        name: string;
    }[][];
    /** The person picked a theme. The app sets it and remembers it. */
    onTheme: (theme: T) => void;
}
/** The top bar's one menu for the person: who they are, the appearance, and Sign out. */
export declare function AccountMenu<T extends string>({ name, signOut, theme, themes, onTheme }: AccountMenuProps<T>): import("react").JSX.Element;
