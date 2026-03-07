

// OBJECT BINDING

const Seventhcomponent = ()=>{

     // Variables enables us to create dynamic websites. - The content of the websites will be changing dynamically/ automatically overtime.

     // Below we declare some variables. Note: variables are usually declared just before the return statement in Reactjs.

     let name = "Aisha"
     let age = 23;
     let message = "I love programming"

     return(

          <div className="Seventhcomponent">

               <h1>Welcome to my seventhcomponent</h1>
               {/* Below we bind the variables.We use variables names that had been declared before. */}
               <h5>My name is:{name}</h5>
               <h5>My age is:{age}</h5>
               <h5>And {message}</h5>


          </div>
     )
}

export default Seventhcomponent