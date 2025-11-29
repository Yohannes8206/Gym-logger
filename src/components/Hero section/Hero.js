import React from 'react'
import './Hero.css'


function Hero() {
  return (
    <div className='Hero-section'>
        <h1 className='main-text'>Track Your Lifts.<br /> Build Your Strength.</h1>
        <h3 className='sub-text'>A simple and powerful workout logger to help you stay organizedM<br /> Trusted by over 3 million users worldwide</h3>
        <div className='Download'>
            <div className='Google-play'>
                <img src='./Google play logo.png'></img>
            </div>
            <div className='App-store'>
                <img src='./App-store-logo.png'></img> 
            </div>
        </div>
        <div>
            <button input="Sign Up" type='text' >Sign Up</button>
        </div>
        
        <div>
            <button input="Sign Up" type='text' >Login</button>
        </div>
        
        
    </div>
  )
}

export default Hero
