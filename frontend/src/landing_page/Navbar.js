import React from "react";

function Navbar() {
  return (
    <nav class="navbar border-bottom navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid ps-5 ms-5">
        <a class="navbar-brand ps-5 ms-5" href="#">
          <img width={"21%"} src="media\logo.svg" />
        </a>

        <div class="collapse navbar-collapse " id="navbarSupportedContent">
          <ul class="navbar-nav   me-auto mb-2 mb-lg-0">
            <li class="nav-item ">
              <a class="nav-link " aria-current="page" href="">
                Signup
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">
                About
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link " aria-current="page" href="">
                Products
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">
                Pricing
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link " aria-current="page" href="">
                Support
              </a>
            </li>
         
          </ul>
          <form class="d-flex" role="search"></form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
