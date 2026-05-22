import './App.css';
import React, { Component } from "react";
import ImageScroller from "./ImageScroller";
import { BASEURL, callApi } from './api';

class App extends Component {
  constructor() {
    super();
    this.state = {
      signedInUser: sessionStorage.getItem("username") || ""
    };

    this.userRegistration = this.userRegistration.bind(this);
    this.forgotPassword = this.forgotPassword.bind(this);
    this.signin = this.signin.bind(this);
  }

  images = [
    "/Download1.jpeg",
    "/Food1.jpg",
    "/Foodimage.jpg",
    "/Foodimage1.jpg",
    "/Foodimage2.jpg",
  ];

  show = () => {
    alert("Please sign in to search for recipes🍽.");
  };

  showSignin = () => {
    let popup = document.getElementById("popup");
    let signin = document.getElementById("signin");
    let signup = document.getElementById("signup");
    let popupHeader = document.getElementById("popupHeader");

    popupHeader.innerHTML = "Login";
    signup.style.display = "none";
    signin.style.display = "block";
    popup.style.display = "block";
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
  };

  showSignup = () => {
    let popup = document.getElementById("popup");
    let signin = document.getElementById("signin");
    let signup = document.getElementById("signup");
    let popupHeader = document.getElementById("popupHeader");

    popupHeader.innerHTML = "Create new Account";
    signup.style.display = "block";
    signin.style.display = "none";
    popup.style.display = "block";
  };

  closeSignin = (event) => {
    if (event.target.id === "popup") {
      let popup = document.getElementById("popup");
      popup.style.display = "none";
    }
  };

  userRegistration() {
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("signuppassword").value.trim();
    const confirmpassword = document.getElementById("confirmpassword").value.trim();

    if (!fullname || !email || !password || !confirmpassword) {
      alert("All fields are required!");
      return;
    }

    if (password !== confirmpassword) {
      alert("Passwords do not match!");
      return;
    }

    const data = JSON.stringify({ fullname, email, password });
    callApi("POST", BASEURL + "users/signup", data, this.getResponse);
  }

  getResponse = (res) => {
    const [code, message] = res.split("::");
    alert(message);
    if (code === "200") {
      document.getElementById("signup").style.display = "none";
      document.getElementById("signin").style.display = "block";
    }
  }

  forgotPassword() {
    const username = document.getElementById("username").value.trim();
    if (!username) {
      alert("Email is required!");
      return;
    }
    callApi("GET", BASEURL + "users/forgotpassword/" + username, "", this.forgotPasswordResponse);
  }

  forgotPasswordResponse = (res) => {
    const [code, message] = res.split("::");
    const responseDiv = document.getElementById("responseDiv");
    responseDiv.innerHTML = `<br/><br/><label style='color:${code==="200"?"blue":"red"}'>${message}</label>`;
  }

  signin() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const responseDiv = document.getElementById("responseDiv");

    responseDiv.innerHTML = "";

    if (!username || !password) {
      alert("Email and Password are required!");
      return;
    }

    const data = JSON.stringify({ email: username, password });
    callApi("POST", BASEURL + "users/signin", data, this.signinResponse);
  }

  signinResponse = (res) => {
    const [code, message] = res.split("::");
    const responseDiv = document.getElementById("responseDiv");

    if (code === "200") {
      // Save email/session before redirecting
      sessionStorage.setItem("username", document.getElementById("username").value.trim());
      sessionStorage.setItem("authToken", message); // JWT token
      this.setState({ signedInUser: document.getElementById("username").value.trim() });
      window.location.href = "/dashboard"; // redirect to dashboard
    } else {
      responseDiv.innerHTML = `<br/><br/><label style="color:red">${message}</label>`;
    }
  }

  render() {
    return (
      <div id="container">
        <div id="popup" onClick={this.closeSignin}>
          <div id="popupWindow">
            <div id="popupHeader">Login</div>
            <div id="signin">
              <label className="usernameLabel">Email*</label>
              <input type="text" id="username" />
              <label className="passwordLabel">Password*</label>
              <input type="password" id="password" />
              <div className="forgotpassword">
                Forgot <label onClick={this.forgotPassword}>Password?</label>
              </div>
              <button className="signinButton" onClick={this.signin}>Sign In</button>
              <div className="div1" id='responseDiv'></div>
              <div className="div2">
                Don't have an account? <label onClick={this.showSignup}>SIGN UP NOW</label>
              </div>
            </div>
            <div id='signup'>
              <label>Full Name*</label>
              <input type='text' id='fullname' />
              <label>Email*</label>
              <input type='text' id='email' />
              <label>Password*</label>
              <input type='password' id='signuppassword' />
              <label>Confirm Password*</label>
              <input type='password' id='confirmpassword' />
              <button onClick={this.userRegistration}>Register</button>
              <div>Already have an account? <span onClick={this.showSignin}>SIGN IN</span></div>
            </div>
          </div>
        </div>

        <div id="header">
          <img className="logo" src="/logo.png" alt="" />
          <div className="glow">Food Recipe</div>
          {this.state.signedInUser ? (
            <div className="signedinUser">
              <img className="signinIcon" src="/user1.jpg" alt="" />
              <label className="signinText">{this.state.signedInUser}</label>
            </div>
          ) : (
            <>
              <img className="signinIcon" src="/user1.jpg" alt="" onClick={this.showSignin} />
              <label className="signinText" onClick={this.showSignin}>Sign In</label>
            </>
          )}
        </div>

        <div id="content">
          <div className="text1">INDIA'S #1 FOOD RECIPE APP</div>
          <div className="text2">Welcome To Food Recipe<span className='msa'> App! 🍽</span> </div>
          <div className="text3">
            Discover, save, and share delicious recipes with<span className='msa'> a community of food lovers.</span>
          </div>
          <div className="searchBar">
            <input type="text" className="searchText" placeholder='Search by "recipes"' />
            <input type="text" className="searchLocation" placeholder='Search by "location"' />
            <button className="searchButton" onClick={this.show}>Search Recipes</button>
          </div>
        </div>

        <div id='pageconti'>
          <div className="flex justify-center items-center h-screen bg-gray-200">
            <ImageScroller images={this.images} speed="10s" />
          </div>
          <label className="copyrightText">Copyright @ 2025. All rights reserved.</label>
        </div>
      </div>
    );
  }
}

export default App;
