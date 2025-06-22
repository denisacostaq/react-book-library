import logo from './logo.svg';
import './App.css';
import { BooksPorovider } from "./books-context.js";
import Books from "./components/books.js";
import BookDetails from "./components/book-details.js";
import NotFound from "./components/not-found.js";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <BooksPorovider>
      <Router>
        <Routes>
          <Route path="/" element={<Books/>}></Route>
          <Route path="/books/:bookId" element={<BookDetails/>}></Route>
          <Route path="/books" element={<Navigate to={"/"}/>}></Route>
          <Route path="*" element={<NotFound/>}></Route>
        </Routes>
      </Router>
    </BooksPorovider>
  );
}

export default App;
