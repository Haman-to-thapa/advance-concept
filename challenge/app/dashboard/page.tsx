import Link from 'next/link'
import React from 'react'

const Dashboard = () => {
  return (
    <div>
      <h1 className="">Dashboard</h1>
      <nav>
        <ul>
          <li>
            <Link href='/'>Home</Link>
             <Link href='/dashboard/settings'>Profile</Link>
            <Link href='/dashboard/profile'>Settings</Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Dashboard