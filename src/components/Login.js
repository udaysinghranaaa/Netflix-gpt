import React from 'react';
import Header from './Header';

const Login = () => {
  const backgroundStyle = {
    backgroundImage: 'url("https://wallpapers.com/images/hd/netflix-background-gs7hjuwvv2g0e9fj.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '100vh',
    color: 'white',
  };

  return (
    <div style={backgroundStyle}>
      <Header />
      <div style={{ padding: '20px' }}>
        <h2>Login Page</h2>
      </div>
      <form>
        
      </form>
    </div>
  );
};

export default Login;