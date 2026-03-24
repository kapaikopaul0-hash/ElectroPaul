import logo from './logo.svg';
import './App.css';
import'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom';
import 'bootstrap/dist/js/bootstrap.min.js';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Getdevice from './components/Getdevice';
import Adddevice from './components/Adddevice';
import Mpesapayment from './components/Mpesapayment';
import Footer from './components/Footer';
function App() {
  return (
   <Router>
    <div className="App">
      <div className='App-header'>
        <h1 className='text-warning'><i>Welcome to Paulz Electronics Devices</i></h1>
      </div>

      {/* Linking Routes */}
      <nav>
        <Link to="/signup" className="btn btn-outline-primary ms-2">Sign up</Link>&nbsp;&nbsp;&nbsp;&nbsp;
        <Link to="/signin" className="btn btn-outline-primary ms-2">Sign in</Link>&nbsp;&nbsp;&nbsp;&nbsp;
        
        <Link to="/" className="btn btn-outline-primary ms-2">Get Device</Link>&nbsp;&nbsp;&nbsp;&nbsp;
        <Link to="/addproduct" className="btn btn-outline-primary ms-2">Add Device</Link>&nbsp;&nbsp;&nbsp;&nbsp;
      </nav>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/' element={<Getdevice/>}/>
        <Route path='/addproduct' element={<Adddevice/>}/>
        <Route path='/makepayment' element={<Mpesapayment/>}/>
      </Routes>
      <Footer/>
    </div>
    </Router>
  );
}

export default App;
