import React from 'react'

const Project = async ({params} : {params : {all : string}}) => {
  
  const {all} = await params;

  console.log('......',all)
  
    return (
    <div className="">
        <h1 className="">Project {all}</h1>
        <br />
        All Routes {all.map(p => (
            <li key={p.id}>
                {p}
            </li>
        ))}
    </div>
  )
}

export default Project