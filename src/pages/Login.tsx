import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { URL } from "../config/interface";


const Login = () => {
    const navigate = useNavigate();
    const [eye, setEye] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    const submitData = {email: email, password: password};

    const handleSignup = async()=>{
        if(email==='' || password==='' ) {
            toast.error('Fill in all the fields');
        }else if(password.length < 8) {
            toast.error('Password must be at least 8 characters')
        }else{
            try {
                await axios.post(`${URL}/auth/login`, submitData)
                .then((response)=>{
                    localStorage.setItem('liveChatToken', response.data.accessToken);
                    toast.success('Login successful');
                    navigate('/chatroom');
                })
            } catch (error) {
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
            <div className="welcome-box">
                <h2>Welcome to Live Chat</h2>

                <p>Enter your details to register.</p>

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

                <button className="join-chat" onClick={handleSignup}>
                    Sign up
                </button>

                <p id="alternative-link">Already registered? <Link to={'/login'} id="login-link"> Login </Link> </p>
            </div>
        </div>
    </>
  )
}

export default Login;