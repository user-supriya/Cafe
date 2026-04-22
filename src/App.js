import "./App.css";
import Hero from "./components/hero";
import About from "./components/about";
import Supriya from "./components/nav";
import Menu from "./components/menu";
import Signature from "./components/signature";
import Order from "./components/order";
function App() {
  return (
    <div className="App">
      <Supriya />
      <Hero/>
      <About/>
      <Menu/>
      <Signature/>
      <Order/>
      
    </div>
  );
}

export default App;
