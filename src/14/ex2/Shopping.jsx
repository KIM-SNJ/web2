import { useState, useCallback } from "react";
import ThemeContext from "./ThemeContext";
import ShoppingContent from "./ShoppingContent";

function Shopping(props) {
    const [theme, setTheme] = useState("light");

    const toggleTheme = useCallback(() => {
        if (theme === "light") {
            setTheme("dark");
        } else if (theme === "dark") {
            setTheme("light");
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <ShoppingContent />
        </ThemeContext.Provider>
    );
}

export default Shopping;
