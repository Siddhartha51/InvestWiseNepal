import { createContext } from "react";

export const McqContext = createContext();

const McqContextProvider = (props) => {
    const value = {};

    return (
        <McqContext.Provider value={value}>
            {props.children}
        </McqContext.Provider>
    );
};

export default McqContextProvider;

