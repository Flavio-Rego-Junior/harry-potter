import './BookItem.css'

function pegarAno(data) {
  const ano = String(data || '').match(/\d{4}/)
  return ano ? ano[0] : 'Ano desconhecido'
}

function BookItem({ book, selecionado, onSelectBook }) {
  return (
    <li>
      <button
        className={selecionado ? 'book-item selecionado' : 'book-item'}
        onClick={() => onSelectBook(book)}
      >
        <strong>{book.title}</strong>
        <span>{pegarAno(book.releaseDate)}</span>
      </button>
    </li>
  )
}

export default BookItem
