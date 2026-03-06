import { useState } from "react"

const Ninthcomponent = ()=> {

     // The useState hook enamles us to craete dynamic websites whereby it usually has the  start/ initial state that get shown whaen some effects happen on the websites 

     const [number,setNumber]= useState(10)
     return(

          <div className="Ninthcomponent">
               {/*  Below bind our value for number */}

               <h1>Welcome to the ninth component</h1>
               <h2>The current number is:{number}</h2>

               {/* Call the setNumber function to update the number after click effect */}

               <button onClick={ () => setNumber(20)}>Click to update the number</button>


          </div>
     )
}

export default Ninthcomponent;





// Research on routing in Reactjs.