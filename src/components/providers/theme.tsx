import {
  ThemeProvider as NextThemeProvider,
  type ThemeProviderProps,
} from "next-themes";

// This site has one deliberately art-directed light/beige palette and no
// theme-toggle UI, so it's forced rather than left to the OS preference —
// otherwise a visitor with dark mode on would silently see the old dark
// palette come back via the .dark CSS block in src/index.css.
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemeProvider attribute="class" forcedTheme="light" {...props}>
      {children}
    </NextThemeProvider>
  );
}
