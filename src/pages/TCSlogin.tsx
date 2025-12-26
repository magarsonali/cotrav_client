import React, { Fragment, useEffect, useState } from 'react';
import { json, Link, useLocation, useNavigate } from 'react-router-dom';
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
import { useDispatch } from 'react-redux';
import { setPageTitle } from '../store/themeConfigSlice';
import IconX from '../components/Icon/IconX';
import { Dialog, Transition } from '@headlessui/react';
import Swal from 'sweetalert2';
import { parseJSON } from 'date-fns';
import IconLock from '../components/Icon/IconLock';
interface Role {
    name: string;
    data: any; // Replace 'any' with the actual type if possible
}

const TCSlogin = () => {
    const [email, setEmail] = useState('');
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Login'));
    });

    const [password, setPassword] = useState('');
    const [Chnagedpassword, setChangedPassword] = useState('');
    const [error, setError] = useState('');
    const [role, setrole] = useState(false);
    const navigate = useNavigate();
    const [otp, setOtp] = useState('');
    const [showOtp, setShowOtp] = useState(false);
    // const [authMethod, setAuthMethod] = useState<'password' | 'otp'>('otp');

    const [isOtpSent, setIsOtpSent] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [selectUser, setSelectUser] = useState(false);
    const location = useLocation();
    const [emailValidated, setEmailValidated] = useState(false); // New state for email validation
    const [message, setMessage] = useState('');
    const [passwormessage, setPassMessage] = useState('');
    const [message2, setMessage2] = useState('');
    const [fadeOut, setFadeOut] = useState(false);
    const [showMessage, setshowMessage] = useState(true);
    const [Successfulllogin, setsuccessfullogin] = useState('0');
    localStorage.setItem('userRole', '');
    const [authMethod, setAuthMethod] = useState('otp');
    const [prevMethod, setPrevMethod] = useState('otp');

    // Reset login states on method switch
    const handleAuthMethodChange = (method: 'otp' | 'password') => {
        if (authMethod !== method) {
            setAuthMethod(method);
            setPrevMethod(method);
            resetLoginStates(); // Clear old errors, loading, OTP state, etc.
        }
    };
    const resetLoginStates = () => {
        setShowOtp(false);
        setShowRoleDropdown(false);
        setOtp('');
        setPassword('');
        setEmail('');
        setMessage('');
        setError('');
        // Any other state that should be cleared
    };

    useEffect(() => {
        if (location.state?.Forgetpasswordmessage) {
            setPassMessage(location.state.Forgetpasswordmessage);
            const fadeTimer = setTimeout(() => {
                setFadeOut(true);
                const removeMessageTimer = setTimeout(() => {
                    setPassMessage('');
                    setFadeOut(true);
                    navigate(location.pathname, { replace: true, state: {} });
                }, 1000);
                return () => clearTimeout(removeMessageTimer);
            }, 1000);
            return () => clearTimeout(fadeTimer);
        }
    }, [location.state, navigate]);
    useEffect(() => {
        if (location.state?.Passwordchangemessage) {
            setChangedPassword(location.state.Passwordchangemessage);
            const fadeTimer = setTimeout(() => {
                setFadeOut(true);
                const removeMessageTimer = setTimeout(() => {
                    setChangedPassword('');
                    setFadeOut(true);
                    navigate(location.pathname, { replace: true, state: {} });
                }, 1000);
                return () => clearTimeout(removeMessageTimer);
            }, 1000);
            return () => clearTimeout(fadeTimer);
        }
    }, [location.state, navigate]);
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
        if (resendOtpMessage) {
            setshowMessage(true);

            const timer = setTimeout(() => {
                setshowMessage(false);
            }, 15000); // 5000 milliseconds = 5 seconds

            return () => clearTimeout(timer); // Clean up timer on component unmount
        }
    }, []);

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
            }, 10000);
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
        localStorage.setItem('Role', e);
    };

    const [validationCode, setValidationCode] = useState<number | null>(null);
    const [modal1, setModal1] = useState(false);
    const [storedResponseData, setStoredResponseData] = useState<any | null>(null);
    const [otpExpiration, setOtpExpiration] = useState<number | null>(null);
    const [showResendOtp, setShowResendOtp] = useState<boolean>(false);
    const [resendOtpMessage, setResendOtpMessage] = useState<string | null>(null);
    const [timeLeft, setTimeLeft] = useState<number | null>(null);
    const [availableRoles, setAvailableRoles] = useState<Role[]>([]);
    const [showRoleDropdown, setShowRoleDropdown] = useState(false);
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [Themecolors, setThemeColors] = useState<Record<string, any> | null>(null);
    const [isSendingOtp, setIsSendingOtp] = useState(false);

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
        // Get OS, browser, and version details
        const userAgent = navigator.userAgent;
        let os = 'Unknown OS';
        let browser = 'Unknown Browser';
        let version = 'Unknown Version';

        // Detect OS
        if (userAgent.includes('Windows')) os = 'Windows';
        else if (userAgent.includes('Macintosh')) os = 'Mac';
        else if (userAgent.includes('Linux')) os = 'Linux';
        else if (userAgent.includes('Android')) os = 'Android';
        else if (userAgent.includes('iPhone') || userAgent.includes('iPad')) os = 'iOS';

        // Detect Browser
        // Detect Browser
        if (userAgent.includes('Edg/')) {
            browser = 'Edge';
            version = userAgent.match(/Edg\/([0-9.]+)/)?.[1] || 'Unknown Version';
        } else if (userAgent.includes('Chrome')) {
            browser = 'Chrome';
            version = userAgent.match(/Chrome\/([0-9.]+)/)?.[1] || 'Unknown Version';
        } else if (userAgent.includes('Firefox')) {
            browser = 'Firefox';
            version = userAgent.match(/Firefox\/([0-9.]+)/)?.[1] || 'Unknown Version';
        } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
            browser = 'Safari';
            version = userAgent.match(/Version\/([0-9.]+)/)?.[1] || 'Unknown Version';
        } else if (userAgent.includes('MSIE') || userAgent.includes('Trident')) {
            browser = 'Internet Explorer';
            version = userAgent.match(/(MSIE\s|rv:)([0-9.]+)/)?.[2] || 'Unknown Version';
        }

        const osBrowserVersion = `${os}_${browser}_${version}`;
        // console.log(osBrowserVersion);

        if (!emailValidated) {
            // Email Verification (Sending OTP)

            setIsSendingOtp(true); // Start loader

            try {
                const response = await fetch(`${API_BASE_URL}/employee/employeeLogin`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams({
                        email: email,
                        os_browser_version: osBrowserVersion,
                    }).toString(),
                });

                const responseData = await response.json();
                // console.log('API response received:', responseData);
                localStorage.setItem(
                    "has_sbt_access",
                    responseData.response.Employee?.has_sbt_access === "1" ? "1" : "0"
                );

                const billingDateBasis =
                    responseData?.response?.Employee?.billing_date_basis ??
                    responseData?.response?.SPOC?.billing_date_basis ??
                    responseData?.response?.Approver2?.billing_date_basis ??
                    responseData?.response?.Admin?.billing_date_basis ??
                    "";

                localStorage.setItem("billing_date_basis", billingDateBasis);
                // console.log(billingDateBasis);

                if (responseData.success === '1') {
                    setValidationCode(responseData.response.validation_code);
                    setEmailValidated(true);
                    setStoredResponseData(responseData);
                    setOtpExpiration(Date.now() + 3 * 60 * 1000);
                    setResendOtpMessage(null);
                    setShowOtp(true);
                    setShowResendOtp(false);
                    setMessage('OTP has been sent to registered email id.');
                    setError('');
                } else {
                    setError(responseData.error);
                }
            } catch (error) {
                // console.error('Error sending OTP:', error);
                setError('Something went wrong while sending OTP.');
            } finally {
                // console.log('Stopping loader');
                setIsSendingOtp(false); // Stop loader
            }
        } else {
            const currentTime = Date.now();

            if (otpExpiration && currentTime > otpExpiration) {
                // OTP has expired
                setShowResendOtp(true);
                return;
            }

            if (validationCode?.toString().trim() === otp.trim() && storedResponseData) {
                setsuccessfullogin('1');
                const { Employee, SPOC, Approver1, Approver2, Admin } = storedResponseData.response;

                // Collect roles with available access tokens
                const roles = [];
                if (Employee?.access_token) roles.push({ name: 'Employee', data: Employee });
                if (SPOC?.access_token) roles.push({ name: 'SPOC', data: SPOC });
                if (Approver1?.access_token) roles.push({ name: 'Approver1', data: Approver1 });
                if (Approver2?.access_token) roles.push({ name: 'Approver2', data: Approver2 });
                if (Admin?.access_token) roles.push({ name: 'Admin', data: Admin });

                if (roles.length > 1) {
                    const defaultuser = 'user';
                    localStorage.setItem('user', defaultuser); // Set default user role
                    setAvailableRoles(roles);
                    localStorage.setItem('availableRoles', JSON.stringify(roles));
                    // console.log(availableRoles);
                    setShowRoleDropdown(true);
                    setModal1(true);
                } else if (roles.length === 1) {
                    navigateToDashboard(roles[0].name, roles[0].data);
                } else {
                    setError('No valid role found');
                }
            } else {
                setError('OTP incorrect');
            }
        }
    };
    // const handleLogin = async (event: any) => {
    //     event.preventDefault();
    //     // console.log(password)

    //     if (!isChecked) {
    //         setError('You must accept the terms and conditions.');
    //         return;
    //     }
    //     // Get OS, browser, and version details
    //     const userAgent = navigator.userAgent;
    //     let os = 'Unknown OS';
    //     let browser = 'Unknown Browser';
    //     let version = 'Unknown Version';

    //     // Detect OS
    //     if (userAgent.includes('Windows')) os = 'Windows';
    //     else if (userAgent.includes('Macintosh')) os = 'Mac';
    //     else if (userAgent.includes('Linux')) os = 'Linux';
    //     else if (userAgent.includes('Android')) os = 'Android';
    //     else if (userAgent.includes('iPhone') || userAgent.includes('iPad')) os = 'iOS';

    //     // Detect Browser
    //     // Detect Browser
    //     if (userAgent.includes('Edg/')) {
    //         browser = 'Edge';
    //         version = userAgent.match(/Edg\/([0-9.]+)/)?.[1] || 'Unknown Version';
    //     } else if (userAgent.includes('Chrome')) {
    //         browser = 'Chrome';
    //         version = userAgent.match(/Chrome\/([0-9.]+)/)?.[1] || 'Unknown Version';
    //     } else if (userAgent.includes('Firefox')) {
    //         browser = 'Firefox';
    //         version = userAgent.match(/Firefox\/([0-9.]+)/)?.[1] || 'Unknown Version';
    //     } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
    //         browser = 'Safari';
    //         version = userAgent.match(/Version\/([0-9.]+)/)?.[1] || 'Unknown Version';
    //     } else if (userAgent.includes('MSIE') || userAgent.includes('Trident')) {
    //         browser = 'Internet Explorer';
    //         version = userAgent.match(/(MSIE\s|rv:)([0-9.]+)/)?.[2] || 'Unknown Version';
    //     }

    //     const osBrowserVersion = `${os}_${browser}_${version}`;
    //     // console.log(osBrowserVersion);

    //     const response = await fetch(`${API_BASE_URL}/employee/employeeLogin`, {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/x-www-form-urlencoded',
    //         },
    //         body: new URLSearchParams({
    //             email: email,
    //             os_browser_version: osBrowserVersion,
    //             password: password,
    //         }).toString(),
    //     });

    //     const responseData = await response.json();
    //     if (responseData.success === '1') {
    //         const { Employee, SPOC, Approver1, Approver2, Admin } = responseData.response;
    //         // Collect roles with available access tokens
    //         const roles = [];
    //         if (Employee?.access_token) roles.push({ name: 'Employee', data: Employee });
    //         if (SPOC?.access_token) roles.push({ name: 'SPOC', data: SPOC });
    //         if (Approver1?.access_token) roles.push({ name: 'Approver1', data: Approver1 });
    //         if (Approver2?.access_token) roles.push({ name: 'Approver2', data: Approver2 });
    //         if (Admin?.access_token) roles.push({ name: 'Admin', data: Admin });

    //         if (roles.length > 1) {
    //             const defaultuser = 'user';
    //             localStorage.setItem('user', defaultuser); // Set default user role
    //             setAvailableRoles(roles);
    //             localStorage.setItem('availableRoles', JSON.stringify(roles));
    //             console.log(availableRoles);
    //             setShowRoleDropdown(true);
    //             setModal1(true);
    //         } else if (roles.length === 1) {
    //             navigateToDashboard(roles[0].name, roles[0].data);
    //         } else {
    //             setError('No valid role found');
    //         }
    //     } else {
    //         if (!emailValidated) {
    //             const response = await fetch(`${API_BASE_URL}/employee/employeeLogin`, {
    //                 method: 'POST',
    //                 headers: {
    //                     'Content-Type': 'application/x-www-form-urlencoded',
    //                 },
    //                 body: new URLSearchParams({
    //                     email: email,
    //                     os_browser_version: osBrowserVersion,
    //                     password: password,
    //                 }).toString(),
    //             });

    //             const responseData = await response.json();

    //             if (responseData.success === '1') {
    //                 // OTP sent successfully, store the validation code
    //                 setValidationCode(responseData.response.validation_code);
    //                 setEmailValidated(true);
    //                 setStoredResponseData(responseData);
    //                 const expirationTime = Date.now() + 3 * 60 * 1000; // OTP valid for 5 minutes
    //                 setOtpExpiration(expirationTime);
    //                 setResendOtpMessage(null);
    //                 setShowOtp(true);
    //                 setShowResendOtp(false);
    //                 setMessage('OTP has been sent to registered email id.');
    //                 setError('');
    //             } else {
    //                 setError(responseData.error);
    //                 // setSelectUser(true);
    //                 // console.log(responseData.error)
    //             }
    //         } else {
    //             const currentTime = Date.now();

    //             if (otpExpiration && currentTime > otpExpiration) {
    //                 // OTP has expired
    //                 setShowResendOtp(true);
    //                 return;
    //             }

    //             if (validationCode?.toString().trim() === otp.trim() && storedResponseData) {
    //                 setsuccessfullogin('1');
    //                 const { Employee, SPOC, Approver1, Approver2, Admin } = storedResponseData.response;

    //                 // Collect roles with available access tokens
    //                 const roles = [];
    //                 if (Employee?.access_token) roles.push({ name: 'Employee', data: Employee });
    //                 if (SPOC?.access_token) roles.push({ name: 'SPOC', data: SPOC });
    //                 if (Approver1?.access_token) roles.push({ name: 'Approver1', data: Approver1 });
    //                 if (Approver2?.access_token) roles.push({ name: 'Approver2', data: Approver2 });
    //                 if (Admin?.access_token) roles.push({ name: 'Admin', data: Admin });

    //                 if (roles.length > 1) {
    //                     const defaultuser = 'user';
    //                     localStorage.setItem('user', defaultuser); // Set default user role
    //                     setAvailableRoles(roles);
    //                     localStorage.setItem('availableRoles', JSON.stringify(roles));
    //                     // console.log(availableRoles);
    //                     setShowRoleDropdown(true);
    //                     setModal1(true);
    //                 } else if (roles.length === 1) {
    //                     navigateToDashboard(roles[0].name, roles[0].data);
    //                 } else {
    //                     setError('No valid role found');
    //                 }
    //             } else {
    //                 setError('OTP incorrect');
    //             }
    //         }
    //     }
    // };
    const handlepasswordLogin = async (event: any) => {
        event.preventDefault();
        if (!email || email.trim() === '') {
            setError('Enter the Email ID.');
            return;
        }
        if (password.trim() === '' || !password) {
            setError('Enter the password.');
            return;
        }
        if (!isChecked) {
            setError('You must accept the terms and conditions.');
            return;
        }

        // Get OS, browser, and version details
        const userAgent = navigator.userAgent;
        let os = 'Unknown OS';
        let browser = 'Unknown Browser';
        let version = 'Unknown Version';

        // Detect OS
        if (userAgent.includes('Windows')) os = 'Windows';
        else if (userAgent.includes('Macintosh')) os = 'Mac';
        else if (userAgent.includes('Linux')) os = 'Linux';
        else if (userAgent.includes('Android')) os = 'Android';
        else if (userAgent.includes('iPhone') || userAgent.includes('iPad')) os = 'iOS';

        // Detect Browser
        // Detect Browser
        if (userAgent.includes('Edg/')) {
            browser = 'Edge';
            version = userAgent.match(/Edg\/([0-9.]+)/)?.[1] || 'Unknown Version';
        } else if (userAgent.includes('Chrome')) {
            browser = 'Chrome';
            version = userAgent.match(/Chrome\/([0-9.]+)/)?.[1] || 'Unknown Version';
        } else if (userAgent.includes('Firefox')) {
            browser = 'Firefox';
            version = userAgent.match(/Firefox\/([0-9.]+)/)?.[1] || 'Unknown Version';
        } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
            browser = 'Safari';
            version = userAgent.match(/Version\/([0-9.]+)/)?.[1] || 'Unknown Version';
        } else if (userAgent.includes('MSIE') || userAgent.includes('Trident')) {
            browser = 'Internet Explorer';
            version = userAgent.match(/(MSIE\s|rv:)([0-9.]+)/)?.[2] || 'Unknown Version';
        }

        const osBrowserVersion = `${os}_${browser}_${version}`;
        // console.log(osBrowserVersion);
        if (authMethod == 'password') {
            const response = await fetch(`${API_BASE_URL}/employee/employeeLogin`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    email: email,
                    os_browser_version: osBrowserVersion,
                    password: password,
                }).toString(),
            });

            const responseData = await response.json();


            if (responseData.success === '1') {
                const { Employee, SPOC, Approver1, Approver2, Admin } = responseData.response;
                // Collect roles with available access tokens
                const roles = [];
                if (Employee?.access_token) roles.push({ name: 'Employee', data: Employee });
                if (SPOC?.access_token) roles.push({ name: 'SPOC', data: SPOC });
                if (Approver1?.access_token) roles.push({ name: 'Approver1', data: Approver1 });
                if (Approver2?.access_token) roles.push({ name: 'Approver2', data: Approver2 });
                if (Admin?.access_token) roles.push({ name: 'Admin', data: Admin });

                if (roles.length > 1) {
                    const defaultuser = 'user';
                    localStorage.setItem('user', defaultuser); // Set default user role
                    setAvailableRoles(roles);
                    localStorage.setItem('availableRoles', JSON.stringify(roles));
                    // console.log(availableRoles);
                    setShowRoleDropdown(true);
                    setModal1(true);
                } else if (roles.length === 1) {
                    navigateToDashboard(roles[0].name, roles[0].data);
                } else {
                    setError('No valid role found');
                }
            } else {
                setError(responseData.error);
                // setSelectUser(true);
                // console.log(responseData.error)
            }
        } else {
            if (!emailValidated) {
                const response = await fetch(`${API_BASE_URL}/employee/employeeLogin`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams({
                        email: email,
                        os_browser_version: osBrowserVersion,
                        password: password,
                    }).toString(),
                });

                const responseData = await response.json();

                if (responseData.success === '1') {
                    // OTP sent successfully, store the validation code
                    setValidationCode(responseData.response.validation_code);
                    setEmailValidated(true);
                    setStoredResponseData(responseData);
                    const expirationTime = Date.now() + 3 * 60 * 1000; // OTP valid for 5 minutes
                    setOtpExpiration(expirationTime);
                    setResendOtpMessage(null);
                    setShowOtp(true);
                    setShowResendOtp(false);
                    setMessage('OTP has been sent to registered email id.');
                    setError('');


                } else {
                    setError(responseData.error);
                    // setSelectUser(true);
                    // console.log(responseData.error)
                }
            } else {
                const currentTime = Date.now();

                if (otpExpiration && currentTime > otpExpiration) {
                    // OTP has expired
                    setShowResendOtp(true);
                    return;
                }

                if (validationCode?.toString().trim() === otp.trim() && storedResponseData) {
                    setsuccessfullogin('1');
                    const { Employee, SPOC, Approver1, Approver2, Admin } = storedResponseData.response;

                    // Collect roles with available access tokens
                    const roles = [];
                    if (Employee?.access_token) roles.push({ name: 'Employee', data: Employee });
                    if (SPOC?.access_token) roles.push({ name: 'SPOC', data: SPOC });
                    if (Approver1?.access_token) roles.push({ name: 'Approver1', data: Approver1 });
                    if (Approver2?.access_token) roles.push({ name: 'Approver2', data: Approver2 });
                    if (Admin?.access_token) roles.push({ name: 'Admin', data: Admin });

                    if (roles.length > 1) {
                        const defaultuser = 'user';
                        localStorage.setItem('user', defaultuser); // Set default user role
                        setAvailableRoles(roles);
                        localStorage.setItem('availableRoles', JSON.stringify(roles));
                        // console.log(availableRoles);
                        setShowRoleDropdown(true);
                        setModal1(true);
                    } else if (roles.length === 1) {
                        navigateToDashboard(roles[0].name, roles[0].data);
                    } else {
                        setError('No valid role found');
                    }
                } else {
                    setError('OTP incorrect');
                }
            }
        }
    };
    //    console.log(availableRoles);

    const handleRoleSelection = (selectedRole: any) => {
        navigateToDashboard(selectedRole.name, selectedRole.data);
    };
    // console.log(validationCode);
    const navigateToDashboard = (roleName: string, roleData: any) => {
        const defaultFont = 'Nunito, sans-serif';
        const selectedFont = roleData.font_family && roleData.font_family.trim() !== '' ? roleData.font_family : defaultFont;

        switch (roleName) {
            case 'Employee':
                localStorage.setItem('selectedRoute', '/Employee/Dashboard');
                localStorage.setItem('access_token', roleData.access_token);
                localStorage.setItem('employee_access_token', roleData.access_token);
                localStorage.setItem('token_timestamp', Date.now().toString());
                localStorage.setItem('userName', roleData.employee_name);
                localStorage.setItem('userEmail', roleData.employee_email);
                localStorage.setItem('employee_admin_id', roleData.admin_id);
                localStorage.setItem('employee_group_id', roleData.group_id);
                localStorage.setItem('employee_subgroup_id', roleData.subgroup_id);
                localStorage.setItem('contact', roleData.employee_contact);
                localStorage.setItem('employee_gender', roleData.gender);
                localStorage.setItem('userRole', 'employee');
                localStorage.setItem('employee_emp_id', roleData.emp_id);
                localStorage.setItem('employee_has_assessment_codes', roleData.has_assessment_codes);
                localStorage.setItem('employee_has_project_code', roleData.has_project_code);
                localStorage.setItem('employee_has_auth_level', roleData.has_auth_level);
                localStorage.setItem('employee_has_employee_booking_access', roleData.has_employee_booking_access);
                localStorage.setItem('employee_is_local', roleData.is_local);
                localStorage.setItem('employee_is_outstation', roleData.is_outstation);
                localStorage.setItem('employee_is_bus', roleData.is_bus);
                localStorage.setItem('employee_is_train', roleData.is_train);
                localStorage.setItem('employee_is_hotel', roleData.is_hotel);
                localStorage.setItem('employee_is_flight', roleData.is_flight);
                localStorage.setItem('employee_is_radio', roleData.is_radio);
                localStorage.setItem('employee_userID', roleData.employee_id);
                localStorage.setItem('employee_userName', roleData.employee_name);
                localStorage.setItem('approver1_email', roleData.approver1_email);
                localStorage.setItem('approver1_name', roleData.approver1_name);
                localStorage.setItem('approver1_contact', roleData.approver1_contact);
                localStorage.setItem('approver2_name', roleData.approver2_name);
                localStorage.setItem('approver2_email', roleData.approver2_email);
                localStorage.setItem('approver2_contact', roleData.approver2_contact);
                localStorage.setItem('employee_spoc_name', roleData.spoc_details.spoc_name);
                localStorage.setItem('employee_spoc_contact', roleData.spoc_details.spoc_contact);
                localStorage.setItem('employee_spoc_email', roleData.spoc_details.spoc_email);
                localStorage.setItem('userEmail', roleData.employee_email);
                localStorage.setItem('contact', roleData.employee_contact);
                localStorage.setItem('employee_company_name', roleData.corporate_name);
                localStorage.setItem('currentRole', 'employee');
                localStorage.setItem('employee_designation', roleData.designation);
                localStorage.setItem('employee_department', roleData.department);
                localStorage.setItem('band', roleData.band_name);
                localStorage.setItem('privacy_policy', roleData.privacy_policy);
                localStorage.setItem('faq', roleData.faq);
                localStorage.setItem('relationalship_manager', roleData.relationalship_manager);
                localStorage.setItem('terms_conditions', roleData.terms_conditions);
                localStorage.setItem('employee_has_trip_booking_access', roleData.has_trip_booking_access);
                localStorage.setItem('disclaimer', roleData.disclaimer);
                localStorage.setItem('customer_care', roleData.customer_care);
                localStorage.setItem('employee_web_logo', roleData.website_logo);
                localStorage.setItem('employee_client_name', roleData.client_name);
                localStorage.setItem('employee_colors', JSON.stringify(roleData.colors));
                localStorage.setItem('employee_fontfamily', selectedFont);
                localStorage.setItem('employee_ticket_price', roleData.show_ticket_price);
                localStorage.setItem('billing_date_basis', roleData.billing_date_basis);
                localStorage.setItem('hotel_service_date_basis', roleData.hotel_service_date_basis);
                document.documentElement.style.setProperty('--variable--Card_bgColor', roleData.card_bg_color);
                document.documentElement.style.setProperty('--variable-header-bgcolor', JSON.stringify(roleData.colors.header['Background-color']));
                document.documentElement.style.setProperty('--variable--header--hovercolor', JSON.stringify(roleData.colors.header['hover-color']));
                document.documentElement.style.setProperty('--variable--header--text', JSON.stringify(roleData.colors.header['textColor']));
                document.documentElement.style.setProperty('--variable--body--maincolor', roleData.colors.Body['main color']);
                document.documentElement.style.setProperty('--variable--body--hovercolor', JSON.stringify(roleData.colors.Body['Hover-color']));
                document.documentElement.style.setProperty('--variable--body--title--text', JSON.stringify(roleData.colors.Body['textColor']));
                document.documentElement.style.setProperty('--variable--body--hover--text', JSON.stringify(roleData.colors.Body['textColor2']));
                document.documentElement.style.setProperty('--variable--header--text2', JSON.stringify(roleData.colors.Body['textColor2']));
                document.documentElement.style.setProperty('--variable--header--hovercolor', JSON.stringify(roleData.colors.header['hover-color']));
                document.documentElement.style.setProperty('--variable--footer-maincolor', JSON.stringify(roleData.colors.footerContent['mainColor']));
                document.documentElement.style.setProperty('--variable--footer-text', JSON.stringify(roleData.colors.footerContent['textColor']));
                document.documentElement.style.setProperty('--variable--footer-text2', JSON.stringify(roleData.colors.footerContent['textColor2']));
                document.documentElement.style.setProperty('--variable--pie--shade1', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor1']));
                document.documentElement.style.setProperty('--variable--pie--shade2', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor2']));
                document.documentElement.style.setProperty('--variable--pie--shade3', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor3']));
                document.documentElement.style.setProperty('--variable--pie--shade4', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor4']));
                document.documentElement.style.setProperty('--variable--pie--shade5', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor5']));
                // document.documentElement.style.setProperty('--variable--fontFamily', roleData.font_family);
                document.documentElement.style.setProperty('--variable--fontFamily', selectedFont);

                navigate('/Employee/Dashboard', { replace: true });
                break;
            case 'SPOC':
                localStorage.setItem('access_token', roleData.access_token);
                localStorage.setItem('selectedRoute', '/Spoc/Dashboard');
                localStorage.setItem('spoc_access_token', roleData.access_token);
                localStorage.setItem('token_timestamp', Date.now().toString());
                localStorage.setItem('spoc_has_assessment_codes', roleData.has_assessment_codes);
                localStorage.setItem('spoc_has_project_code', roleData.has_project_code);
                localStorage.setItem('spoc_has_auth_level', roleData.has_auth_level);
                localStorage.setItem('spoc_group_id', roleData.group_id);
                localStorage.setItem('spoc_subgroup_id', roleData.subgroup_id);
                localStorage.setItem('spoc_has_single_employee', roleData.has_single_employee);
                localStorage.setItem('spoc_admin_id', roleData.admin_id);
                localStorage.setItem('spoc_is_radio', roleData.is_radio);
                localStorage.setItem('spoc_is_local', roleData.is_local);
                localStorage.setItem('spoc_is_outstation', roleData.is_outstation);
                localStorage.setItem('spoc_is_bus', roleData.is_bus);
                localStorage.setItem('spoc_is_train', roleData.is_train);
                localStorage.setItem('spoc_is_hotel', roleData.is_hotel);
                localStorage.setItem('spoc_is_meal', roleData.is_meal);
                localStorage.setItem('spoc_is_flight', roleData.is_flight);
                localStorage.setItem('spoc_is_frro', roleData.is_frro);
                localStorage.setItem('spoc_budget', roleData.budget);
                localStorage.setItem('userRole', 'spoc');
                localStorage.setItem('spoc_id', roleData.id);
                localStorage.setItem('currentRole', 'spoc');
                localStorage.setItem('spoc_userName', roleData.employee_name);
                localStorage.setItem('approver1_email', roleData.approver1_email);
                localStorage.setItem('approver1_name', roleData.approver1_name);
                localStorage.setItem('approver1_contact', roleData.approver1_contact);
                localStorage.setItem('approver2_name', roleData.approver2_name);
                localStorage.setItem('approver2_email', roleData.approver2_email);
                localStorage.setItem('approver2_contact', roleData.approver2_contact);
                localStorage.setItem('userEmail', roleData.email);
                localStorage.setItem('spoc_company_name', roleData.corporate_name);
                localStorage.setItem('spoc_web_logo', roleData.website_logo);
                localStorage.setItem('spoc_client_name', roleData.client_name);
                localStorage.setItem('contact', roleData.user_contact);
                localStorage.setItem('privacy_policy', roleData.privacy_policy);
                localStorage.setItem('faq', roleData.faq);
                localStorage.setItem('spoc_has_trip_booking_access', roleData.has_trip_booking_access);
                localStorage.setItem('relationalship_manager', roleData.relationalship_manager);
                localStorage.setItem('terms_conditions', roleData.terms_conditions);
                localStorage.setItem('disclaimer', roleData.disclaimer);
                localStorage.setItem('customer_care', roleData.customer_care);
                localStorage.setItem('spoc_colors', JSON.stringify(roleData.colors));
                localStorage.setItem('spoc_fontfamily', selectedFont);
                localStorage.setItem('spoc_ticket_price', roleData.show_ticket_price);
                localStorage.setItem('billing_date_basis', roleData.billing_date_basis);
                localStorage.setItem('hotel_service_date_basis', roleData.hotel_service_date_basis);
                document.documentElement.style.setProperty('--variable--Card_bgColor', roleData.card_bg_color);
                document.documentElement.style.setProperty('--variable-header-bgcolor', JSON.stringify(roleData.colors.header['Background-color']));
                document.documentElement.style.setProperty('--variable--header--hovercolor', JSON.stringify(roleData.colors.header['hover-color']));
                document.documentElement.style.setProperty('--variable--body--maincolor', JSON.stringify(roleData.colors.Body['main color']));
                document.documentElement.style.setProperty('--variable--header--text', JSON.stringify(roleData.colors.header['textColor']));
                document.documentElement.style.setProperty('--variable--body--hovercolor', JSON.stringify(roleData.colors.Body['Hover-color']));
                document.documentElement.style.setProperty('--variable--body--title--text', JSON.stringify(roleData.colors.Body['textColor']));
                document.documentElement.style.setProperty('--variable--body--hover--text', JSON.stringify(roleData.colors.Body['textColor2'])); document.documentElement.style.setProperty('--variable--header--text2', JSON.stringify(roleData.colors.Body['textColor2']));
                document.documentElement.style.setProperty('--variable--header--hovercolor', JSON.stringify(roleData.colors.header['hover-color']));
                document.documentElement.style.setProperty('--variable--footer-maincolor', JSON.stringify(roleData.colors.footerContent['mainColor']));
                document.documentElement.style.setProperty('--variable--footer-text', JSON.stringify(roleData.colors.footerContent['textColor']));
                document.documentElement.style.setProperty('--variable--footer-text2', JSON.stringify(roleData.colors.footerContent['textColor2']));
                document.documentElement.style.setProperty('--variable--pie-shade1', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor1']));
                document.documentElement.style.setProperty('--variable--pie-shade2', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor2']));
                document.documentElement.style.setProperty('--variable--pie-shade3', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor3']));
                document.documentElement.style.setProperty('--variable--pie-shade4', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor4']));
                document.documentElement.style.setProperty('--variable--pie-shade5', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor5']));
                // document.documentElement.style.setProperty('--variable--fontFamily', roleData.font_family);

                document.documentElement.style.setProperty('--variable--fontFamily', selectedFont);

                navigate('/Spoc/Dashboard', { replace: true });
                break;
            case 'Approver1':
                localStorage.setItem('access_token', roleData.access_token);
                localStorage.setItem('approver1_access_token', roleData.access_token);
                localStorage.setItem('token_timestamp', Date.now().toString());
                localStorage.setItem('approver1_userName', roleData.employee_name);
                localStorage.setItem('userEmail', roleData.email);
                localStorage.setItem('contact', roleData.contact_no);
                localStorage.setItem('spoc_access_token', roleData.access_token);
                localStorage.setItem('userRole', 'approver1');
                localStorage.setItem('approver1_company_name', roleData.corporate_name);
                localStorage.setItem('approver1_admin_id', roleData.admin_id);
                localStorage.setItem('has_auth_level_after_options', roleData.has_auth_level_after_options);
                localStorage.setItem('approver1_has_trip_booking_access', roleData.has_trip_booking_access);
                localStorage.setItem('currentRole', 'approver1');
                localStorage.setItem('approver1_web_logo', roleData.website_logo);
                localStorage.setItem('approver1_client_name', roleData.client_name);
                localStorage.setItem('privacy_policy', roleData.privacy_policy);
                localStorage.setItem('faq', roleData.faq);
                localStorage.setItem('relationalship_manager', roleData.relationalship_manager);
                localStorage.setItem('terms_conditions', roleData.terms_conditions);
                localStorage.setItem('disclaimer', roleData.disclaimer);
                localStorage.setItem('customer_care', roleData.customer_care);
                localStorage.setItem('approver1_colors', JSON.stringify(roleData.colors));
                localStorage.setItem('approver1_fontfamily', selectedFont);
                localStorage.setItem('approver1_ticket_price', roleData.show_ticket_price);
                localStorage.setItem('billing_date_basis', roleData.billing_date_basis);
                localStorage.setItem('hotel_service_date_basis', roleData.hotel_service_date_basis);
                document.documentElement.style.setProperty('--variable--Card_bgColor', roleData.card_bg_color);
                document.documentElement.style.setProperty('--variable-header-bgcolor', JSON.stringify(roleData.colors.header['Background-color']));
                document.documentElement.style.setProperty('--variable--header--hovercolor', JSON.stringify(roleData.colors.header['hover-color']));
                document.documentElement.style.setProperty('--variable--body--maincolor', JSON.stringify(roleData.colors.Body['main color']));
                document.documentElement.style.setProperty('--variable--header--text', JSON.stringify(roleData.colors.header['textColor']));
                document.documentElement.style.setProperty('--variable--body--hovercolor', JSON.stringify(roleData.colors.Body['Hover-color']));
                document.documentElement.style.setProperty('--variable--body--title--text', JSON.stringify(roleData.colors.Body['textColor']));
                document.documentElement.style.setProperty('--variable--body--hover--text', JSON.stringify(roleData.colors.Body['textColor2'])); document.documentElement.style.setProperty('--variable--header--text2', JSON.stringify(roleData.colors.Body['textColor2']));
                document.documentElement.style.setProperty('--variable--header--hovercolor', JSON.stringify(roleData.colors.header['hover-color']));
                document.documentElement.style.setProperty('--variable--footer-maincolor', JSON.stringify(roleData.colors.footerContent['mainColor']));
                document.documentElement.style.setProperty('--variable--footer-text', JSON.stringify(roleData.colors.footerContent['textColor']));
                document.documentElement.style.setProperty('--variable--footer-text2', JSON.stringify(roleData.colors.footerContent['textColor2']));
                document.documentElement.style.setProperty('--variable--pie-shade1', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor1']));
                document.documentElement.style.setProperty('--variable--pie-shade2', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor2']));
                document.documentElement.style.setProperty('--variable--pie-shade3', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor3']));
                document.documentElement.style.setProperty('--variable--pie-shade4', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor4']));
                document.documentElement.style.setProperty('--variable--pie-shade5', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor5']));
                // document.documentElement.style.setProperty('--variable--fontFamily', roleData.font_family);
                document.documentElement.style.setProperty('--variable--fontFamily', selectedFont);

                navigate('/Approver1/Dashboard', { replace: true });
                break;
            case 'Approver2':
                localStorage.setItem('access_token', roleData.access_token);
                localStorage.setItem('approver2_access_token', roleData.access_token);
                localStorage.setItem('token_timestamp', Date.now().toString());
                localStorage.setItem('approver2_userName', roleData.employee_name);
                localStorage.setItem('userEmail', roleData.email);
                localStorage.setItem('contact', roleData.contact_no);
                localStorage.setItem('approver2_company_name', roleData.corporate_name);
                localStorage.setItem('approver2_access_token', roleData.access_token);
                localStorage.setItem('userRole', 'approver2');
                localStorage.setItem('approver2_admin_id', roleData.admin_id);
                localStorage.setItem('currentRole', 'approver2');
                localStorage.setItem('has_auth_level_after_options', roleData.has_auth_level_after_options);
                localStorage.setItem('approver2_has_trip_booking_access', roleData.has_trip_booking_access);
                localStorage.setItem('approver2_web_logo', roleData.website_logo);
                localStorage.setItem('approver2_client_name', roleData.client_name);
                localStorage.setItem('privacy_policy', roleData.privacy_policy);
                localStorage.setItem('faq', roleData.faq);
                localStorage.setItem('relationalship_manager', roleData.relationalship_manager);
                localStorage.setItem('terms_conditions', roleData.terms_conditions);
                localStorage.setItem('disclaimer', roleData.disclaimer);
                localStorage.setItem('customer_care', roleData.customer_care);
                localStorage.setItem('approver2_colors', JSON.stringify(roleData.colors));
                localStorage.setItem('approver2_fontfamily', selectedFont);
                localStorage.setItem('approver2_ticket_price', roleData.show_ticket_price);
                localStorage.setItem('billing_date_basis', roleData.billing_date_basis);
                localStorage.setItem('hotel_service_date_basis', roleData.hotel_service_date_basis);
                document.documentElement.style.setProperty('--variable--Card_bgColor', roleData.card_bg_color);
                document.documentElement.style.setProperty('--variable-header-bgcolor', JSON.stringify(roleData.colors.header['Background-color']));
                document.documentElement.style.setProperty('--variable--header--hovercolor', JSON.stringify(roleData.colors.header['hover-color']));
                document.documentElement.style.setProperty('--variable--body--maincolor', JSON.stringify(roleData.colors.Body['main color']));
                document.documentElement.style.setProperty('--variable--body--hovercolor', JSON.stringify(roleData.colors.Body['Hover-color']));
                document.documentElement.style.setProperty('--variable--header--text', JSON.stringify(roleData.colors.header['textColor']));
                document.documentElement.style.setProperty('--variable--body--title--text', JSON.stringify(roleData.colors.Body['textColor']));
                document.documentElement.style.setProperty('--variable--body--hover--text', JSON.stringify(roleData.colors.Body['textColor2'])); document.documentElement.style.setProperty('--variable--header--text2', JSON.stringify(roleData.colors.Body['textColor2']));
                document.documentElement.style.setProperty('--variable--header--hovercolor', JSON.stringify(roleData.colors.header['hover-color']));
                document.documentElement.style.setProperty('--variable--footer-maincolor', JSON.stringify(roleData.colors.footerContent['mainColor']));
                document.documentElement.style.setProperty('--variable--footer-text', JSON.stringify(roleData.colors.footerContent['textColor']));
                document.documentElement.style.setProperty('--variable--footer-text2', JSON.stringify(roleData.colors.footerContent['textColor2']));
                document.documentElement.style.setProperty('--variable--pie-shade1', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor1']));
                document.documentElement.style.setProperty('--variable--pie-shade2', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor2']));
                document.documentElement.style.setProperty('--variable--pie-shade3', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor3']));
                document.documentElement.style.setProperty('--variable--pie-shade4', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor4']));
                document.documentElement.style.setProperty('--variable--pie-shade5', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor5']));
                // document.documentElement.style.setProperty('--variable--fontFamily', roleData.font_family);
                document.documentElement.style.setProperty('--variable--fontFamily', selectedFont);

                navigate('/Approver2/Dashboard', { replace: true });
                // console.log(roleData.website_logo)
                break;
            case 'Admin':
                localStorage.setItem('access_token', roleData.access_token);
                localStorage.setItem('admin_access_token', roleData.access_token);
                localStorage.setItem('admin_userName', roleData.employee_name);
                localStorage.setItem('userEmail', roleData.email);
                localStorage.setItem('contact', roleData.employee_contact);
                localStorage.setItem('token_timestamp', Date.now().toString());
                localStorage.setItem('admin_admin_id', roleData.admin_id);
                localStorage.setItem('userRole', 'admin');
                localStorage.setItem('admin_company_name', roleData.corporate_name);
                localStorage.setItem('admin_has_assessment_codes', roleData.has_assessment_codes);
                localStorage.setItem('admin_has_project_code', roleData.has_project_code);
                localStorage.setItem('has_assessment_code_validity', roleData.has_assessment_code_validity);
                localStorage.setItem('admin_has_auth_level', roleData.has_auth_level);
                localStorage.setItem('admin_has_trip_booking_access', roleData.has_trip_booking_access);
                localStorage.setItem('currentRole', 'admin');
                localStorage.setItem('privacy_policy', roleData.privacy_policy);
                localStorage.setItem('faq', roleData.faq);
                localStorage.setItem('relationalship_manager', roleData.relationalship_manager);
                localStorage.setItem('terms_conditions', roleData.terms_conditions);
                localStorage.setItem('disclaimer', roleData.disclaimer);
                localStorage.setItem('customer_care', roleData.customer_care);
                localStorage.setItem('admin_has_reporting_manager', roleData.has_reporting_manager);
                localStorage.setItem('admin_web_logo', roleData.website_logo);
                localStorage.setItem('admin_client_name', roleData.client_name);
                localStorage.setItem('admin_has_admin_approve', roleData.has_admin_approve);
                localStorage.setItem('admin_has_biiling', roleData.has_billing_admin_auth_level);
                localStorage.setItem('admin_colors', JSON.stringify(roleData.colors));
                localStorage.setItem('admin_fontfamily', selectedFont);
                localStorage.setItem('admin_ticket_price', roleData.show_ticket_price);
                localStorage.setItem('billing_date_basis', roleData.billing_date_basis);
                localStorage.setItem('hotel_service_date_basis', roleData.hotel_service_date_basis);
                document.documentElement.style.setProperty('--variable--Card_bgColor', roleData.card_bg_color);
                document.documentElement.style.setProperty('--variable-header-bgcolor', JSON.stringify(roleData.colors.header['Background-color']));
                document.documentElement.style.setProperty('--variable--header--hovercolor', JSON.stringify(roleData.colors.header['hover-color']));
                document.documentElement.style.setProperty('--variable--body--maincolor', JSON.stringify(roleData.colors.Body['main color']));
                document.documentElement.style.setProperty('--variable--body--hovercolor', JSON.stringify(roleData.colors.Body['Hover-color']));
                document.documentElement.style.setProperty('--variable--header--text', JSON.stringify(roleData.colors.header['textColor']));
                document.documentElement.style.setProperty('--variable--body--title--text', JSON.stringify(roleData.colors.Body['textColor']));
                document.documentElement.style.setProperty('--variable--body--hover--text', JSON.stringify(roleData.colors.Body['textColor2']));

                document.documentElement.style.setProperty('--variable--header--text2', JSON.stringify(roleData.colors.Body['textColor2']));
                document.documentElement.style.setProperty('--variable--header--hovercolor', JSON.stringify(roleData.colors.header['hover-color']));
                document.documentElement.style.setProperty('--variable--footer-maincolor', JSON.stringify(roleData.colors.footerContent['mainColor']));
                document.documentElement.style.setProperty('--variable--footer-text', JSON.stringify(roleData.colors.footerContent['textColor']));
                document.documentElement.style.setProperty('--variable--footer-text2', JSON.stringify(roleData.colors.footerContent['textColor2']));
                document.documentElement.style.setProperty('--variable--pie-shade1', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor1']));
                document.documentElement.style.setProperty('--variable--pie-shade2', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor2']));
                document.documentElement.style.setProperty('--variable--pie-shade3', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor3']));
                document.documentElement.style.setProperty('--variable--pie-shade4', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor4']));
                document.documentElement.style.setProperty('--variable--pie-shade5', JSON.stringify(roleData.colors.Pie_chart_color['shadeColor5']));
                document.documentElement.style.setProperty('--variable--fontFamily', selectedFont);

                // console.log(roleData.website_logo)

                navigate('/Admin/Dashboard', { replace: true });
                break;
            default:
                setError('Invalid role selected');
        }
    };

    const hideOtp = async (event: any) => {
        setSelectUser(true);
        setError('');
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
        setOtp('');
        setError('');
        setMessage('');
        setIsChecked(false);

    };
    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds}`;
    };
    const handleAlert = (event: any) => {
        event.preventDefault();

        Swal.fire({
            title: 'Are you sure?',
            text: 'Do you really want to exit?',
            // icon: 'warning',
            showCancelButton: true, // Shows the "No" button
            confirmButtonColor: '#785eff', // Color for "Yes" button
            cancelButtonColor: '#d33', // Color for "No" button
            confirmButtonText: 'Yes, exit!',
            cancelButtonText: 'No, stay',
            customClass: 'sweet-alerts',
        }).then((result) => {
            if (result.isConfirmed) {
                // User clicked "Yes"
                localStorage.clear();
                window.location.reload(); // Reloads the page
            } else {
                // User clicked "No" or dismissed the alert
            }
        });
    };

    return (
        <div>
            <div className="relative flex  items-center justify-center  bg-cover bg-center bg-no-repeat dark:bg-[#060818] sm:px-16">
                <div className="relative flex w-full max-w-[1502px] flex-col justify-between overflow-hidden rounded-md bg-white/60 backdrop-blur-lg dark:bg-black/50 lg:min-h-[2px] lg:flex-row lg:gap-10 xl:gap-0">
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
                            {passwormessage && (
                                <div className={`alert alert-success`} role="alert">
                                    {passwormessage}
                                </div>
                            )}
                            {Chnagedpassword && (
                                <div className={`alert alert-success`} role="alert">
                                    {Chnagedpassword}
                                </div>
                            )}
                            <div className="mb-6">
                                {Successfulllogin == '0' && !showRoleDropdown && (
                                    <h1 className="text-3xl font-extrabold uppercase !leading-snug  md:text-4xl" style={{ color: '#785eff' }}>
                                        Sign in
                                    </h1>
                                )}
                                {Successfulllogin == '0' && !showRoleDropdown && (
                                    <div className="flex my-2 gap-4">
                                        <label className="flex items-center">
                                            <input type="radio" value="otp" checked={authMethod === 'otp'} onChange={() => handleAuthMethodChange('otp')} />
                                            <span className="ml-2">Sign in with OTP</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input type="radio" value="password" checked={authMethod === 'password'} onChange={() => handleAuthMethodChange('password')} />
                                            <span className="ml-2">Sign in with Password</span>
                                        </label>
                                    </div>
                                )}
                                {!showOtp && !selectUser && !showRoleDropdown && (
                                    <p className="text-base font-bold leading-normal text-white-dark ">{authMethod == 'otp' ? 'Enter your Email' : 'Enter your Email & Password'}</p>
                                )}
                                {Successfulllogin == '0' && <>{showOtp && <p className="text-base font-bold leading-normal text-white-dark ">Enter your OTP</p>}</>}
                                {/* {showRoleDropdown && !showOtp && <p className="text-base font-bold leading-normal text-white-dark ">Please Select The Role </p>} */}
                            </div>

                            <form className="space-y-5 dark:text-white">
                                {/* Email Input Section */}
                                {!showOtp && !showRoleDropdown && (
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
                                {!showRoleDropdown && authMethod == 'password' && (
                                    <>
                                        <div>
                                            <label htmlFor="password" className="text-sm">
                                                Password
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
                                                    <IconLock fill={true} className="w-5 h-5" />
                                                </span>
                                                <button type="button" className="absolute end-4 top-1/2 -translate-y-1/2" onClick={togglePasswordVisibility}>
                                                    {showPassword ? <FontAwesomeIcon icon={faEye} style={{ width: '13px' }} /> : <FontAwesomeIcon icon={faEyeSlash} style={{ width: '13px' }} />}
                                                </button>
                                            </div>
                                        </div>
                                        <Link to="/Forgot" className="text-primary underline transition hover:text-black dark:hover:text-white">
                                            Forgot Password
                                        </Link>
                                    </>
                                )}

                                {/* OTP Input Section */}
                                {authMethod == 'otp' && showOtp && !showRoleDropdown && (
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
                                                    `Resend OTP in ${formatTime(timeLeft)}`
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

                                {resendOtpMessage && (
                                    <div className={`alert alert-success`} role="alert">
                                        {resendOtpMessage}
                                    </div>
                                )}

                                {/* Checkbox for Terms & Conditions */}
                                {!showRoleDropdown && !showOtp && (
                                    <p className="text-center">
                                        <input type="checkbox" className="form-checkbox w-4 h-4" onChange={handleCheckboxChange} />I accept all the{' '}
                                        <a href="https://cotrav.co/terms-and-conditions" style={{ color: 'blue' }}>
                                            Terms & Conditions
                                        </a>
                                    </p>
                                )}
                                {/* Success Message */}
                                {showMessage && showOtp && !showRoleDropdown && (
                                    <div className={`alert alert-success`} role="alert">
                                        {message}
                                    </div>
                                )}

                                {/* {!showOtp && !showRoleDropdown && authMethod == 'otp' ? (
                                    <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handleLogin}>
                                        Verify Email
                                    </button>
                                ) : authMethod == 'password' && !showRoleDropdown ? (
                                    <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handlepasswordLogin}>
                                        Sign In
                                    </button>
                                ) : null} */}
                                {!showOtp && !showRoleDropdown && authMethod == 'otp' ? (
                                    <button
                                        type="submit"
                                        className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]"
                                        onClick={handleLogin}
                                        disabled={isSendingOtp} // Disable button while loading
                                    >
                                        {isSendingOtp ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                                                </svg>
                                                Sending OTP...
                                            </span>
                                        ) : (
                                            'Verify Email'
                                        )}
                                    </button>
                                ) : authMethod == 'password' && !showRoleDropdown ? (
                                    <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handlepasswordLogin}>
                                        Sign In
                                    </button>
                                ) : null}

                                <div className="mb-5">
                                    <Transition appear show={modal1} as={Fragment}>
                                        <Dialog as="div" open={modal1} onClose={() => { }}>
                                            <Transition.Child
                                                as={Fragment}
                                                enter="ease-out duration-300"
                                                enterFrom="opacity-0"
                                                enterTo="opacity-100"
                                                leave="ease-in duration-200"
                                                leaveFrom="opacity-100"
                                                leaveTo="opacity-0"
                                            >
                                                <div className="fixed inset-0" />
                                            </Transition.Child>
                                            <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                                                <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '30%', margin: 'auto' }}>
                                                    <Transition.Child
                                                        as={Fragment}
                                                        enter="ease-out duration-330"
                                                        enterFrom="opacity-0 scale-95"
                                                        enterTo="opacity-100 scale-100"
                                                        leave="ease-in duration-200"
                                                        leaveFrom="opacity-100 scale-100"
                                                        leaveTo="opacity-0 scale-95"
                                                    >
                                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                                            <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                                                <div className="text-sm font-bold">Select Role</div>
                                                                <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleAlert(event)}>
                                                                    <IconX />
                                                                </button>
                                                            </div>
                                                            <div className="button-container flex flex-row gap-3 justify-center mb-2 px-3 py-2 flex-wrap">
                                                                {availableRoles.map((role, index) => (
                                                                    <button
                                                                        key={index}
                                                                        onClick={() => handleRoleSelection(role)}
                                                                        className="flex items-center justify-center px-2 py-2 btn-success button_color text-white transition-all"
                                                                        style={{ flexGrow: 0, minWidth: '30%' }}
                                                                    >
                                                                        {role.name}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </Dialog.Panel>
                                                    </Transition.Child>
                                                </div>
                                            </div>
                                        </Dialog>
                                    </Transition>
                                </div>

                                {authMethod == 'otp' && showOtp && !showRoleDropdown && (
                                    <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handleLogin}>
                                        Verify OTP
                                    </button>
                                )}

                                {!showRoleDropdown && error && <div className="text-red-500 text-xs">{error}</div>}
                                <div className="text-center dark:text-white">
                                    {selectedRole && (
                                        <Link to="/Forgot" className="text-primary underline transition hover:text-black dark:hover:text-white">
                                            Forgot Password
                                        </Link>
                                    )}

                                    {selectUser && !showRoleDropdown && (
                                        <a href="#" onClick={handleBack} className="text-primary underline transition hover:text-black dark:hover:text-white">
                                            Back
                                        </a>
                                    )}
                                </div>

                                {showOtp && !showRoleDropdown && (
                                    <div className="text-center mt-4">
                                        <a href="#" onClick={handleBack} className="text-primary underline transition hover:text-black dark:hover:text-white">
                                            Back
                                        </a>
                                    </div>
                                )}
                                {role && !selectUser && (
                                    <div className="text-center mt-4">
                                        <a href="#" onClick={hideOtp} className="text-primary underline transition hover:text-black dark:hover:text-white">
                                            Select Role
                                        </a>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TCSlogin;
