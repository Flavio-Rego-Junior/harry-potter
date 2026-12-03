import './BookDetails.css'

function pegarAno(data) {
  const ano = String(data || '').match(/\d{4}/)
  return ano ? ano[0] : 'Ano desconhecido'
}

function BookDetails({ book, onClear }) {
  if (!book) {
    return <p className="orientacao">Selecione um livro para visualizar os detalhes.</p>
  }

  return (
    <article className="book-card">
      {book.cover ? (
        <img src={book.cover} alt={`Capa do livro ${book.title}`} />
      ) : (
        <div className="sem-capa">Sem capa</div>
      )}

      <div className="book-info">
        <h2>{book.title}</h2>
        <p>
          <strong>Ano de publicação:</strong> {pegarAno(book.releaseDate)}
        </p>
        <p>{book.description || 'Sem descrição disponível.'}</p>
        <p>
          <strong>Número de páginas:</strong> {book.pages ?? 'Não informado'}
        </p>
        <button className="btn-limpar" onClick={onClear}>
          Limpar seleção
        </button>
      </div>
    </article>
  )
}

export default BookDetails
