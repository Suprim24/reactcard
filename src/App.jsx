import React from 'react'
import Nav from './Components/Nav'
import Head from './Components/Head'
import Card from './Components/Card'


const App = () => {
  const teamMembers = [
  {
    photo: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
    name: "Alex Johnson",
    post: "Frontend Developer",
    location: "San Francisco, USA"
  },
  {
    photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZmVtYWxlJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
    name: "Sofia Martinez",
    post: "UI/UX Designer",
    location: "Barcelona, Spain"
  },
  {
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    name: "Daniel Kim",
    post: "Backend Engineer",
    location: "Seoul, South Korea"
  }
];

  return (
    <div>
      <Nav/>
      <Head/>
      <div className="bg">
   {teamMembers.map((e,idx)=>{
    return <Card key={idx} photo={e.photo} name={e.name} post={e.post} location={e.location} />
   })}
      </div>
    </div>
  )
}

export default App