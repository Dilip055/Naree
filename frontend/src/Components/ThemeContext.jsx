import React, { createContext, useContext, useState } from 'react';

// Create Theme Context
const Theme = createContext();

// Theme Provider Component
const ThemeContext = ({ children }) => {
    const [theme, setTheme] = useState('light');

    const toggleTheme = (th) => {
        setTheme(th);
    };

    // Define theme styles
    const styles = {
        light: {
            backgroundColor: '#fff', // Light gray background
            color: '#212529', // Dark text
          
        },
        dark: {
            backgroundColor: '#1a1a1a', // Dark background
            color: '#f8f9fa', // Light text
           
        },
    };

    return (
        <Theme.Provider value={{ theme, toggleTheme }}>
            <div style={styles[theme]}>
                {children}
            </div>
        </Theme.Provider>
    );
};

// Custom Hook to use Theme Context
export const useTheme = () => useContext(Theme);

export default ThemeContext;
