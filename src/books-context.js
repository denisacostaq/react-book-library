import React, { useState, useEffect, createContext } from "react";

export const BooksContext = createContext();

export const BooksPorovider = ({children}) => {
    const [books, setBooks] = useState([]);
    useEffect(() => {
        // TODO: set book
    }, []);
    return (
        <BooksContext.Provider value={books}>
            {children}
        </BooksContext.Provider>
    )
};