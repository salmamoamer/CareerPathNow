import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./login.css";
import facbook from "../assets/facebook.png";
import google from "../assets/google.png";
import twiter from "../assets/twitter.png";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const usernameRegex = /^[A-Za-z]+$/;
    const passwordRegex = /^[A-Za-z0-9]{9}$/;

    if (!usernameRegex.test(username)) {
      setError("Username must contain only letters and no spaces.");
      return;
    }
    if (!passwordRegex.test(password)) {
      setError("Password must be exactly 9 characters (letters and numbers).");
      return;
    }
    setError("");
    navigate("/");
  };

  return (
    <div className='login col-12 '>
      <div className='log-page  d-flex flex-column justify-content-evenly align-items-center'>
        <div className='left text-center gap-2'>
          <h4 className='text-danger pt-3'> </h4>
          <div className='right bg-white' style={{ width: '650px', height: '650px' }}>
            <h1 className='d-flex justify-content-center '>Log In</h1>
            <div className='d-flex justify-content-center'>
              <a href="#"> Enter your data</a>
            </div>
            <form className='d-flex flex-column p-5' onSubmit={handleSubmit}>
              <label htmlFor="username" className='fs-3 align-self-start'>Username </label>
              <input className='border border-3' type="text" placeholder='Enter Your Username' style={{ height: '50px' }} value={username} onChange={(e) => setUsername(e.target.value)} />
              
              <label htmlFor="password" className='fs-3 align-self-start'>Password </label>
              <input className='border border-3' type="password" placeholder='Enter Your Password' style={{ height: '50px' }} value={password} onChange={(e) => setPassword(e.target.value)} />
              
              {error && <p className='text-danger'>{error}</p>}
              
              <div className='checked pt-3'>
                <input type="checkbox" />
                <label htmlFor="">Keep me signed in</label>
              </div>
              <button className='btn btn-dark mt-4' style={{ height: '50px' }}>Login</button>
            </form>
            <div className='d-flex align-item-center '>
              <hr className='flex-grow-1' />
              <span className='text-center'>or sign in with</span>
              <hr className='flex-grow-1' />
            </div>
            <div className='d-flex justify-content-center gap-4'>
              <button className='btn btn-outline-primary'>
                <div className='d-flex justify-content-center align-items-center'>
                  <img src={facbook} style={{ width: '20px', height: '20px' }} />
                  Facebook
                </div>
              </button>
              <button className='btn btn-outline-danger'>
                <div className='d-flex justify-content-center align-items-center'>
                  <img src={google} style={{ width: '20px', height: '20px' }} />
                  Google
                </div>
              </button>
              <button className='btn btn-outline-info'>
                <div className='d-flex justify-content-center align-items-center'>
                  <img src={twiter} style={{ width: '20px', height: '20px' }} />
                  Twitter
                </div>
              </button>
            </div>
            <p className='d-flex justify-content-center align-items-center gap-2'>Need to find <a href="#">your username</a> or <a href="#">your password</a>?</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
