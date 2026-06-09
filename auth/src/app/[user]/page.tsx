import React from 'react'

const User = async ({param} :{param: {user:string}}) => {
    console.log(param)
  return (
    <div>User</div>
  )
}

export default User