import React from 'react'


const Card = (props) => {
  return (
    <div className='card'>
       <div className="ig">
        <img src={props.photo}alt="" />
       </div>
       <h1>{props.name}</h1>
       <h2><button>{props.post}</button></h2>
       <h2>{props.location}</h2>
    </div>
  )
}

export default Card