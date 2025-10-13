import React, { useState, useRef } from 'react';
import Header from './Header';
import { cheakValidData } from '../utils/validate';
import { auth } from '../utils/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  const email = useRef(null);
  const password = useRef(null);
  const fullName = useRef(null); // ✅ Added ref for name input

  const handleButtonClick = () => {
    const emailValue = email.current.value;
    const passwordValue = password.current.value;

    const message = cheakValidData(emailValue, passwordValue);
    setErrorMessage(message);

    if (message) return;

    if (!isSignInForm) {
      // Sign Up flow
      createUserWithEmailAndPassword(auth, emailValue, passwordValue)
        .then((userCredential) => {
          const user = userCredential.user;

          // ✅ Update profile with name and photo
          updateProfile(user, {
            displayName: fullName.current.value,
            photoURL: 'https://example.com/jane-q-user/profile.jpg',
          })
            .then(() => {
              console.log('Profile updated');
              navigate('/browse');
            })
            .catch((error) => {
              setErrorMessage(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMsg = error.message;
          setErrorMessage(`${errorCode} - ${errorMsg}`);
        });
    } else {
      // Sign In flow
      signInWithEmailAndPassword(auth, emailValue, passwordValue)
        .then((userCredential) => {
          const user = userCredential.user;
          console.log('User signed in:', user);
          navigate('/browse');
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMsg = error.message;
          setErrorMessage(`${errorCode} - ${errorMsg}`);
        });
    }
  };

  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
    setErrorMessage(null);
  };

  const backgroundStyle = {
    backgroundImage:
      'url("https://wallpapers.com/images/hd/netflix-background-gs7hjuwvv2g0e9fj.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '100vh',
    color: 'white',
  };

  return (
    <div style={backgroundStyle} className="flex flex-col min-h-screen overflow-auto">
      <Header />
      <div className="flex-grow flex items-center justify-center">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-11/12 sm:w-3/12 p-12 bg-black text-white bg-opacity-80 rounded-lg"
        >
          <h1 className="font-bold text-3xl py-4">
            {isSignInForm ? 'Sign In' : 'Sign Up'}
          </h1>

          {!isSignInForm && (
            <input
              ref={fullName}
              type="text"
              placeholder="Full Name"
              className="p-4 my-4 w-full bg-gray-700"
            />
          )}

          <input
            ref={email}
            type="text"
            placeholder="Email Address"
            className="p-4 my-4 w-full bg-gray-700"
          />

          <input
            ref={password}
            type="password"
            placeholder="Password"
            className="p-4 my-4 w-full bg-gray-700"
          />

          {errorMessage && (
            <p className="text-red-500 font-bold text-lg py-2">{errorMessage}</p>
          )}

          <button
            className="p-4 my-4 bg-red-700 w-full rounded-lg"
            onClick={handleButtonClick}
          >
            {isSignInForm ? 'Sign In' : 'Sign Up'}
          </button>

          <p className="py-4 cursor-pointer text-center" onClick={toggleSignInForm}>
            {isSignInForm
              ? 'New to Netflix? Sign Up Now'
              : 'Already Registered? Sign In Now'}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;