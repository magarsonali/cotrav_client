import React, { useState } from 'react'
import IconUser from '../components/Icon/IconUser';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import IconLock from '../components/Icon/IconLock';
import { API_BASE_URL } from './API';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

function Resetpassword() {
    const [password, setPassword] = useState('');
    const [confirmpassword, setconfirmpassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showconfirmpass, setshowconfirmpass] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    var paramsId = useParams();
    const mail: any = paramsId.encodedEmail;
    const url = window.location.href;
    const handlechange = async (event: any) => {
        event.preventDefault();
        if (!password && !confirmpassword) {
            setError('Please enter both the password.');
            return;
        } else if (!password) {
            setError('Please enter the new password.');
            return;
        } else if (!confirmpassword) {
            setError('Please enter the confirm password');
            return;
        }
        if (password !== confirmpassword) {
            setError("Passwords don't match.");
            return;
        }
        try {
            setError('');
            const successMessage = `Password changed Successfully`;
            const formData = new URLSearchParams();
            formData.append('link', mail);
            formData.append('password', password);
            formData.append('confirm_password', confirmpassword);
            const response = await fetch(`${API_BASE_URL}/employee/changePassword`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });
            const data = await response.json();
            // console.log(data)
            if (response.ok && data.success === '1') {
                const Passwordchangemessage = ' Password changed successfully ';
                navigate('/login', { state: { Passwordchangemessage } });
            }
            if (data.success === '0') {
                setError(data.error)
            }

        } catch (error) {
            console.error('Error :', error);

        }
    };

    const Shownewpassword = () => {
        setShowPassword((prevState) => !prevState);
    };
    const Showconfirmpassword = () => {
        setshowconfirmpass((prevState) => !prevState);
    };
    // console.log(mail)
    return (
        <>
            <div className="shadow-sm">
                <div className="relative bg-white flex w-full items-center px-5 py-1 dark:bg-black" style={{ height: '50px' }}>
                    <div className="horizontal-logo flex  justify-between items-center ltr:mr-2 rtl:ml-2">

                        <img
                            className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                            style={{ width: '150px', height: '50px' }}
                            src={`https://corporate.taxivaxi.com/image/taxivaxi_logo.svg`}
                            alt="logo"
                        />

                    </div>
                </div>
            </div>
            <div className="relative flex  items-center justify-center bg-cover bg-center bg-no-repeat dark:bg-[#060818] sm:px-16">
                <div style={{ height: "80vh" }} className="relative flex w-full max-w-[1502px] flex-col justify-between overflow-hidden rounded-md bg-white/60 backdrop-blur-lg dark:bg-black/50 lg:min-h-[2px] lg:flex-row lg:gap-10 xl:gap-0">
                    <div
                        className="relative hidden w-full items-center justify-center  p-5 lg:inline-flex lg:max-w-[835px] xl:-ms-28 ltr:xl:skew-x-[14deg] rtl:xl:skew-x-[-14deg] "
                        style={{ backgroundColor: '#e3ebfa' }}
                    >
                        <div className="absolute inset-y-0 w-8 from-primary/10 via-transparent to-transparent ltr:-right-10 ltr:bg-gradient-to-r rtl:-left-10 rtl:bg-gradient-to-l xl:w-16 ltr:xl:-right-20 rtl:xl:-left-20"></div>

                        <div className="ltr:xl:-skew-x-[14deg] rtl:xl:skew-x-[14deg]">
                            <div>
                                {/* <Link to="/" className="w-48 block lg:w-72 ms-10 " style={{ marginTop: '-50%' }}>
                                    <img src="/assets/images/taxivaxi_logo.svg" alt="Logo" className="w-full" />
                                </Link> */}
                                <div className="hidden w-full max-w-[430px] lg:block item-center ">
                                    <img src="/assets/images/auth/signin.svg" alt="Cover Image" className="w-full" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative flex w-full flex-col items-center justify-center gap-6 px-4 pb-10 pt-4 sm:px-6 lg:max-w-[667px]">
                        <div className="w-full max-w-[440px] lg:mt-16">
                            <div className="mb-6">
                                <h1 className="text-3xl font-extrabold uppercase !leading-snug  md:text-4xl" style={{ color: '#785eff' }}>Reset Password</h1>
                            </div>
                            <form className="space-y-5 dark:text-white">
                                <div>
                                    <label htmlFor="password" className="text-sm">
                                        New Password
                                    </label>
                                    <div className="relative text-white-dark">
                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            placeholder="Enter password"
                                            className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                        <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                            <IconLock fill={true} className='w-5 h-5' />
                                        </span>
                                        <button type="button" className="absolute end-4 top-1/2 -translate-y-1/2" onClick={Shownewpassword}>
                                            {showPassword ? <FontAwesomeIcon icon={faEye} style={{ width: '13px' }} /> : <FontAwesomeIcon icon={faEyeSlash} style={{ width: '13px' }} />}
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="password" className="text-sm">
                                        Confirm Password
                                    </label>
                                    <div className="relative text-white-dark">
                                        <input
                                            id="password"
                                            type={showconfirmpass ? 'text' : 'password'}
                                            placeholder="Enter password"
                                            className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                            value={confirmpassword}
                                            onChange={(e) => setconfirmpassword(e.target.value)}
                                        />
                                        <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                            <IconLock fill={true} className='w-5 h-5' />
                                        </span>
                                        <button type="button" className="absolute end-4 top-1/2 -translate-y-1/2" onClick={Showconfirmpassword}>
                                            {showconfirmpass ? <FontAwesomeIcon icon={faEye} style={{ width: '13px' }} /> : <FontAwesomeIcon icon={faEyeSlash} style={{ width: '13px' }} />}
                                        </button>
                                    </div>
                                </div>
                                {error && <p className="error">{error}</p>}
                                <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handlechange} >
                                    Change Password
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div className=" p-1  custom-footer">
                <div className="dark:text-white-dark text-center ">© {new Date().getFullYear()}. BAI Infosolution Private Limited All rights reserved.</div>
            </div>

        </>
    )
}

export default Resetpassword