import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { URL } from "../config/interface";
import { LuEye } from "react-icons/lu";
import { LuEyeOff } from "react-icons/lu";


const Login = () => {
    const navigate = useNavigate();
    const [eye, setEye] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    const submitData = {email: email, password: password};

    const handleLogin = async()=>{
        if(email==='' || password==='' ) {
            toast.error('Fill in all the fields');
        }else if(password.length < 8) {
            toast.error('Password must be at least 8 characters')
        }else{
            try {
                await axios.post(`${URL}/api/auth/login`, submitData)
                .then((response)=>{
                    console.log(response.data);
                    localStorage.setItem('liveChatToken', response.data.accessToken);
                    toast.success('Login successful');
                    navigate('/chatroom');
                })
            } catch (error) {
                console.log(error)
                if(axios.isAxiosError(error)) {
                    toast.error(error.response?.data.message || "Network error");
                }else{
                    toast.error('An unexpected error occurred');
                }
            }
        }
    };

  return (
    <>
        <div className="onboarding-page-wrap">
            <div className="welcome-box" style={{height:'420px'}}>
                <h2>Welcome to Live Chat</h2>

                <p>Enter your details to join the chat.</p>

                <div className="input-wrappper">
                    <label htmlFor="email-input">Email</label>
                    <input id="email-input" type="text" 
                    value={email} onChange={(e)=> setEmail(e.target.value)}/>
                </div>

                <div className="input-wrappper">
                    <label htmlFor="password-input">Password</label>
                    <input id="password-input" type={eye? 'text':'password'} 
                    value={password} onChange={(e)=> setPassword(e.target.value)}/>
                    {
                        eye? <LuEye id="eye" onClick={()=> setEye(false)}/> 
                        : 
                        <LuEyeOff id="eye" onClick={()=> setEye(true)}/>
                    }
                </div>

                <button className="join-chat" onClick={handleLogin}>
                    Login
                </button>

                <p id="alternative-link">Already registered? <Link to={'/'} id="login-link"> signup </Link> </p>
            </div>
        </div>
    </>
  )
}

export default Login;