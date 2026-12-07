import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import CaseEvaluationModal from './CaseEvaluation/CaseEvaluationModal';

const Header = () => {
  // State to manage the dropdown toggle
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Toggle the dropdown and prevent closing the mobile menu
  const handleDropdownToggle = (event) => {
    event.stopPropagation(); // Prevents the menu from closing
    setIsDropdownOpen(!isDropdownOpen);
  };

  // State to manage the visibility of the Free Case Evaluation modal
  const [showCaseEvaluation, setShowCaseEvaluation] = useState(false);

  return (
    <>
      <header id="header" className="header d-flex align-items-center fixed-top">
        <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
          <a href="/" className="logo d-flex align-items-center">
            <img src="logo-700x200.png" alt="Brad Ahn Law Logo" />
            {/* <h1 className="sitename">Brad Ahn Law</h1> */}
            {/* Your Rights, Our Priority. */}
            {/* Defending. Resolving. Winning. */}
            {/* Your Justice, Our Commitment. */}
            {/* Your Case. Our Focus. */}
          </a>
          <nav id="navmenu" className="navmenu">
            <ul>
              <li><NavLink to="/" activeclassname="active">Home</NavLink></li>
              <li><NavLink to="/about" activeclassname="active">About</NavLink></li>
              <li><NavLink to="/practice-areas" activeclassname="active">Practice Areas</NavLink></li>
              {/* <li><NavLink to="/case-studies" activeclassname="active">Case Studies</NavLink></li> */}
              <li><NavLink to="/faq" activeclassname="active">FAQ</NavLink></li>
              <li><NavLink to="/contact" activeclassname="active">Contact</NavLink></li>
              {/* <li>
                <button
                  type="button"
                  className="case-evaluation-trigger"
                  onClick={() => setShowCaseEvaluation(true)}
                >
                  Free Consultation
                </button>
              </li> */}
              {/* <li><a href="blog.html">Blog</a></li> */}
              {/* <li className="dropdown"><a href="#"><span>Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown"></i></a>
              <ul>
                <li><a href="#">Dropdown 1</a></li>
                <li className="dropdown"><a href="#"><span>Deep Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown"></i></a>
                  <ul>
                    <li><a href="#">Deep Dropdown 1</a></li>
                    <li><a href="#">Deep Dropdown 2</a></li>
                    <li><a href="#">Deep Dropdown 3</a></li>
                    <li><a href="#">Deep Dropdown 4</a></li>
                    <li><a href="#">Deep Dropdown 5</a></li>
                  </ul>
                </li>
                <li><a href="#">Dropdown 2</a></li>
                <li><a href="#">Dropdown 3</a></li>
                <li><a href="#">Dropdown 4</a></li>
              </ul>
            </li> */}
            </ul>
            <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
          </nav>
        </div>
      </header>
      <CaseEvaluationModal
        show={showCaseEvaluation}
        onHide={() => setShowCaseEvaluation(false)}
      />
    </>
  );
}

export default Header;
