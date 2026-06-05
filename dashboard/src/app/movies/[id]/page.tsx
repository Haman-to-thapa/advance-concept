import React from 'react'

interface MovieProps {
    params: {
        id: string
    }
}

const MovieDetails = ({params}:MovieProps) => {

    const movies = [
  {
    id: "1",
    title: "Inception",
    comments: 124,
    rating: 4.7,
    description: "A mind-bending thriller by Christopher Nolan",
    commentsList: [
      "Great movie!",
      "Mind-blowing!",
      "A true masterpiece!"
    ]
  },
  {
    id: "2",
    title: "Interstellar",
    comments: 210,
    rating: 4.8,
    description: "A sci-fi adventure exploring space, time, and humanity",
    commentsList: [
      "Amazing visuals!",
      "Emotional story.",
      "One of Nolan's best films."
    ]
  },
  {
    id: "3",
    title: "The Dark Knight",
    comments: 350,
    rating: 4.9,
    description: "Batman faces the Joker in this critically acclaimed action film",
    commentsList: [
      "Heath Ledger was incredible!",
      "Best superhero movie ever.",
      "A timeless classic."
    ]
  },
  {
    id: "4",
    title: "Avatar",
    comments: 180,
    rating: 4.6,
    description: "An epic journey to the alien world of Pandora",
    commentsList: [
      "Beautiful world-building.",
      "Stunning effects!",
      "Loved the action scenes."
    ]
  },
  {
    id: "5",
    title: "The Shawshank Redemption",
    comments: 290,
    rating: 4.9,
    description: "A powerful story of hope, friendship, and redemption",
    commentsList: [
      "Inspirational movie.",
      "Excellent storytelling.",
      "One of the greatest films ever made."
    ]
  }
];

const movie = movies.find((m) => m.id === params.id)


  return (
   <div className="p-8 space-y-8 bg-gray-900 min-h-screen">
    {/* Movie title & Description */}
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-8 rounded-xl shadow-lg">
        <h2 className="text-4xl font-semibold text-white mb-4">
            {movie?.title}
        </h2>
        <p className="text-lg text-gray-300">{movie?.description}</p>
    </div>

    {/* Rating & commment summary */}
   </div>
  )
}

export default MovieDetails


