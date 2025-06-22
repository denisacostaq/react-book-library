import React, { useState, useEffect, createContext } from "react";

export const BooksContext = createContext();

export const BooksPorovider = ({children}) => {
    const [books, setBooks] = useState([]);
    useEffect(() => {
        fetch("/books.json")
            .then(response => response.json())
            .then(data => setBooks(data))
            .catch(console.error);
    }, []);
    return (
        <BooksContext.Provider value={books}>
            {children}
        </BooksContext.Provider>
    )
};