'use client'

import { useRouter } from 'next/navigation'
import React from 'react'

const PageTwo = () => {

    const router = useRouter()


  return (
    <div>
        <h1>Welcome To Page 2</h1>
        <p>you re now on page 2</p>
        <br />
        <button onClick={() => router.back()}>Back</button>
    </div>
  )
}

export default PageTwo