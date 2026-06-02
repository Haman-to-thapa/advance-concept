'use client'

import PageOne from "./pageOne/page"

// import { useRouter } from 'next/navigation'
// import React from 'react'

const Home = () => {

  // const router = useRouter();

  // const navigate = (page : string) => {
  //   router.push(`${page}`)
  // }

  return (
   <div className="">

    {/* <button onClick={() => navigate('login')}>GO TO The Login Page</button> */}
    <PageOne/>
   </div>
  )
}

export default Home