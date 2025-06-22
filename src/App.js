import logo from './logo.svg';
import './App.css';
import { BooksPorovider } from "./books-context.js";
import Books from "./components/books.js";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BooksPorovider>
      <Router>
        <Routes>
          <Route
            path="/"
            element={<Books/>}>
          </Route>
        </Routes>
      </Router>
    </BooksPorovider>
  );
}

export default App;
