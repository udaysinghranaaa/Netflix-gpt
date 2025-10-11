import React from 'react';

const Header = () => {
  return (
    <div style={styles.header} z-10>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Netflix Logo"
        style={styles.logo}
      />
    </div>
  );
};

const styles = {
  header: {
    padding: '20px',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
  },
  logo: {
    width: '150px',
    height: 'auto',
  },
};

export default Header;