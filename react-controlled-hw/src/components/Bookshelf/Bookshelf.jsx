import { useState } from "react";

const Bookshelf = () => {
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
  });
  const handleInputChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setNewBook({
      ...newBook,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setBooks([...books, newBook]);

    setNewBook({ title: "", author: "" });
  };
  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        {/* Form will go here */}
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title">
              Title:
              <input
                id="title"
                type="text"
                name="title"
                value={newBook.title}
                onChange={handleInputChange}
                placeholder="Enter book title"
              />
            </label>
          </div>

          <div>
            <label htmlFor="author">
              Author:
              <input
                id="author"
                type="text"
                name="author"
                value={newBook.author}
                onChange={handleInputChange}
                placeholder="Enter author name"
              />
            </label>
          </div>

          <button type="submit">Add Book</button>
        </form>
      </div>
      <div className="bookCardsDiv">
        {/* Book cards will display here */}
        {books.map((book, index) => (
          <div key={index} className="bookCard">
            <p>{book.title}</p>
            <p>by {book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookshelf;
