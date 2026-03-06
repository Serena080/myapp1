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

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to learning react</h1>
        <h2>React is fun</h2>


        
      </header>
      {/* {Below we render/display/show our components} */}

        <Firstcomponent/>
        <Secondcomponent/>
        <Thirdcomponent/>
        <Fourthcomponent/>
        <Fifthcomponent/>
        <Sixthcomponent/>
        <Seventhcomponent/>
        <Eighthcomponent/>
        <Ninthcomponent/>
        <Tenthcomponent/>
    </div>
  );
}

export default App;

// jsx code

// App.js is the route component
