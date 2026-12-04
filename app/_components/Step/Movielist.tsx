import React from 'react'
type FirstStepProps = {
  movies: Movie[];
}

  const Movielist = ({movies}:FirstStepProps) => {
  return (
    <div>
       <div>
      {movies.map((movie) => (
        <article key={movie.id}>
          <h2>{movie.title}</h2>
          <p>{movie.overview}</p>
        </article>
      ))}
      </div>
    </div>
  )
}

export default Movielist
