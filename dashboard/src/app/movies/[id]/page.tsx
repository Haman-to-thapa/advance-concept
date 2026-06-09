import React from 'react'
import { FaStar } from 'react-icons/fa';

interface MovieProps {
  params: Promise<{
    id: string;
  }>;
}

const MovieDetails = async ({params}:MovieProps) => {
      const { id } = await params;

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

const movie = movies.find((m) => m.id === id)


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

    <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
            <div className="">
                <p className="text-xl text-gray-300">Rating</p>
                <div className="flex items-center text-yellow-400">
                    <FaStar className='mr-1'/>
                    <span className="text-2xl font-bold">{movie?.rating} / 5</span>
                </div>
            </div>
            <div className="">
                <p className="text-xl text-gray-300">Comments</p>
                <p className="text-2xl font-semibold text-white">{movie?.comments}</p>
            </div>
        </div>
    </div>
    {/* Comment Section */}

    <div className="">
        <h3 className="text-3xl font-semibold text-white mb-4">
            Comments
        </h3>
        <ul className="space-y-4">
            {movie?.commentsList.map((comment, index) => (
                <li
                key={index}
                className='bg-gray-800 p-4 rounded-lg hover:shadow-xl transition-shadow duration-300'
                >
                    <p className="text-gray-300">{comment}</p>
                </li>
            ))}
        </ul>
    </div>
   </div>
  )
}

export default MovieDetails


