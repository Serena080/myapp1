// Create a Sixthcomponent.jsx. Inside of it, have the useState with the initial value of weight being 50Kgs, have a button to update the weight to 55kgs when the button is clicked. Render the component on App.js.

import { useState } from "react";




const Tenthcomponent = ()=>{

     const [weight,setWeight]= useState(50)

     

     return(

          

          <div className="Tenthcomponent">
                {/*  Below bind our value for number */}

                <h2>Welcome to the tenth component</h2>
                <h2>The current weight of the person is:{weight}</h2>


                 {/* Call the setWeight function to update the weight after click effect */}

               <button onClick={ () => setWeight(55)}>Click to update the weight</button>




          </div>
     )
}

export default Tenthcomponent;