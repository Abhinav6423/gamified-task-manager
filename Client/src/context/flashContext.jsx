import { createContext, useState, useContext } from "react";

const FlashContext = createContext();

export const FlashProvider = ({ children }) => {
    const [flash, setFlash] = useState(null);

    const showFlash = (msg, type = "success") => {
        setFlash({ msg, type });

        setTimeout(() => {
            setFlash(null);
        }, 3000); // auto-dismiss in 3 sec
    };

    return (
        <FlashContext.Provider value={{ flash, showFlash }}>
            {children}
        </FlashContext.Provider>
    );
};

export const useFlash = () => useContext(FlashContext);
