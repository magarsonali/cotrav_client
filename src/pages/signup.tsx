import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../store';
import { Fragment, useEffect, useState } from 'react';
import { setPageTitle, toggleRTL } from '../store/themeConfigSlice';
import Dropdown from '../components/Dropdown';
import i18next from 'i18next';
import IconCaretDown from '../components/Icon/IconCaretDown';
import IconMail from '../components/Icon/IconMail';
import { Dialog, Tab, Transition } from '@headlessui/react';
import IconChatNotification from '../components/Icon/IconChatNotification';
import IconPhone from '../components/Icon/IconPhone';
import IconUser from '../components/Icon/IconUser';
import IconMapPin from '../components/Icon/IconMapPin';
import IconBook from '../components/Icon/IconBook';
import { API_BASE_URL } from './API';
import IconX from '../components/Icon/IconX';
import Swal from 'sweetalert2';
import { Controller, useForm } from 'react-hook-form';
import { cl } from '@fullcalendar/core/internal-common';
interface InputState {
    Location: string;
    Location2: string;
    Company_name: string;
    Company_name2:string;
    contact: string;
    contact2:string;
    contact_person: string;
    contact_person2:string;
    email: string;
    email2:string;
    client_type: string;
    client_type2:string;
    remark: string;
    remark2:string;
}
const RecoverIdBox = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Sign up'));
    });
    const navigate = useNavigate();
    const [reqerrors, setReqErrors] = useState<Partial<InputState>>({});
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const setLocale = (flag: string) => {
        setFlag(flag);
        if (flag.toLowerCase() === 'ae') {
            dispatch(toggleRTL('rtl'));
        } else {
            dispatch(toggleRTL('ltr'));
        }
    };
    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
        clearErrors,
    } = useForm();
    const {
        register:register2,
        handleSubmit:handleSubmit2,
        formState: { errors :errors2},
        // control,
        clearErrors : clearErrors2,
    } = useForm();
    const [modal1, setModal1] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [clientType, setClientType] = useState<string>('client'); 
    const [clientType2, setClientType2] = useState<string>(''); 
    const [error, setError] = useState('');
    const [error2, setError2] = useState('');
    const [flag, setFlag] = useState(themeConfig.locale);
    const handleCheckboxChange = (e: any) => {
        setIsChecked(e.target.checked);
        if (e.target.checked) {
            setError('');
        }
    };
    const handleCheckboxChange2 = (e: any) => {
        setIsChecked(e.target.checked);
        if (e.target.checked) {
            setError2('');
        }
    };
    const [InputValues, setInputValues] = useState<InputState>({
        Location: '',
        Company_name: '',
        contact: '',
        contact_person: '',
        client_type: '',
        remark: '',
        email: '',
        Location2: '',
        Company_name2: '',
        contact2: '',
        contact_person2: '',
        client_type2: '',
        remark2: '',
        email2: '',
    });
    
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    
    const handleSignup = async () => {
        // event.preventDefault();

        try {
            if (!isChecked) {
                setError('You must accept the terms and conditions.');
                return;
            }

            const formData = new URLSearchParams();
            const base_url = API_BASE_URL;
            formData.append('company_name', InputValues.Company_name);
            formData.append('location', InputValues.Location);
            formData.append('name', InputValues.contact_person);
            formData.append('contact', InputValues.contact);
            formData.append('email', InputValues.email);
            formData.append('remark', InputValues.remark);
            formData.append('client_type', clientType); 
            formData.append('base_url', base_url); 
            formData.append('lead_source', '');
            console.log(formData.toString());

            const response = await fetch(`${API_BASE_URL}/public_forms/clientSignupRequest`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            const data = await response.json();
            // console.log(data);

            // Safely check if data.response exists and is not null
            const dataError = data?.response?.error || 'Unknown error';

            if (response.ok && data.success === '1') {
                // Show SweetAlert for success
                setInputValues({
                    Location: '',
                    Company_name: '',
                    contact: '',
                    contact_person: '',
                    client_type: '',
                    remark: '',
                    email: '',
                    Location2: '',
                    Company_name2: '',
                    contact2: '',
                    contact_person2: '',
                    client_type2: '',
                    remark2: '',
                    email2: '',
                })
                await Swal.fire({
                    title: 'Success!',
                    text: 'Sign up request sent successfully',
                    icon: 'success', // Use 'success' for green checkmark

                    customClass: 'sweet-alerts',
                });
            } else {
                // Show the error message if available, otherwise show a default message
                alert(dataError);
            }
        } catch (error) {
            console.log(error);
            alert('An error occurred. Please try again.');
        }
    };
    const handleSignup2 = async () => {
        // event.preventDefault();

        try {
            if (!isChecked) {
                setError2('You must accept the terms and conditions.');
                return;
            }

            const formData = new URLSearchParams();
            const base_url2 = API_BASE_URL;
            formData.append('company_name', InputValues.Company_name2);
            formData.append('location', InputValues.Location2);
            formData.append('name', InputValues.contact_person2);
            formData.append('contact', InputValues.contact2);
            formData.append('email', InputValues.email2);
            formData.append('remark', InputValues.remark2);
            formData.append('client_type', clientType2); 
            formData.append('base_url', base_url2); 
            formData.append('lead_source', '');
            console.log(formData.toString());

            const response = await fetch(`${API_BASE_URL}/public_forms/vendorSignupRequest`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            const data = await response.json();
            // console.log(data);

            // Safely check if data.response exists and is not null
            const dataError = data?.response?.error || 'Unknown error';

            if (response.ok && data.success === '1') {
                // Show SweetAlert for success
                setInputValues({
                    Location: '',
                    Company_name: '',
                    contact: '',
                    contact_person: '',
                    client_type: '',
                    remark: '',
                    email: '',
                    Location2: '',
                    Company_name2: '',
                    contact2: '',
                    contact_person2: '',
                    client_type2: '',
                    remark2: '',
                    email2: '',
                })
                await Swal.fire({
                    title: 'Success!',
                    text: 'Sign up request sent successfully',
                    icon: 'success', // Use 'success' for green checkmark

                    customClass: 'sweet-alerts',
                });
            } else {
                // Show the error message if available, otherwise show a default message
                alert(dataError);
            }
        } catch (error) {
            console.log(error);
            alert('An error occurred. Please try again.');
        }
    };

    const handleKeypress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const charCode = e.charCode;

        // Allow only digits (0-9)
        if (charCode < 48 || charCode > 57) {
            e.preventDefault();
            return;
        }

        const inputTarget = e.target as HTMLInputElement;
        const value = inputTarget.value;

        // Limit input to 10 digits
        if (value.length >= 10) {
            e.preventDefault();
            return;
        }
    };
    return (
        <div>
         
            <div className="absolute inset-0">{/* <img src="/assets/images/auth/bg-gradient.png" alt="image" className="h-full w-full object-cover" /> */}</div>

            <div className="relative flex min-h-screen items-center justify-center  bg-cover bg-center bg-no-repeat px-6 py-10 dark:bg-[#060818] sm:px-16">
                {/* <img src="/assets/images/auth/coming-soon-object1.png" alt="image" className="absolute left-0 top-1/2 h-full max-h-[893px] -translate-y-1/2" />
                <img src="/assets/images/auth/coming-soon-object2.png" alt="image" className="absolute left-24 top-0 h-40 md:left-[30%]" />
                <img src="/assets/images/auth/coming-soon-object3.png" alt="image" className="absolute right-0 top-0 h-[300px]" />
                <img src="/assets/images/auth/polygon-object.svg" alt="image" className="absolute bottom-0 end-[28%]" /> */}
                <div className="relative w-full max-w-[670px] rounded-md bg-[linear-gradient(45deg,#fff9f9_0%,rgba(255,255,255,0)_25%,rgba(255,255,255,0)_75%,_#fff9f9_100%)] p-2 dark:bg-[linear-gradient(52.22deg,#0E1726_0%,rgba(14,23,38,0)_18.66%,rgba(14,23,38,0)_51.04%,rgba(14,23,38,0)_80.07%,#0E1726_100%)]">
                    <div className="panel">
                        <h5 className="mb-4 text-lg font-medium justify-center text-center">Sign up</h5>
                        <Tab.Group>
                            <Tab.List className="mt-3 flex flex-wrap justify-between space-x-2 rtl:space-x-reverse ">
                                <Tab as={Fragment}>
                                    {({ selected }) => (
                                        <div className="flex-auto text-center !outline-none ">
                                            <button
                                                className={`${selected ? 'btn btn-gradient text-white !outline-none' : ''}
                                                
                                                    before:inline-block' -mb-[1px] block rounded p-3.5 py-2 hover:btn-gradient hover:text-white`}
                                                    onClick={() => setClientType('client')} // Set client type for this tab
                                                style={{ width: '100%' }}
                                            >
                                                Sign up for Client
                                            </button>
                                        </div>
                                    )}
                                </Tab>
                                <Tab as={Fragment}>
                                    {({ selected }) => (
                                        <div className="flex-auto text-center !outline-none">
                                            <button
                                                className={`${selected ? 'btn btn-gradient text-white !outline-none' : ''}
                                                    before:inline-block' -mb-[1px] block rounded p-3.5 py-2 hover:btn-gradient hover:text-white`}
                                                style={{ width: '100%' }}
                                                onClick={() => setClientType2('vendor')} // Set client type for this tab
                                            >
                                                Sign up for Vendor / Operator
                                            </button>
                                        </div>
                                    )}
                                </Tab>
                            </Tab.List>
                            <Tab.Panels>
                                <Tab.Panel>
                                    <form className="space-y-5 dark:text-white mt-5" onSubmit={handleSubmit(handleSignup)}>
                                        <div>
                                            <div className="relative text-white-dark ">
                                                <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                                    <IconBook />
                                                </span>
                                            </div>
                                          
                                                <input
                                                    id="Company_name"
                                                    type="text"
                                                    placeholder="Name Of Your Company"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.Company_name}
                                                    {...register('Company_name', { required: 'Enter the Company Name' })}
                                                    onChange={(e) => {handleInputChange('Company_name', e.target.value);clearErrors('Company_name')}}
                                                />
                                               
                                                </div>
                                                
                                                {errors.Company_name && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Company_name.message)}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                                    <IconMapPin />
                                                </span>
                                            </div>
                                          
                                                <input
                                                    id="Location"
                                                    type="text"
                                                    placeholder="Location"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.Location}
                                                    {...register('Location', { required: 'Enter the Location' })}
                                                    onChange={(e) => {handleInputChange('Location', e.target.value);clearErrors('Location');}}
                                                />
                                                 
                                                </div>
                                                {errors.Location && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Location.message)}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                            <IconUser />
                                                </span>
                                            </div>
                                                <input
                                                    id="Person"
                                                    type="text"
                                                    placeholder="Contact Person"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.contact_person}
                                                    {...register('Contact_person', { required: 'Enter the Name'})}
                                                    onChange={(e) => {handleInputChange('contact_person', e.target.value);clearErrors('Contact_person')}}
                                                    onKeyPress={(e) => {
                                                        if (!/[A-Za-z\s]/.test(e.key)) {
                                                          e.preventDefault(); // Prevents numbers and other characters
                                                        }}}
                                                />
                                                
                                                </div>
                                                {errors.Contact_person && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Contact_person.message)}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                            <IconPhone />
                                                </span>
                                            </div>
                                                <input
                                                    id="number"
                                                    type="text"
                                                    placeholder="Contact Number"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.contact}
                                                    {...register('contact', { required: 'Enter the Contact Number', minLength: {
                                                        value: 10,
                                                        message: 'Contact number must be exactly 10 digits',
                                                      }, })}
                                                    onChange={(e) => {handleInputChange('contact', e.target.value);clearErrors('contact')}}
                                                    onKeyPress={handleKeypress}
                                                />
                                                </div>
                                                {errors.contact && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.contact.message)}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                            <IconMail />
                                                </span>
                                            </div>
                                                <input
                                                    id="Email"
                                                    type="email"
                                                    placeholder="Contact Email"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.email}
                                                    {...register('email', { required: 'Enter the Email', pattern: {
                                                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                                        message: 'Enter a valid email address',
                                                      }, })}
                                                    onChange={(e) => {handleInputChange('email', e.target.value);clearErrors('email')}}
                                                />
                                                
                                                </div>
                                                {errors.email && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.email.message)}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                                    <IconChatNotification />
                                                </span>
                                            </div>
                                                <input
                                                    id="remark"
                                                    type="text"
                                                    placeholder="Remark"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.remark}
                                                    {...register('remark', { required: 'Enter the Remark' })}
                                                    onChange={(e) => {handleInputChange('remark', e.target.value);clearErrors('remark')}}
                                                />
                                               </div>
                                               {errors.remark && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.remark.message)}</p>}
                                            </div>
                                            <p className="text-center mt-2">
                                                <input type="checkbox" className="form-checkbox w-4 h-4" onChange={handleCheckboxChange} />I accept the all{' '}
                                                <a href="https://cotrav.co/terms-and-conditions" style={{ color: 'blue' }}>
                                                    Terms & Conditions
                                                </a>
                                            </p>
                                            {clientType == 'client' && (
                                            <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" >
                                                Sign up
                                            </button>
                                            )}
                                               { error && <div className="text-red-500 text-xs">{error}</div>}
                                        </div>
                                        <div className="text-center dark:text-white">
                                            Already a member?&nbsp;
                                            <Link to="/login" className="uppercase text-primary underline transition hover:text-black dark:hover:text-white">
                                                SIGN IN
                                            </Link>
                                        </div>
                                    </form>
                                </Tab.Panel>
                                <Tab.Panel>
                                <form className="space-y-5 dark:text-white mt-5" onSubmit={handleSubmit2(handleSignup2)}>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                                    <IconBook />
                                                </span>
                                            </div>
                                                <input
                                                    id="company_name2"
                                                    type="text"
                                                    placeholder="Name Of Your Company"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.Company_name2}
                                                    {...register2('Company_name2', { required: 'Enter the Company Name' })}
                                                    onChange={(e) => {handleInputChange('Company_name2', e.target.value);clearErrors2('Company_name2')}}
                                                />
                                                
                                                </div>
                                                {errors2.Company_name2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors2.Company_name2.message)}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                            <IconMapPin />
                                                </span>
                                            </div>
                                                <input
                                                    id="Location2"
                                                    type="text"
                                                    placeholder="Location"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.Location2}
                                                    {...register2('Location2', { required: 'Enter the Location' })}
                                                    onChange={(e) => {handleInputChange('Location2', e.target.value);clearErrors2('Location2')}}
                                                />
                                                
                                                </div>
                                                {errors2.Location2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors2.Location2.message)}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                            <IconUser />
                                                </span>
                                            </div>
                                                <input
                                                    id="contact_person2"
                                                    type="text"
                                                    placeholder="Contact Person"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.contact_person2}
                                                    {...register2('Contact_person2', { required: 'Enter the Name' })}
                                                    onChange={(e) => {handleInputChange('contact_person2', e.target.value),clearErrors2('Contact_person2')}}
                                                    onKeyPress={(e) => {
                                                        if (!/[A-Za-z\s]/.test(e.key)) {
                                                          e.preventDefault(); // Prevents numbers and other characters
                                                        }}}
                                                />
                                               
                                                </div>
                                                {errors2.Contact_person2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors2.Contact_person2.message)}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                            <IconPhone />
                                                </span>
                                            </div>
                                                <input
                                                    id="contact2"
                                                    type="text"
                                                    placeholder="Contact Number"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.contact2}
                                                    {...register2('contact2', { required: 'Enter the Contact Number', minLength: {
                                                        value: 10,
                                                        message: 'Contact number must be exactly 10 digits',
                                                      },  })}
                                                    onChange={(e) => {handleInputChange('contact2', e.target.value);clearErrors2('contact2')}}
                                                    onKeyPress={handleKeypress}
                                                />
                                               
                                                </div>
                                                {errors2.contact2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors2.contact2.message)}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                            <IconMail />
                                                </span>
                                            </div>
                                                <input
                                                    id="Email2"
                                                    type="email"
                                                    placeholder="Contact Email"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.email2}
                                                    {...register2('email2', { required: 'Enter the Email', pattern: {
                                                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                                        message: 'Enter a valid email address',
                                                      },  })}
                                                    onChange={(e) =>{ handleInputChange('email2', e.target.value);clearErrors2('email2')}}
                                                />
                                                
                                                </div>
                                                {errors2.email2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors2.email2.message)}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                            <div className='flex'>
                                            <div className="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c] dark:bg-[#1b2e4b]">
                                            <span >
                                            <IconChatNotification />
                                                </span>
                                            </div>
                                                <input
                                                    id="remark"
                                                    type="text"
                                                    placeholder="Remark"
                                                    className="form-input-sm w-full h-full rounded-l-none placeholder:text-white-dark"
                                                    value={InputValues.remark2}
                                                    {...register2('remark2', { required: 'Enter the Remark' })}
                                                    onChange={(e) => {handleInputChange('remark2', e.target.value);clearErrors2('remark2')}}
                                                />
                                               
                                                </div>
                                                {errors2.remark2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors2.remark2.message)}</p>}
                                            </div>
                                            <p className="text-center mt-2">
                                                <input type="checkbox" className="form-checkbox w-4 h-4" onChange={handleCheckboxChange2} />I accept the all{' '}
                                                <a href="https://cotrav.co/terms-and-conditions" style={{ color: 'blue' }}>
                                                    Terms & Conditions
                                                </a>
                                            </p>
                                            {clientType2 == 'vendor' && (
                                            <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]"  >
                                                Sign up
                                            </button>
                                            )}
                                               { error2 && <div className="text-red-500 text-xs">{error2}</div>}
                                        </div>
                                        <div className="text-center dark:text-white">
                                            Already a member?&nbsp;
                                            <Link to="/" className="uppercase text-primary underline transition hover:text-black dark:hover:text-white">
                                                SIGN IN
                                            </Link>
                                        </div>
                                    </form>
                                </Tab.Panel>
                            </Tab.Panels>
                        </Tab.Group>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecoverIdBox;
