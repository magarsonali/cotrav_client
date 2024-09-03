import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import IconMail from '../components/Icon/IconMail';
import IconLockDots from '../components/Icon/IconLockDots';
import IconInstagram from '../components/Icon/IconInstagram';
import IconFacebookCircle from '../components/Icon/IconFacebookCircle';
import IconTwitter from '../components/Icon/IconTwitter';

import IconLinkedin from '../components/Icon/IconLinkedin';
import IconEye from '../components/Icon/IconEye';
import IconDollarSignCircle from '../components/Icon/IconDollarSignCircle';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

const LoginWithOTP = () => {
    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [selectedRole, setSelectedRole] = useState('');
    const navigate = useNavigate();
    const [otp, setOtp] = useState('');
    const [showOtp, setShowOtp] = useState(false);
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const location = useLocation();
    const [emailValidated, setEmailValidated] = useState(false); // New state for email validation
    const [message, setMessage] = useState('');
    const [message2, setMessage2] = useState('');
    const [fadeOut, setFadeOut] = useState(false);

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

    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword((prevState) => !prevState);
    };

    const handleCheckboxChange = (e: any) => {
        setIsChecked(e.target.checked);
        if (e.target.checked) {
            setError('');
        }
    };
    const userRole = 'employee';
    sessionStorage.setItem('userRole', userRole);
    // const handleLogin = async (event: any) => {
    //     event.preventDefault();

    //     if (!isChecked) {
    //         setError('You must accept the terms and conditions.');
    //         return;
    //     }

    //     if (!showOtp) {
    //         // Validate email
    //         const response = await fetch('https://demo.taxivaxi.com/api/employee/employeeLogin', {
    //             // Replace with actual email validation endpoint
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/x-www-form-urlencoded',
    //             },
    //             body: new URLSearchParams({
    //                 email: email,
    //             }).toString(),
    //         });
    //         const responseData = await response.json();

    //         if (responseData.success === '1') {
    //             // Email is valid
    //             setEmailValidated(true);
    //             setShowOtp(true);
    //             setMessage('Please enter OTP.');
    //             setError('');
    //         } else {
    //             setError('Invalid email address.');
    //             setEmailValidated(false);
    //         }
    //     } else {
    //         // OTP Validation
    //         const response = await fetch('https://demo.taxivaxi.com/api/employee/employeeLogin', {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/x-www-form-urlencoded',
    //             },
    //             body: new URLSearchParams({
    //                 email: email,
    //                 otp: otp,
    //             }).toString(),
    //         });
    //         const responseData = await response.json();

    //         if (responseData.success === '0') {
    //             setError('Email id or OTP incorrect');
    //         } else if (response.ok) {
    //             const employeeData = responseData.response.Employee;
                
    //             const employeeEmail = employeeData.employee_email;
    //             const employeeOTP = employeeData.validation_code;

    //             if (employeeEmail === email && employeeOTP === otp) {
    //                 sessionStorage.setItem('access_token', responseData.response.access_token);
    //                 sessionStorage.setItem('token_timestamp', Date.now().toString());
    //                 sessionStorage.setItem('userName', employeeData.employee_name);
    //                 sessionStorage.setItem('userEmail', employeeData.employee_email);
    //                 sessionStorage.setItem('admin_id', employeeData.admin_id);
    //                 sessionStorage.setItem('group_id', employeeData.group_id);
    //                 sessionStorage.setItem('subgroup_id', employeeData.subgroup_id);
    //                 sessionStorage.setItem('contact', employeeData.employee_contact);
    //                 const spoc = responseData.response.SPOC;
    //                 const approver1 = responseData.response.Approver1;
    //                 const approver2 = responseData.response.Approver2;
    //                 const admin = responseData.response.Admin;
    
    //                 if (spoc && spoc.access_token) {
    //                     sessionStorage.setItem('spoc_access_token', spoc.access_token);
    //                     sessionStorage.setItem('has_assessment_codes', spoc.has_assessment_codes);
    //                     sessionStorage.setItem('has_auth_level', spoc.has_auth_level);
    //                     sessionStorage.setItem('spoc_group_id', spoc.group_id);
    //                     sessionStorage.setItem('spoc_subgroup_id', spoc.subgroup_id);
    //                     sessionStorage.setItem('has_single_employee', spoc.has_single_employee);
    //                     sessionStorage.setItem('spoc_admin_id', spoc.admin_id);
    //                     sessionStorage.setItem('spoc_is_radio', spoc.is_radio);
    //                     sessionStorage.setItem('spoc_is_local', spoc.is_local);
    //                     sessionStorage.setItem('spoc_is_outstation', spoc.is_outstation);
    //                     sessionStorage.setItem('spoc_is_bus', spoc.is_bus);
    //                     sessionStorage.setItem('spoc_is_train', spoc.is_train);
    //                     sessionStorage.setItem('spoc_is_hotel', spoc.is_hotel);
    //                     sessionStorage.setItem('spoc_is_meal', spoc.is_meal);
    //                     sessionStorage.setItem('spoc_is_flight', spoc.is_flight);
    //                     sessionStorage.setItem('spoc_is_frro', spoc.is_frro);

    //                 }
    //                 if (approver1 && approver1.access_token) {
    //                     sessionStorage.setItem('approver1_access_token', approver1.access_token);
    //                     sessionStorage.setItem('has_single_employee', approver1.has_single_employee);
    //                 }
    //                 if (approver2 && approver2.access_token) {
    //                     sessionStorage.setItem('approver2_access_token', approver2.access_token);
    //                     sessionStorage.setItem('has_single_employee', approver2.has_single_employee);
    //                 }
    //                 if (admin && admin.access_token) {
    //                     sessionStorage.setItem('admin_access_token', admin.access_token);
    //                     sessionStorage.setItem('admin_admin_id', admin.admin_id);
    //                     sessionStorage.setItem('has_single_employee', admin.has_single_employee);
                      
    //                 }

    //                 navigate('/Employee/Dashboard');
    //             } else {
    //                 setError('OTP incorrect');
    //             }
    //         } else {
    //             setError('Invalid OTP. Please try again.');
    //         }
    //     }
    // };
    const [validationCode, setValidationCode] = useState<number | null>(null); 
    const [storedResponseData, setStoredResponseData] = useState<any | null>(null);
    const [timer, setTimer] = useState<number>(0);
    const [isOtpExpired, setIsOtpExpired] = useState(false);
    useEffect(() => {
        let intervalId: NodeJS.Timeout | null = null;

        if (timer > 0) {
            intervalId = setInterval(() => {
                setTimer(prevTimer => {
                    if (prevTimer <= 1) {
                        clearInterval(intervalId!);
                        setIsOtpExpired(true);
                        return 0;
                    }
                    return prevTimer - 1;
                });
            }, 1000);
        }

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, [timer])
    const handleLogin = async (event: any) => {
        event.preventDefault();
    
        if (!isChecked) {
            setError('You must accept the terms and conditions.');
            return;
        }
    
        if (!emailValidated) {
            // Email Verification (Sending OTP)
            const response = await fetch('https://demo.taxivaxi.com/api/employee/employeeLogin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    email: email,
                }).toString(),
            });
    
            const responseData = await response.json();
    
            if (responseData.success === '1') {
                // OTP sent successfully, store the validation code
                setValidationCode(responseData.response.Employee.validation_code);
                setEmailValidated(true);
                setStoredResponseData(responseData);
                // setTimer(60); // 1 minutes timer
                // setIsOtpExpired(false);
                setShowOtp(true);
                setMessage('Please enter the OTP sent to your email.');
                setError('');
            } else {
                setError('Invalid email address.');
            }
        } else {
            // OTP Validation and Login
            // if (isOtpExpired) {
            //     setError('OTP has expired. Please request a new OTP.');
            //     return;
            // }
            if (validationCode === parseInt(otp) && storedResponseData) {
                // OTP matches, proceed with login actions (e.g., setting sessionStorage)
                sessionStorage.setItem('access_token', storedResponseData.response.access_token); 
                sessionStorage.setItem('token_timestamp', Date.now().toString());
                sessionStorage.setItem('userName', storedResponseData.response.Employee.employee_name);
                sessionStorage.setItem('userEmail', storedResponseData.response.Employee.employee_email);
                sessionStorage.setItem('admin_id', storedResponseData.response.Employee.admin_id);
                sessionStorage.setItem('group_id', storedResponseData.response.Employee.group_id);
                sessionStorage.setItem('subgroup_id', storedResponseData.response.Employee.subgroup_id);
                sessionStorage.setItem('contact', storedResponseData.response.Employee.employee_contact);
                    const spoc = storedResponseData.response.SPOC;
                    const approver1 = storedResponseData.response.Approver1;
                    const approver2 = storedResponseData.response.Approver2;
                    const admin = storedResponseData.response.Admin;
    
                    if (spoc && spoc.access_token) {
                        sessionStorage.setItem('spoc_access_token', spoc.access_token);
                        sessionStorage.setItem('has_assessment_codes', spoc.has_assessment_codes);
                        sessionStorage.setItem('has_auth_level', spoc.has_auth_level);
                        sessionStorage.setItem('spoc_group_id', spoc.group_id);
                        sessionStorage.setItem('spoc_subgroup_id', spoc.subgroup_id);
                        sessionStorage.setItem('has_single_employee', spoc.has_single_employee);
                        sessionStorage.setItem('spoc_admin_id', spoc.admin_id);
                        sessionStorage.setItem('spoc_is_radio', spoc.is_radio);
                        sessionStorage.setItem('spoc_is_local', spoc.is_local);
                        sessionStorage.setItem('spoc_is_outstation', spoc.is_outstation);
                        sessionStorage.setItem('spoc_is_bus', spoc.is_bus);
                        sessionStorage.setItem('spoc_is_train', spoc.is_train);
                        sessionStorage.setItem('spoc_is_hotel', spoc.is_hotel);
                        sessionStorage.setItem('spoc_is_meal', spoc.is_meal);
                        sessionStorage.setItem('spoc_is_flight', spoc.is_flight);
                        sessionStorage.setItem('spoc_is_frro', spoc.is_frro);

                    }
                    if (approver1 && approver1.access_token) {
                        sessionStorage.setItem('approver1_access_token', approver1.access_token);
                        sessionStorage.setItem('has_single_employee', approver1.has_single_employee);
                    }
                    if (approver2 && approver2.access_token) {
                        sessionStorage.setItem('approver2_access_token', approver2.access_token);
                        sessionStorage.setItem('has_single_employee', approver2.has_single_employee);
                    }
                    if (admin && admin.access_token) {
                        sessionStorage.setItem('admin_access_token', admin.access_token);
                        sessionStorage.setItem('admin_admin_id', admin.admin_id);
                        sessionStorage.setItem('has_single_employee', admin.has_single_employee);
                      
                    }

                    navigate('/Employee/Dashboard');
                } else {
                    setError('OTP incorrect');
                }
        
           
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
                    <div className="relative flex w-full flex-col items-center justify-center gap-6 px-4 pb-16 pt-6 sm:px-6 lg:max-w-[667px]">
                        <div className="w-full max-w-[440px] lg:mt-16">
                            <div className="mb-10">
                                <h1 className="text-3xl font-extrabold uppercase !leading-snug  md:text-4xl" style={{ color: '#785eff' }}>
                                    Sign in
                                </h1>
                                <p className="text-base font-bold leading-normal text-white-dark ">Enter your email and password to login</p>
                            </div>
                            <form className="space-y-5 dark:text-white">
                                {/* Email Input Section */}
                                {!showOtp && (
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
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                            <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                <IconMail fill={true} />
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* OTP Input Section */}
                                {showOtp && (
                                    <div>
                                        <label htmlFor="OTP" className="text-sm">
                                            OTP
                                        </label>
                                        <div className="relative text-white-dark">
                                            <input
                                                id="OTP"
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="Enter OTP"
                                                className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                value={otp}
                                                onChange={(e) => setOtp(e.target.value)}
                                            />
                                            <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                <IconLockDots fill={true} />
                                            </span>
                                            <button type="button" className="absolute end-4 top-1/2 -translate-y-1/2" onClick={togglePasswordVisibility}>
                                                {showPassword ? <FontAwesomeIcon icon={faEye} style={{ width: '13px' }} /> : <FontAwesomeIcon icon={faEyeSlash} style={{ width: '13px' }} />}
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Checkbox for Terms & Conditions */}
                                <p className="text-center">
                                    <input type="checkbox" className="form-checkbox w-4 h-4" onChange={handleCheckboxChange} />I accept the all{' '}
                                    <a href="#" style={{ color: 'blue' }}>
                                        Terms & Conditions
                                    </a>
                                </p>

                                {/* Success Message */}
                                {message && (
                                    <div className={`alert alert-success`} role="alert">
                                        {message}
                                    </div>
                                )}
                                {!showOtp && (
                                    <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handleLogin}>
                                        Verify Email
                                    </button>
                                )}
                                {/* Submit Button */}
                                {showOtp && (
                                    <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handleLogin}>
                                        Login
                                    </button>
                                )}

                                
                                {error && <div className="text-red-500 text-xs">{error}</div>}
                                {/* <div className="text-center dark:text-white">
                <Link
                    to="/Forgot"
                    className="text-primary underline transition hover:text-black dark:hover:text-white"
                >
                    Forgot Password
                </Link>{' '}
                | Support
            </div> */}

                                {/* Back Anchor Tag - Only display when OTP is shown */}
                                {showOtp && (
                                    <div className="text-center mt-4">
                                        <a
                                            href="#"
                                            onClick={(e) => {
                                                e.preventDefault(); // Prevent default anchor behavior
                                                setShowOtp(false); // Hide OTP section
                                                setError(''); // Clear any existing errors
                                                setMessage(''); // Clear any success messages
                                            }}
                                            className="text-primary underline transition hover:text-black dark:hover:text-white"
                                        >
                                            Back
                                        </a>
                                    </div>
                                )}
                            </form>

                            <div className="relative my-7 text-center md:mb-9">
                                <span className="absolute inset-x-0 top-1/2 h-px w-full -translate-y-1/2 bg-white-light dark:bg-white-dark"></span>
                                <span className="relative bg-white px-2 font-bold uppercase text-white-dark dark:bg-dark dark:text-white-light">or</span>
                            </div>
                            <div className="mb-10 md:mb-[60px]">
                                <ul className="flex justify-center gap-3.5 text-white">
                                    <li>
                                        <Link
                                            to="https://www.instagram.com/cotravofficial/"
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-full p-0 transition hover:scale-110  btn-gradient"
                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <IconInstagram />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="https://www.facebook.com/Cotravofficial/"
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-full p-0 transition hover:scale-110  btn-gradient"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                        >
                                            <IconFacebookCircle />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="https://x.com/cotravofficial"
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-full p-0 transition hover:scale-110  btn-gradient"
                                            target="_blank"

                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                        >
                                            <IconTwitter fill={true} />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="https://www.linkedin.com/company/cotravofficial"
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-full p-0 transition hover:scale-110  btn-gradient"
                                            target="_blank"
                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                        >
                                            <IconLinkedin fill={true} />
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginWithOTP;
