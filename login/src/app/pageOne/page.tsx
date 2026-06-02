'use client'

import { useRouter } from 'next/navigation'


import React from 'react'





const PageOne = () => {

    const  router = useRouter();

    const goToPage2 = () => router.push('/pageTwo')

  return (
    <div>
        <h1 className="">Welcome to Page 1</h1>
        <button onClick={goToPage2}>Go To Page 2</button>
    </div>
  )
}

export default PageOne