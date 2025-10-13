import React from 'react';
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { useSelector } from 'react-redux';

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        navigate('/');
      })
      .catch((error) => {
        console.error('Sign out error:', error);
        navigate('/error');
      });
  };

  return (
    <div style={styles.header}>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Netflix Logo"
        style={styles.logo}
      />
      {user && (
        <button onClick={handleSignOut} style={styles.signOutBtn}>
          <img
            src={
              user.photoURL ||
              'https://www.freeiconspng.com/uploads/sign-out-logout-icon-0.png'
            }
            alt="User Icon"
            style={styles.icon}
          />
          Sign Out
        </button>
      )}
    </div>
  );
};

const styles = {
  header: {
    padding: '20px',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    width: '150px',
    height: 'auto',
  },
  signOutBtn: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'transparent',
    border: 'none',
    color: 'white',
    fontSize: '16px',
    cursor: 'pointer',
  },
  icon: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    marginRight: '8px',
    objectFit: 'cover',
  },
};

export default Header;