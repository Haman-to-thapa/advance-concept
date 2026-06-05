import Link from 'next/link';
import React from 'react'
import { FaComment, FaStar } from 'react-icons/fa';

const Home = () => {


const movies = [
  {
    id: "1",
    title: "Inception",
    comment: 124,
    rating: 4.7,
    description: "A mind-bending thriller by Christopher Nolan"
  },
  {
    id: "2",
    title: "Interstellar",
    comment: 210,
    rating: 4.8,
    description: "A sci-fi adventure exploring space, time, and humanity"
  },
  {
    id: "3",
    title: "The Dark Knight",
    comment: 350,
    rating: 4.9,
    description: "Batman faces the Joker in this critically acclaimed action film"
  },
  {
    id: "4",
    title: "Avatar",
    comment: 180,
    rating: 4.6,
    description: "An epic journey to the alien world of Pandora"
  },
  {
    id: "5",
    title: "The Shawshank Redemption",
    comment: 290,
    rating: 4.9,
    description: "A powerful story of hope, friendship, and redemption"
  }
];

const totalMovies = movies.length;
const totalComment = movies.reduce((sum, movie) => sum + movie.comment, 0)

const averageRating =  (
  movies.reduce((sum, movie) => sum + movie.rating, 0) / totalMovies
).toFixed(1)

  return (
  <div className="p-8 space-y-8 bg-gray-900 min-h-screen">
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 rounded-xl shadow-lg">
    <h2 className="text-3xl font-semibold text-white mb-4">
      Dashbboard Overview
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-white">
      <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
       
          <p className="text-lg font-medium ">Total Movies</p>
        <p className="text-4xl font-bold ">{totalMovies}</p>
      </div>

        <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
       
          <p className="text-lg font-medium ">Total Comments</p>
        <p className="text-4xl font-bold ">{totalComment}</p>
      </div>

        <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
       
          <p className="text-lg font-medium ">Total Rating</p>
        <p className="text-4xl font-bold ">{averageRating}</p>
      </div>
    </div>
    </div>

    {/* Movie List */}
    <h2 className="text-3xl font-semibold text-white ">Movie List</h2>
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {
        movies.map((movie) => (
          <li
          key={movie.id}
          className='bg-gray-800 p-6 rounded-lg hover:shadow-2xl transition-all duration-300'
          >
            <Link 
            className='text-2xl font-bold text-blue-400 hover:text-blue-600'
            href={`/movies/${movie.id}`}>{movie.title}</Link>
            <p className='text-gray-400 text-sm mt-2'>{movie.description}</p>

            <div className="flex justify-between items-center mt-4">
              <div className="flex items-center text-sm text-gray-300">
                <FaComment className='mr-1'/>
                <span>{movie.comment}</span>
              </div>

               <div className="flex items-center text-sm text-gray-300">
                <FaStar className='mr-1'/>
                <span>{movie.rating}</span>
              </div>
            </div>
          </li>
        ))
      }
    </ul>
  </div>
  )
}

export default Home