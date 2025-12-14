export function PostComponent({userName, description, duration, profilePhoto}) {


  return (
    <div style={{width: '100%', display: 'flex', justifyContent: 'center'}}>
    <div style={{borderRadius: '12px', border: '1px solid black', width: '400px', height: '200px', backgroundColor: 'white', padding: '12px'}}>
      
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9RjBmJB4kzbJjT4B22wxRLltRW6p2TRu1dZ6y5lMTmeveuH309GYBPX6LzUrE6Y0pTMw9y-CD0HZ8ejAdYzqfTz2N4otU0Rx12OcY9Q&s=10" style={{width: '40px', height: '40px', borderRadius: '32px'}} />
      <img
        src={ profilePhoto }
      />
      <h1>{userName}</h1>
      <p>{ description }</p>
      <span>{ duration }</span>
      <img src="https://media.istockphoto.com/id/1175043035/vector/clock-vector-isolated-illustration.jpg?s=612x612&w=0&k=20&c=vVry7g-8rt5XavARfu-NQeP9yJtv9gGWJP8f6IxunP4=" style={{width: '20px', height: '20px'}} />
    </div>
    </div>  
  )
  
}