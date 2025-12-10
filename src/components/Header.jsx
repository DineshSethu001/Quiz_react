import React from 'react'
import logo from '../assets/React.png'

const Header = () => {
  return (
    <header className="flex items-center justify-center gap-3 mb-6">
      <img src={logo} alt="" className="w-16 drop-shadow-md" />
      <h1 className="text-3xl font-bold tracking-tight drop-shadow">
        <span className='text-sky-400'>T</span>he {" "}
        <span className='text-sky-400'>R</span>eact{" "}
        <span className='text-sky-400'>Q</span>uiz</h1>
    </header>
  );
};

export default Header;
