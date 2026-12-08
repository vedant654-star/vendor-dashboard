import Home from './Home';
import Signup from './components/Signup';

function App() {
  const signupPath = window.location.pathname.replace(/\/+$/, '');
  const isSignupPage = signupPath === '/signup' || signupPath === '/sign-up';

  return (
    <div className={`App${isSignupPage ? ' App--signup' : ''}`}>
      {isSignupPage ? <Signup /> : <Home />}
    </div>
  );
}

export default App;