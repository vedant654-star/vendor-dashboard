import Home from './Home';
import Login from './components/Login';
import Signup from './components/Signup';

function App() {
  const signupPath = window.location.pathname.replace(/\/+$/, '');
  const isSignupPage = signupPath === '/signup' || signupPath === '/sign-up';
  const isLoginPage = signupPath === '/login';
  const authPageClass = isSignupPage ? 'App--signup' : isLoginPage ? 'App--login' : '';

  return (
    <div className={`App ${authPageClass}`}>
      {isSignupPage ? <Signup /> : isLoginPage ? <Login /> : <Home />}
    </div>
  );
}

export default App;