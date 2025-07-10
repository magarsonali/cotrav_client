import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import IconMail from '../components/Icon/IconMail';
import IconLockDots from '../components/Icon/IconLockDots';
import IconInstagram from '../components/Icon/IconInstagram';
import IconFacebookCircle from '../components/Icon/IconFacebookCircle';
import IconTwitter from '../components/Icon/IconTwitter';
import IconGoogle from '../components/Icon/IconGoogle';
import { API_BASE_URL } from './API';
interface InputState {
    username: string;
}
const Forgot = () => {

    const [error, setError] = useState('');
    const [selectedRole, setSelectedRole] = useState('');
    const navigate = useNavigate();

    const location = useLocation();
    const [message, setMessage] = useState('');
    const [message2, setMessage2] = useState('');
    const [fadeOut, setFadeOut] = useState(false);
const base_url = window.location.origin;
// console.log(base_url)
    useEffect(() => {
        if (location.state?.message) {
            setMessage(location.state.message);
            const fadeTimer = setTimeout(() => {
                setFadeOut(true);
                const removeMessageTimer = setTimeout(() => {
                    setMessage('');
                    setFadeOut(false);
                    navigate(location.pathname, { replace: true, state: {} });
                }, 1000);
                return () => clearTimeout(removeMessageTimer);
            }, 5000);
            return () => clearTimeout(fadeTimer);
        }
    }, [location.state, navigate]);

    useEffect(() => {
        if (location.state?.message2) {
            setMessage2(location.state.message2);
            const fadeTimer = setTimeout(() => {
                setFadeOut(true);
                const removeMessageTimer = setTimeout(() => {
                    setMessage2('');
                    setFadeOut(false);
                    navigate(location.pathname, { replace: true, state: {} });
                }, 1000);
                return () => clearTimeout(removeMessageTimer);
            }, 5000);
            return () => clearTimeout(fadeTimer);
        }
    }, [location.state, navigate]);
    const [InputValues, setInputValues] = useState<InputState>({
        username: '',
    });

    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    const handleEvent = async (e: any) => {
        setSelectedRole(e);
        // /console.log(e);
        localStorage.setItem('userRole', e);
    };


    const handleLogin = async (event: any) => {
        event.preventDefault();

        try {
            const successMessage = `Mail Sent Successfully to ${InputValues.username}`;
            const formData = new URLSearchParams();
            formData.append('email', InputValues.username);
            formData.append('link',`${base_url}/ResetPassword`);
            // console.log(formData.toString())
            const response = await fetch(`${API_BASE_URL}/employee/forgotPasswordLink `, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });
            const data = await response.json();
            console.log(data)
            if (response.ok && data.success === '1') {
                const  Forgetpasswordmessage= 'Mail send successfully ';
                navigate('/login', { state: { Forgetpasswordmessage } });
            } 
            if(data.success === '0'){
                console.log(data.error)
                setError(data.error);
            }

        } catch (error) {
            // console.error('Error cancelling booking:', error);
        }
    };
    return (
        <div>


            <div className="relative flex min-h-screen items-center justify-center  bg-cover bg-center bg-no-repeat dark:bg-[#060818] sm:px-16">

                <div className="relative flex w-full max-w-[1502px] flex-col justify-between overflow-hidden rounded-md bg-white/60 backdrop-blur-lg dark:bg-black/50 lg:min-h-[758px] lg:flex-row lg:gap-10 xl:gap-0">
                    <div
                        className="relative hidden w-full items-center justify-center  p-5 lg:inline-flex lg:max-w-[835px] xl:-ms-28 ltr:xl:skew-x-[14deg] rtl:xl:skew-x-[-14deg] "
                        style={{ backgroundColor: '#e3ebfa' }}
                    >
                        <div className="absolute inset-y-0 w-8 from-primary/10 via-transparent to-transparent ltr:-right-10 ltr:bg-gradient-to-r rtl:-left-10 rtl:bg-gradient-to-l xl:w-16 ltr:xl:-right-20 rtl:xl:-left-20"></div>

                        <div className="ltr:xl:-skew-x-[14deg] rtl:xl:skew-x-[14deg]">
                            <div>
                                <Link to="/" className="w-48 block lg:w-72 ms-10 " style={{ marginTop: '-50%' }}>
                                    <img src="/assets/images/taxivaxi_logo.svg" alt="Logo" className="w-full" />
                                </Link>
                                <div className=" hidden w-full max-w-[430px] lg:block item-center ">
                                    <img src="/assets/images/auth/signin.svg" alt="Cover Image" className="w-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative flex w-full flex-col items-center justify-center gap-6 px-4 forget-pb-16 pt-6 sm:px-6 lg:max-w-[667px]">
                        <div className="w-full max-w-[440px] lg:mt-16">
                            <div className="mb-10">
                                <h1 className="text-xs font-extrabold !leading-snug  md:text-3xl" style={{ color: '#785eff' }}>
                                    FORGOT PASSWORD
                                </h1>
                                <p className="text-base text-xs font-bold leading-normal text-white-dark ">Please enter your Email ID and we'll send you a link to Reset your Password</p>
                            </div>
                            <form className="space-y-5 dark:text-white">
                                <div>
                                    <label htmlFor="Email" className="text-sm">
                                        Email
                                    </label>
                                    <div className="relative text-white-dark">
                                        <input
                                            id="Email"
                                            type="email"
                                            placeholder="Enter Email"
                                            className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                            value={InputValues.username}
                                            onChange={(e) => handleInputChange('username', e.target.value)}
                                        />
                                        <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                            <IconMail fill={true} />
                                        </span>
                                    </div>
                                </div>




                                {message2 && (
                                    <div className={`flex items-center p-3.5 rounded text-danger bg-danger-light dark:bg-danger-dark-light ${fadeOut ? 'fade-out' : ''}`} role="alert">
                                        {message2}
                                    </div>
                                )}
                                <div>{error}</div>
                                <button
                                    type="submit"
                                    className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]"
                                    onClick={handleLogin}
                                >
                                    Send Mail
                                </button>


                            </form>


                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Forgot;
