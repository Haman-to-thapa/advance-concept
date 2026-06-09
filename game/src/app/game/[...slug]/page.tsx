

import { games } from '@/src/data/games';
import React from 'react'
import { FaCalendar, FaDesktop, FaGamepad, FaStar } from 'react-icons/fa';

const MainGamePage = async ({params}: {params: Promise<{slug: string[]}>}) => {


  const {slug} = await params;

   console.log(slug);

  if (!Array.isArray(slug)) {
    return <h1>Slug is not an array</h1>;
  }


const [category, gameSlug] = slug;

const decodedCategory = decodeURIComponent(category);

const game = games.find(
  (game) =>
    game.category === decodedCategory &&
    game.slug === gameSlug
);

  if(!game) {
    return <h1>Game Not Found</h1>
  }

  return (
 <div className="max-w-7xl mx-auto p-6">
  {/* Game Banner */}
  <div className="relative w-full h-96 overflow-hidden rounded-lg shadow-lg">
    <img src={game.image} 
    alt={game.title}
    className='w-full h-full object-cover'
    />
    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
      <h1 className="text-5xl font-bold text-white text-center">{game.title}</h1>
    </div>
  </div>
  {/* Game Details */}

<div className="mt-8 space-y-6">
  <p className="text-lg text-gray-300 leading-relaxed">{game.description}</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-gray-300">
    <div className="flex items-center bg-gray-800 p-4 rounded-lg">
      <FaStar className='text-yellow-400 mr-2'/>
      <span className="">Rating: {game.rating}/10</span>
    </div>

     <div className="flex items-center bg-gray-800 p-4 rounded-lg">
      <FaCalendar className=' mr-2'/>
      <span className="">Release Date : {game.releaseDate}</span>
    </div>

     <div className="flex items-center bg-gray-800 p-4 rounded-lg">
      <FaGamepad className=' mr-2'/>
      <span className="">Developer: {game.developer}</span>
    </div>

     <div className="flex items-center bg-gray-800 p-4 rounded-lg">
      <FaDesktop className='mr-2'/>
      <span className="">Platforms: {game.platforms.join(", ")}</span>
    </div>
  </div>
</div>

 </div>
  )
}

export default MainGamePage