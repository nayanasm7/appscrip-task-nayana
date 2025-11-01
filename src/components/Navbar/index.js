import React from 'react';
import './index.css'

const Navbar = () => {
  return (
     <nav class="nav-conatiner"> 
     <div class="navbar">
     <h1 class="heading"> LOGO</h1>
        <div class="items"> 
              <ul class="nav-list-items">
                <li class="nav-item">SHOP</li>
                 <li class="nav-item">SKILLS</li>
                  <li class="nav-item">STORIES</li>
                <li class="nav-item">ABOUT</li>
                <li class="nav-item">CONTACT US</li>
               </ul> 
          </div>
</div>
        </nav>
  );
};

export default Navbar;