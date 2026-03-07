import logo from './logo.svg';
import './App.css';
import Firstcomponent from './components/Firstcomponent';
import Secondcomponent from './components/Secondcomponent';
import Thirdcomponent from './components/Thirdcomponent';
import Fourthcomponent from './components/Fourthcomponent';
import Fifthcomponent from './components/Fifthcomponent';
import Sixthcomponent from './components/Sixthcomponent';
import Seventhcomponent from './components/Seventhcomponent';
import Eighthcomponent from './components/Eighthcomponent';
import Ninthcomponent from './components/Ninthcomponent';
import Tenthcomponent from './components/Tenthcomponent';

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Notfound from './components/Notfound';

function App() {
  return (
    <Router>
      <div className="App">

        <nav>
          <Link to = "/first" className='navlinks'>first</Link>

          <Link to = "/sixth" className='navlinks'>second</Link>


          <Link to = "/fourth" className='navlinks'>About</Link>

          <Link to = "/sixth" className='navlinks'>Help</Link>

          <Link to = "/fifth" className='navlinks'>ContactUs</Link>

          <Link to = "/seventh" className='navlinks'>Object</Link>
        </nav>
      <header className="App-header">
        <h1>Welcome to learning react</h1>
        <h2>React is fun</h2>


        
      </header>
      {/* {Below we render/display/show our components} */}

      <Routes>

        <Route path="/first" element= {<Firstcomponent/>}/>

        <Route path = "/second" element= {<Secondcomponent/>}/>

        <Route path = "/third" element = {<Thirdcomponent/>}/>

        <Route path = "/fourth" element = {<Fourthcomponent/>}/>

        <Route path = "/fifth" element = {<Fifthcomponent/>}/>

        <Route path = "/sixth" element = {<Sixthcomponent/>}/>

        <Route path = "/seventh" element = {<Seventhcomponent/>}/>

        <Route path = "*" element = {<Notfound/>}/>

      </Routes>

        
    </div>
    </Router>
  );
}

export default App;

// jsx code

// App.js is the route component
