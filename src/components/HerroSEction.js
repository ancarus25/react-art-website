import React from 'react';
import '../App.css';
import { Button } from './Button';
import './HerroSection.css';

function HerroSEction() {
  return (
    <div className='hero-container'>
      
      <h1>EXPLORE THE WORLD OF DIGITAL ART</h1>
      <p>What are you waiting for?</p>
      <div className='hero-btns'>
        <Button
          className='btns'
          buttonStyle='btn--outline'
          buttonSize='btn--large'
        >
          GET STARTED
        </Button>
        <Button
          className='btns'
          buttonStyle='btn--primary'
          buttonSize='btn--large'
          onClick={console.log('hey')}
        >
          Sign Up <i className='far fa-play-circle' />
        </Button>
      </div>
    </div>
  );
}

export default HerroSEction;