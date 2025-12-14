

import './App.css'
import { useState } from 'react';
import { PostComponent } from './Post'

function Card() {
  const [posts, setPosts] = useState([]);



  const postComponents = posts.map(post => <PostComponent 
      userName={ post.userName }
      description={ post.description }
      duration={ post.duration }
      profilePhoto={ post.profilePhoto }

      
/> )
const addPost = () => {
  setPosts([...posts, {
    username: "Iron Man",
    description: "he is the GOAT",
    duration: '2days ago',
    profilePhoto: "https://media.istockphoto.com/id/1175043035/vector/clock-vector-isolated-illustration.jpg?s=612x612&w=0&k=20&c=vVry7g-8rt5XavARfu-NQeP9yJtv9gGWJP8f6IxunP4= style={{width: '20px', height: '20px'}}"
    
  }]
  )
}
  
  return (
    <div style={{ width: "100%", height: "100vh", margin: "0px", padding: "0px", backgroundColor: '#e8e8e8'}}>
   <div>
    <button onClick={addPost}>Add Post</button>

    { postComponents }
      
   </div>
    </div>
  )
}

export default Card

