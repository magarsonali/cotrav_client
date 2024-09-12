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
interface InputState {
    Location: string;
    Company_name: string;
    contact: string;
    contact_person: string;
    email: string;
    client_type: string;
    remark: string;
}
const RecoverIdBox = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Sign up'));
    });
    const navigate = useNavigate();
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
    const [modal1, setModal1] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [clientType, setClientType] = useState<string>(''); 
    const [error, setError] = useState('');
    const [flag, setFlag] = useState(themeConfig.locale);

    const handleCheckboxChange = (e: any) => {
        setIsChecked(e.target.checked);
        if (e.target.checked) {
            setError('');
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
    });
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    const handleSignup = async (event: any) => {
        event.preventDefault();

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
            // console.log(formData.toString());

            const response = await fetch(`${API_BASE_URL}/companySignupRequest`, {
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
                                                Sign up for client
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
                                                onClick={() => setClientType('vendor')} // Set client type for this tab
                                            >
                                                Sign up for vendor / operator
                                            </button>
                                        </div>
                                    )}
                                </Tab>
                            </Tab.List>
                            <Tab.Panels>
                                <Tab.Panel>
                                    <form className="space-y-5 dark:text-white mt-5">
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="company"
                                                    type="text"
                                                    placeholder="Name Of Your Company"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.Company_name}
                                                    onChange={(e) => handleInputChange('Company_name', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconBook />
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="Location"
                                                    type="text"
                                                    placeholder="Location"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.Location}
                                                    onChange={(e) => handleInputChange('Location', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconMapPin />
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="Person"
                                                    type="text"
                                                    placeholder="Contact Person"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.contact_person}
                                                    onChange={(e) => handleInputChange('contact_person', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconUser />
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="number"
                                                    type="text"
                                                    placeholder="contact number"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.contact}
                                                    onChange={(e) => handleInputChange('contact', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconPhone />
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="Email"
                                                    type="email"
                                                    placeholder="Contact Email"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.email}
                                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconMail />
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="remark"
                                                    type="text"
                                                    placeholder="Remark"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.remark}
                                                    onChange={(e) => handleInputChange('remark', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconChatNotification />
                                                </span>
                                            </div>
                                            <p className="text-center mt-2">
                                                <input type="checkbox" className="form-checkbox w-4 h-4" onChange={handleCheckboxChange} />I accept the all{' '}
                                                <a href="https://cotrav.co/terms-and-conditions" style={{ color: 'blue' }}>
                                                    Terms & Conditions
                                                </a>
                                            </p>
                                            <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handleSignup}>
                                                Sign up
                                            </button>
                                        </div>
                                        <div className="text-center dark:text-white">
                                            Already a member?&nbsp;
                                            <Link to="/" className="uppercase text-primary underline transition hover:text-black dark:hover:text-white">
                                                SIGN IN
                                            </Link>
                                        </div>
                                    </form>
                                </Tab.Panel>
                                <Tab.Panel>
                                <form className="space-y-5 dark:text-white mt-5">
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="company"
                                                    type="text"
                                                    placeholder="Name Of Your Company"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.Company_name}
                                                    onChange={(e) => handleInputChange('Company_name', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconBook />
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="Location"
                                                    type="text"
                                                    placeholder="Location"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.Location}
                                                    onChange={(e) => handleInputChange('Location', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconMapPin />
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="Person"
                                                    type="text"
                                                    placeholder="Contact Person"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.contact_person}
                                                    onChange={(e) => handleInputChange('contact_person', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconUser />
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="number"
                                                    type="text"
                                                    placeholder="contact number"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.contact}
                                                    onChange={(e) => handleInputChange('contact', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconPhone />
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="Email"
                                                    type="email"
                                                    placeholder="Contact Email"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.email}
                                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconMail />
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative text-white-dark">
                                                <input
                                                    id="remark"
                                                    type="text"
                                                    placeholder="Remark"
                                                    className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    value={InputValues.remark}
                                                    onChange={(e) => handleInputChange('remark', e.target.value)}
                                                />
                                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                                    <IconChatNotification />
                                                </span>
                                            </div>
                                            <p className="text-center mt-2">
                                                <input type="checkbox" className="form-checkbox w-4 h-4" onChange={handleCheckboxChange} />I accept the all{' '}
                                                <a href="#" style={{ color: 'blue' }}>
                                                    Terms & Conditions
                                                </a>
                                            </p>
                                            <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(199, 94, 255,1)]" onClick={handleSignup}>
                                                Sign up
                                            </button>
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
