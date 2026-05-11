import { useEffect } from "react";
import { useThemeStore } from "./theme-store"
import { themes } from "./themes";

export default function ThemeProvider({children}: {children: React.ReactNode}) {

    const theme = useThemeStore(state => state.theme);

    useEffect (()=>{
        const root = document.documentElement;

        const currentTheme = themes[theme];

        Object.entries(currentTheme).forEach(([key, value]) => {
            root.style.setProperty(`--${key}`, value);
        })
        
    },[theme])



    return (
        <div>
            {children}
        </div>
    )
}