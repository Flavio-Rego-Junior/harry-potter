import BookItem from '../BookItem/BookItem'
import './BookList.css'

function BookList({ books, selectedBook, onSelectBook }) {
  if (books.length === 0) {
    return null
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookItem
          key={book.number}
          book={book}
          selecionado={selectedBook !== null && selectedBook.number === book.number}
          onSelectBook={onSelectBook}
        />
      ))}
    </ul>
  )
}

export default BookList
