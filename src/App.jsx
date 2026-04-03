import { useState } from 'react'
import './App.css'
import User from './User.jsx'

function App() {
  
let users = [
  {
    name:"alice",
    image:"https://htmlstream.com/preview/unify-v2.6/assets/img-temp/400x450/img5.jpg",
    role:"admin",
    email:"name@gmail.com"
  }, 
  {
    name:"bob",
    image :"https://www.bnl.gov/today/body_pics/2017/06/StephanHruszkewycz-hr.jpg",
    role:"admin",
    email:'bob@gmail.com'
  },
  {
    name:"charlie",
    image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnS1o3mO3S_Nkfw1WAGaRJ6KaOGgODpfoOsA&s",
    role:"admin",
    email:'charlie@gmail.com'
  }

]
const [show,setShow] = useState(true)

function showUsers(){
  setShow(true)
}
function hideUsers(){
  setShow(false)
}

  return (
    <div className="App">
        {/* <select className="max-w-40" name="day_of_the_week">
        <option>show</option>
        <option>hide</option>
  
      </select> */}
      <div className='buttons'>  
        <button onClick={showUsers}>Show</button>
      <button onClick={hideUsers}>hide</button>
      </div>
    
{show==true ?   <div className="cards">

   {users.map((user,index) => <User key={index} name={user.name} image={user.image} role={user.role} email={user.email}></User>)  }
   


    </div>: <div className='no-users'>No users to show</div>}
      
    </div>
  )
}

export default App
