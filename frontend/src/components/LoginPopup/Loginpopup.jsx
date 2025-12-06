import React, { useContext, useEffect, useState } from 'react'
import './Loginpopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Loginpopup = ({ setShowLogin }) => {

  const {setUserDetail} = useContext(StoreContext)

  const navigate=useNavigate();

  const {url, setToken, token,} = useContext(StoreContext);

  const [currState, setCurrState] = useState("Sign Up")

  const [data ,setData] = useState({
    name: "",
    email: "",
    password: "",
    role:"CUSTOMER",
  })

  const onChangeHandler = (e)=>{
    const name=e.target.name;
    const value=e.target.value;
    setData({...data,[name]:value})
  }

  const onSubmitHandler = async(e)=>{
    
    e.preventDefault();
    let newUrl =url;
    if(currState ==="Login"){
      newUrl += "/api/user/login";
    }
    else{
      newUrl += "/api/user/register";
    }

    const response =await axios.post(newUrl ,data);

    if(response.data.success){
        setToken(response.data.token);
        localStorage.setItem("token",response.data.token);
        setShowLogin(false);
        if(response.data.role==='ADMIN'){
          setUserDetail(response.data.role);
          navigate('/admin');
        }
        else if(response.data.role==='SUPER_ADMIN'){
          setUserDetail(response.data.role);
          navigate('/admin');
        }
        else{
          setUserDetail(response.data.role);
          navigate('/');
        }
    }
    else{
      alert(response.data.message);
    }

  }


  return (
    <div className='login-popup'>
      <form onSubmit={onSubmitHandler} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-input">
          {currState === "Login" ? <></> : <input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='Your name' required />}

          <input name='email'  onChange={onChangeHandler} value={data.email} type="email" placeholder='Your email' required />
          <input name='password' onChange={onChangeHandler} value={data.password} type="password" placeholder='password' required />
          {currState === "Login" ? (
            <></>
          ) : (
            <select onChange={onChangeHandler} name='role' value={data.role} className='select'  required >
              <option value="CUSTOMER">CUSTOMER</option>
              <option value="ADMIN">ADMIN</option>
              <option value="SUPER_ADMIN">SUPER_ADMIN</option>
            </select>
          )}


        </div>
        <button type='submit'>{currState === "Sign Up" ? "create account" : "Login"}</button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing , i agree to the terms of use & privacy policy.</p>
        </div>
        {currState === "Login"
          ? <p>Create a new account? <span onClick={() => setCurrState("Sign Up")}>Click here</span></p>
          : <p>Already have an account?<span onClick={() => setCurrState("Login")}>Login here</span></p>
        }
      </form>
    </div>
  )
}

export default Loginpopup