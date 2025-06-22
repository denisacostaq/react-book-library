import React, { useContext } from "react";
import { BooksContext } from "../books-context.js";
import { useLocation } from "react-router-dom";

export default function Books() {
    const query = new URLSearchParams(useLocation().search);
    const search = query.get("search") || "";
    const books = useContext(BooksContext);
    const filteredBooks = !!search
      ? books.filter(book => book.author.toLowerCase().includes(search.toLowerCase()))
      : books;
    return (
        <div>
            <h1>All Books</h1>
            <ul>
            {
                    filteredBooks.map(book => (
                        <li key={book.id}>{book.title} by {book.author}</li>
                    ))
            }
            </ul>
       </div>
    )
}