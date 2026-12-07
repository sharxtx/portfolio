'use client'

// Imported directly (not via next/dynamic with ssr:false): the old dynamic import made every page
// bail out to client-side rendering, so the server sent an empty shell.
import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from 'next-themes'

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
    return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
