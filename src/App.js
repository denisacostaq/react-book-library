import logo from './logo.svg';
import './App.css';
import { BooksPorovider } from "./books-context.js";
import Books from "./components/books.js";

function App() {
  return (
    <BooksPorovider>
      <Books/>
    </BooksPorovider>
  );
}

export default App;
