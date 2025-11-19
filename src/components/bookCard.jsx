import React from 'react'

function bookCard({title, author, genre, year, description}) {
  return (
    <div className='book-card'>
        <h2>{title}</h2>
        <p>Author: {author}</p>
        <p>Genre: {genre}</p>
        <p>Year: {year}</p>
        <p>{description}</p>
      
    </div>
  )
}

export default bookCard
