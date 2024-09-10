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
import { API_BASE_URL } from './API';

const LoginWithOTP = () => {
    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [role, setrole] = useState(false);
    const navigate = useNavigate();
    const [otp, setOtp] = useState('');
    const [showOtp, setShowOtp] = useState(false);
    const [selectedRole, setSelectedRole] = useState('');
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [selectUser, setSelectUser] = useState(false);
    const location = useLocation();
    const [emailValidated, setEmailValidated] = useState(false); // New state for email validation
    const [message, setMessage] = useState('');
    const [message2, setMessage2] = useState('');
    const [fadeOut, setFadeOut] = useState(false);
    const [showMessage, setshowMessage] = useState(true);

    // useEffect(() => {
    //     if (location.state?.message) {
    //         setMessage(location.state.message);
    //         const fadeTimer = setTimeout(() => {
    //             setFadeOut(true);
    //             const removeMessageTimer = setTimeout(() => {
    //                 setMessage('');
    //                 setFadeOut(true);
    //                 navigate(location.pathname, { replace: true, state: {} });
    //             }, 1000);
    //             return () => clearTimeout(removeMessageTimer);
    //         }, 1000);
    //         return () => clearTimeout(fadeTimer);
    //     }
    // }, [location.state, navigate]);
    useEffect(() => {
        if (message) {
            setshowMessage(true);

            const timer = setTimeout(() => {
                setshowMessage(false);
            }, 15000); // 5000 milliseconds = 5 seconds

            return () => clearTimeout(timer); // Clean up timer on component unmount
        }
    }, [message]);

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
            }, 3000);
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
    const handleEvent = async (e: any) => {
        setSelectedRole(e);
        // /console.log(e);
        sessionStorage.setItem('Role', e);
    };

    const [validationCode, setValidationCode] = useState<number | null>(null);
    const [storedResponseData, setStoredResponseData] = useState<any | null>(null);
    const [otpExpiration, setOtpExpiration] = useState<number | null>(null);
    const [showResendOtp, setShowResendOtp] = useState<boolean>(false);
    const [resendOtpMessage, setResendOtpMessage] = useState<string | null>(null);
    const [timeLeft, setTimeLeft] = useState<number | null>(null);

    useEffect(() => {
        if (otpExpiration) {
            const interval = setInterval(() => {
                const currentTime = Date.now();
                const timeRemaining = Math.max(0, otpExpiration - currentTime);
                setTimeLeft(Math.ceil(timeRemaining / 1000)); // convert milliseconds to seconds

                if (timeRemaining <= 0) {
                    clearInterval(interval);
                    setShowResendOtp(true);
                    // setError('OTP has expired. Please request a new one.');
                }
            }, 1000);

            return () => clearInterval(interval); // Clean up interval on component unmount
        }
    }, [otpExpiration]);

    const handleLogin = async (event: any) => {
        event.preventDefault();

        if (!isChecked) {
            setError('You must accept the terms and conditions.');
            return;
        }

        if (!emailValidated) {
            // Email Verification (Sending OTP)
            const response = await fetch(`${API_BASE_URL}/employee/employeeLogin`, {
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
                sessionStorage.setItem('selectedRoute', '/Employee/Dashboard');
                setValidationCode(responseData.response.Employee.validation_code);
                // console.log(responseData.response.Employee.validation_code);
                setEmailValidated(true);
                setStoredResponseData(responseData);
                const expirationTime = Date.now() + 3 * 60 * 1000; // OTP valid for 5 minutes
                setOtpExpiration(expirationTime);
                setResendOtpMessage(null);
                setShowOtp(true);
                setShowResendOtp(false);
                setMessage('Please enter the OTP sent to your email.');
                setError('');
            } else {
                setError('Email not found Please select role');
                setSelectUser(true);
            }
            // console.log(validationCode);
        } else {
            const currentTime = Date.now();

            if (otpExpiration && currentTime > otpExpiration) {
                // OTP has expired
                setShowResendOtp(true);
                // setError('OTP has expired. Please request a new one.');
                return;
            }

            if (validationCode === parseInt(otp) && storedResponseData) {
                // OTP matches, proceed with login actions (e.g., setting sessionStorage)
                sessionStorage.setItem('selectedRoute', '/Employee/Dashboard');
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
                    sessionStorage.setItem('spoc_budget', spoc.budget);
                    // console.log(spoc.has_single_employee);
                }
                if (approver1 && approver1.access_token) {
                    sessionStorage.setItem('approver1_access_token', approver1.access_token);
                    sessionStorage.setItem('has_assessment_codes', approver1.has_assessment_codes);
                }
                if (approver2 && approver2.access_token) {
                    sessionStorage.setItem('approver2_access_token', approver2.access_token);
                    sessionStorage.setItem('approver2_admin_id', approver2.admin_id);
                    sessionStorage.setItem('has_assessment_codes', approver2.has_assessment_codes);
                }
                if (admin && admin.access_token) {
                    sessionStorage.setItem('admin_access_token', admin.access_token);
                    sessionStorage.setItem('admin_admin_id', admin.admin_id);
                    sessionStorage.setItem('has_assessment_codes', admin.has_assessment_codes);
                }
                const userRole = 'employee';
                sessionStorage.setItem('userRole', userRole);
                const defaultuser = 'user';
                sessionStorage.setItem('user',defaultuser);

                navigate('/Employee/Dashboard');
            } else {
                setError('OTP incorrect');
            }
        }
    };
    const hideOtp =async(event :any)=>{
        setSelectUser(true);
        setError('');
    }
    const handleRole = async (event: any) => {
        
        event.preventDefault();
        const userRole = selectedRole;
        window.dispatchEvent(new Event('storage')); // Notify other tabs of the change
       
        if (!isChecked) {
            setError('You must accept the terms and conditions.');
            return;
        }

        const test = localStorage.setItem('userRole', userRole);
        let loginURL = '';
        switch (userRole) {
            case 'employee':
                loginURL = `${API_BASE_URL}/employee/employeeLogin`;
                break;
            case 'admin':
                loginURL = `${API_BASE_URL}/login`;
                break;
            case 'spoc':
                loginURL = `${API_BASE_URL}/spoclogin`;
                break;
            case 'approver1':
                loginURL = `${API_BASE_URL}/authonelogin`;
                break;
            case 'approver2':
                loginURL = `${API_BASE_URL}/approver2/login`;
                break;
            default:
                console.error(`Unknown user role: ${userRole}`); // Handle invalid roles
        }
        if (selectedRole === 'employee') {
            const formData = new URLSearchParams();
            formData.append('email', email);
            formData.append('otp', otp);

            const response = await fetch(loginURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });
            const responseData = await response.json();
            if (responseData.success == '0') {
                setError('Email id incorrect');
            }
            if (response.ok) {
                const employeeData = responseData.response.Employee;
                //console.log(employeeData);
                const employeeEmail = employeeData.employee_email;
                const employeeOTP = employeeData.validation_code;

                if (employeeEmail === email && employeeOTP === otp) {
                    // navigate ('/Employee_dashboard');

                    sessionStorage.setItem('access_token', responseData.response.access_token);
                    sessionStorage.setItem('token_timestamp', Date.now().toString());
                    sessionStorage.setItem('userName', employeeData.employee_name);
                    sessionStorage.setItem('userEmail', employeeData.employee_email);
                    sessionStorage.setItem('admin_id', employeeData.admin_id);
                    sessionStorage.setItem('group_id', employeeData.group_id);
                    sessionStorage.setItem('subgroup_id', employeeData.subgroup_id);
                    // console.log(employeeData.employee_email); 
                    navigate ('/Employee/Dashboard');                   // window.location.reload();
                } else {
                    setError('Username or OTP incorrect');
                }
            } else {
                setError('Invalid OTP. Please try again.');
            }
        }    
        
        if (selectedRole === 'admin') {
            sessionStorage.setItem('userRole', userRole);
            const formData = new URLSearchParams();
            formData.append('username', email);
            formData.append('password', password);

            const response = await fetch(loginURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });
            const data = await response.json();
            console.log(data);  

            // console.log(responseData);

            if (data.success === '1') {
                
                const responseData = data.response.admin;
               
               
                sessionStorage.setItem('userName', responseData.name); // Assuming responseData contains user's name
                sessionStorage.setItem('userEmail', responseData.admin_email); // Assuming responseData contains user's email
                sessionStorage.setItem('access_token', data.response.access_token);
                sessionStorage.setItem('admin_access_token', data.response.access_token);
                sessionStorage.setItem('token_timestamp', Date.now().toString());
                
                sessionStorage.setItem('admin_id', data.response.admin_id);
                sessionStorage.setItem('admin_admin_id', data.response.admin_id);
                sessionStorage.setItem('budget',responseData.budget);
                sessionStorage.setItem('admin_budget',responseData.budget);
                sessionStorage.setItem('contact',responseData.contact);
                sessionStorage.setItem('corporate_name',responseData.corporate_name);
                sessionStorage.setItem('has_assessment_codes', responseData.has_assessment_codes);
              
                navigate('/Admin/Dashboard');
            }
            else if (data.error) {
                setError(data.error);
            } 
        }
        if (selectedRole === 'spoc') {
            sessionStorage.setItem('userRole', userRole);
            const formData = new URLSearchParams();
            formData.append('username', email);
            formData.append('password', password);

            const response = await fetch(loginURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });
            const responseData = await response.json();
            // console.log(responseData);

            // console.log(responseData);

            if (responseData.success === '1') {
                const Data = responseData.response.user;
                sessionStorage.setItem('userName', Data.user_name); // Assuming responseData contains user's name
                sessionStorage.setItem('userEmail', Data.email); // Assuming responseData contains user's email
                sessionStorage.setItem('is_train', Data.is_train);
                sessionStorage.setItem('is_local', Data.is_local);
                sessionStorage.setItem('is_outstation', Data.is_outstation);
                sessionStorage.setItem('admin_id', Data.admin_id);
                sessionStorage.setItem('group_id', Data.group_id);
                sessionStorage.setItem('subgroup_id', Data.subgroup_id);
                sessionStorage.setItem('is_bus', Data.is_bus);
                sessionStorage.setItem('is_hotel', Data.is_hotel);
                sessionStorage.setItem('is_flight', Data.is_flight);
                sessionStorage.setItem('is_radio', Data.is_radio);
                
                sessionStorage.setItem('spoc_is_train', Data.is_train);
                sessionStorage.setItem('spoc_is_local', Data.is_local);
                sessionStorage.setItem('spoc_is_outstation', Data.is_outstation);
                sessionStorage.setItem('spoc_admin_id', Data.admin_id);
                sessionStorage.setItem('spoc_group_id', Data.group_id);
                sessionStorage.setItem('spoc_subgroup_id', Data.subgroup_id);
                sessionStorage.setItem('spoc_is_bus', Data.is_bus);
                sessionStorage.setItem('spoc_is_hotel', Data.is_hotel);
                sessionStorage.setItem('spoc_is_flight', Data.is_flight);
                sessionStorage.setItem('spoc_is_radio', Data.is_radio);

                sessionStorage.setItem('is_employee_self_spoc', Data.is_employee_self_spoc);
                sessionStorage.setItem('has_single_employee', Data.has_single_employee);
                sessionStorage.setItem('access_token', responseData.response.access_token);
                sessionStorage.setItem('spoc_access_token', responseData.response.access_token);
                sessionStorage.setItem('token_timestamp', Date.now().toString());
                sessionStorage.setItem('contact', Data.user_contact);
                sessionStorage.setItem('user_cid', Data.user_cid);
                sessionStorage.setItem('has_auth_level', Data.has_auth_level);
                sessionStorage.setItem('has_assessment_codes', Data.has_assessment_codes);
                sessionStorage.setItem('corporate_name', Data.corporate_name);
            //    console.log( responseData.response.access_token);
           
                navigate(`/Spoc/Dashboard`);
            }
            else if (responseData.error) {
                setError(responseData.error);
            } 
        }
        if (selectedRole === 'approver1') {
            const formData = new URLSearchParams();
            formData.append('username', email);
            formData.append('password', password);
            formData.append('auth_type', '1');

            const response = await fetch(loginURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });
            const responseData = await response.json();
            // console.log(responseData);
            // console.log(userRole);
            if (responseData.error) {
                setError(responseData.error);
            }
            if (response.ok) {
                sessionStorage.setItem('userRole', userRole);
                const Data = responseData.response.user;
            sessionStorage.setItem('access_token', responseData.response.access_token);
            sessionStorage.setItem('approver1_access_token', responseData.response.access_token);
            sessionStorage.setItem('token_timestamp', Date.now().toString());
            sessionStorage.setItem('userName',  Data.name); 
            sessionStorage.setItem('approver1_admin_id',  Data.admin_id); // Assuming responseData contains user's name
            sessionStorage.setItem('userEmail',  Data.email);
            sessionStorage.setItem('contact', Data.contact_no);
            sessionStorage.setItem('user_cid', Data.cid);
            sessionStorage.setItem('has_assessment_codes', Data.has_assessment_codes);
                // console.log(Data.cid);
                // console.log(Data.contact_no);
             
                   navigate('/Approver1/Dashboard');
               
                // // window.location.reload();
            } else {
                setError('Invalid Password. Please try again.');
            }
        }
        if (selectedRole === 'approver2') {
            const formData = new URLSearchParams();
            formData.append('username', email);
            formData.append('password', password);
            // formData.append('auth_type', '2');

            const response = await fetch(loginURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });
            const responseData = await response.json();
            // console.log(responseData);
            // /console.log(userRole);
            if (responseData.error) {
                setError(responseData.error);
            } else {
                // window.location.href = "/approval2_dashboard";
                
                const Data = responseData.response.user;
                sessionStorage.setItem('userRole', userRole);
                sessionStorage.setItem('access_token', responseData.response.access_token);
                sessionStorage.setItem('approver2_access_token', responseData.response.access_token);
                sessionStorage.setItem('token_timestamp', Date.now().toString());
                sessionStorage.setItem('userName',  Data.name); // Assuming responseData contains user's name
                sessionStorage.setItem('approver2_admin_id',Data.admin_id); // Assuming responseData contains user's name
                sessionStorage.setItem('userEmail',  Data.email); // Assuming responseData contains user's email
                sessionStorage.setItem('contact', Data.contact_no);
                sessionStorage.setItem('user_cid', Data.cid);
                sessionStorage.setItem('has_assessment_codes', Data.has_assessment_codes);
               
                navigate(`/Approver2/Dashboard`);
            }
            // else {
            //   setError('Invalid Password. Please try again.');
            // }
        }
    
    };
    const resendOtp = async () => {
        if (!email) {
            console.error('Email is required to resend OTP');
            return;
        }

        try {
            // Call the API to resend the OTP
            const response = await fetch(`${API_BASE_URL}/employee/employeeLogin`, {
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
                // OTP resent successfully
                setValidationCode(responseData.response.Employee.validation_code);
                setOtpExpiration(Date.now() + 3 * 60 * 1000); // Reset expiration time
                setIsOtpSent(true);
                setTimeLeft(60); // Reset timer
                setResendOtpMessage('OTP has been resent. Please check your email.');
                setMessage('');
            } else {
                setResendOtpMessage('Failed to resend OTP. Please try again.');
            }
        } catch (error) {
            console.error('Failed to resend OTP:', error);
            setResendOtpMessage('Failed to resend OTP. Please try again.');
        }
    };
    const handleBack = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault(); // Prevent default anchor behavior
        setShowOtp(false); // Hide OTP section
        setEmailValidated(false); // Reset email validation
        setSelectUser(false);
        setrole(false);
        setSelectedRole('');

        // setValidationCode(''); // Reset validation code
        setError(''); // Clear any existing errors
        setMessage(''); // Clear any success messages
    };
    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds}`;
    };
    return (
        <div>
             <div className="relative flex  items-center justify-center  bg-cover bg-center bg-no-repeat dark:bg-[#060818] sm:px-16">
                <div className="relative flex w-full max-w-[1502px] flex-col justify-between overflow-hidden rounded-md bg-white/60 backdrop-blur-lg dark:bg-black/50 lg:min-h-[200px] lg:flex-row lg:gap-10 xl:gap-0">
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
                    <div className="relative flex w-full flex-col items-center justify-center gap-6 px-4 pb-10 pt-4 sm:px-6 lg:max-w-[667px]">
                        <div className="w-full max-w-[440px] lg:mt-16">
                            <div className="mb-10">
                                <h1 className="text-3xl font-extrabold uppercase !leading-snug  md:text-4xl" style={{ color: '#785eff' }}>
                                    Sign in
                                </h1>
                                {!showOtp && !selectUser
                                && <p className="text-base font-bold leading-normal text-white-dark ">Enter your email</p>}
                                {showOtp && <p className="text-base font-bold leading-normal text-white-dark ">Enter your OTP</p>}
                                {selectUser && <p className="text-base font-bold leading-normal text-white-dark ">Enter email and password  </p>}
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
                                        {timeLeft !== null && (
                                            <div className="text-red-500 text-xs mt-2" style={{ textAlign: 'right' }}>
                                                {timeLeft > 0 ? (
                                                    formatTime(timeLeft)
                                                ) : (
                                                    <a
                                                        href="#"
                                                        onClick={(e) => {
                                                            e.preventDefault(); // Prevent default anchor behavior
                                                            resendOtp(); // Call the function to resend OTP
                                                        }}
                                                        className="text-blue-500 underline "
                                                    >
                                                        Resend OTP
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                             {selectUser && !showOtp && (
                                <div>
                                    <label htmlFor="UserRole" className="text-sm">
                                        User Role
                                    </label>
                                    <select id="UserRole" value={selectedRole} onChange={(e) => handleEvent(e.target.value)} className="form-select-sm w-full h-full text-white-dark">
                                        <option value="">Select Login Type (Admin/SPOC Others)</option>
                                        <option value="admin">Admin</option>
                                        {/* <option value="employee">Employee</option> */}
                                        <option value="spoc">Spoc</option>
                                        <option value="approver1">Approver1(ROM)</option>
                                        <option value="approver2">Approver2(ZOM)</option>
                                    </select>
                                </div>
                             )}
                                  {selectedRole === 'employee' && (
                                    <div>
                                        <label htmlFor="OTP" className="text-sm">
                                            OTP
                                        </label>
                                        <div className="relative text-white-dark">
                                            <input
                                                id="OTP"
                                                type={showPassword ? 'text' : 'password'}
                                                // type="text"
                                                placeholder="Enter OTP"
                                                className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                value={otp}
                                                onChange={(e) => setOtp(e.target.value)}
                                            />
                                            <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                <IconLockDots fill={true} />
                                            </span>
                                            <button
                                                type="button"
                                                className="absolute end-4 top-1/2 -translate-y-1/2"
                                                onClick={togglePasswordVisibility}
                                            >
                                               {showPassword ? (
                                                            <FontAwesomeIcon icon={faEye} style={{width:'13px'}} />
                                                            ) : (
                                                                <FontAwesomeIcon icon={faEyeSlash} style={{width:'13px'}} />
                                                            )}
                                            </button>
                                        </div>
                                    </div>
                                )}
                                {selectedRole === 'admin' && (
                                    <div>
                                        <label htmlFor="Password" className="text-sm">
                                            Password
                                        </label>
                                        <div className="relative text-white-dark">
                                            <input
                                                id="Password"
                                                // type="password"
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="Enter Password"
                                                className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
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
                              
                              {selectedRole === 'spoc' && (
                                    <div>
                                        <label htmlFor="Password" className="text-sm">
                                            Password
                                        </label>
                                        <div className="relative text-white-dark">
                                            <input
                                                id="Password"
                                                type={showPassword ? 'text' : 'password'}
                                                // type="password"
                                                placeholder="Enter Password"
                                                className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                            <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                <IconLockDots fill={true} />
                                            </span>
                                            <button
                                            type="button"
                                            className="absolute end-4 top-1/2 -translate-y-1/2"
                                            onClick={togglePasswordVisibility}
                                        >
                                          {showPassword ? (
                                                            <FontAwesomeIcon icon={faEye} style={{width:'13px'}} />
                                                            ) : (
                                                                <FontAwesomeIcon icon={faEyeSlash} style={{width:'13px'}} />
                                                            )}
                                        </button>
                                        </div>
                                    </div>
                                )}
                                {selectedRole === 'approver1' && (
                                    <div>
                                        <label htmlFor="Password" className="text-sm">
                                            Password
                                        </label>
                                        <div className="relative text-white-dark">
                                            <input
                                                id="Password"
                                                type={showPassword ? 'text' : 'password'}
                                                // type="password"
                                                placeholder="Enter Password"
                                                className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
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
                                {selectedRole === 'approver2' && (
                                    <div>
                                        <label htmlFor="Password" className="text-sm">
                                            Password
                                        </label>
                                        <div className="relative text-white-dark">
                                            <input
                                                id="Password"
                                                // type="password"
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="Enter Password"
                                                className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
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
                                {showMessage && showOtp && (
                                    <div className={`alert alert-success`} role="alert">
                                        {message}
                                    </div>
                                )}

                                {!showOtp && !selectUser && (
                                    <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handleLogin}>
                                        Verify Email
                                    </button>
                                )}
                                {/* Submit Button */}
                                {selectUser && ( 
                                <button
                type="submit"
                className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]"
                onClick={handleRole}
            >
                Login
            </button>
                                )}
                                {showOtp && (
                                    <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handleLogin}>
                                        Login
                                    </button>
                                )}

                                {error && <div className="text-red-500 text-xs">{error}</div>}
                                <div className="text-center dark:text-white">
                                    {selectedRole && (
                                        <Link
                                            to="/Forgot"
                                            className="text-primary underline transition hover:text-black dark:hover:text-white"
                                        >
                                            Forgot Password
                                        </Link>
                                    )}
                                    {selectedRole && selectUser && ' | '}
                                    {selectUser && (
                                        <a
                                            href="#"
                                            onClick={handleBack}
                                            className="text-primary underline transition hover:text-black dark:hover:text-white"
                                        >
                                            Back
                                        </a>
                                    )}
                                </div>
                                {/* {selectedRole &&(
                                
                                <div className="text-center dark:text-white">
                                    <Link
                                        to="/Forgot"
                                        className="text-primary underline transition hover:text-black dark:hover:text-white"
                                    >
                                        Forgot Password |
                                    </Link>{' '}
                                
                                </div>
                                )}
                                {selectUser && (
                                    <div className="text-center mt-4">
                                        <a href="#" onClick={handleBack} className="text-primary underline transition hover:text-black dark:hover:text-white">
                                            Back
                                        </a>
                                    </div>
                                )} */}
                               
                                {/* Back Anchor Tag - Only display when OTP is shown */}
                                {showOtp && (
                                    <div className="text-center mt-4">
                                        <a href="#" onClick={handleBack} className="text-primary underline transition hover:text-black dark:hover:text-white">
                                            Back
                                        </a>
                                    </div>
                                )}
                                {role && !selectUser &&(
                                    <div className="text-center mt-4">
                                        <a href="#" onClick={hideOtp} className="text-primary underline transition hover:text-black dark:hover:text-white">
                                            Select Role
                                        </a>
                                    </div>
                                )}
                                
                            </form>

                            {/* <div className="relative my-7 text-center md:mb-9">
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
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginWithOTP;
