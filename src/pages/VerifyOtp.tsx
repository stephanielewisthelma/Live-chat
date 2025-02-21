import axios from 'axios';
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { URL } from '../config/interface';

const VerifyOtp = () => {
    const navigate = useNavigate();
    const [otp, setOtp] = useState('');
    const [email, setEmail] = useState('');


    useEffect(()=>{
        const getEmail = localStorage.getItem('liveChatEmail');
        if(getEmail) {
            setEmail(getEmail);
        }
    },[]);

    const submitData = {otp: otp, email: email};

    const handleVerify = async()=>{
        if(otp==='') {
            toast.error('Enter your OTP');
        }else if(otp.length !== 6) {
            toast.error('OTP must be 6 digits');
        }else{
            try {
                await axios.post(`${URL}/auth/verifyEmail`, submitData)
                .then((response)=>{
                    toast.success(response.data.message);
                    navigate('/login');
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
            <div className="welcome-box" style={{height:'320px'}}>
                <h2>OTP Verification</h2>

                <p>An OTP has been sent to your email</p>

                <div className="input-wrappper" style={{marginTop:'20px'}}>
                    <label htmlFor="otp-input">OTP</label>
                    <input id="otp-input" type="text" maxLength={6}
                    value={otp} onChange={(e)=> setOtp(e.target.value)}/>
                </div>


                <button className="join-chat" onClick={handleVerify}>
                    Verify
                </button>
            </div>
        </div>
    </>
  )
}

export default VerifyOtp;