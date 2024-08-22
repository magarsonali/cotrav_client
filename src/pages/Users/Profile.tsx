import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import Dropdown from '../../components/Dropdown';
import { setPageTitle } from '../../store/themeConfigSlice';
import { useEffect, useState } from 'react';
import IconPencilPaper from '../../components/Icon/IconPencilPaper';
import IconCoffee from '../../components/Icon/IconCoffee';
import IconCalendar from '../../components/Icon/IconCalendar';
import IconMapPin from '../../components/Icon/IconMapPin';
import IconMail from '../../components/Icon/IconMail';
import IconPhone from '../../components/Icon/IconPhone';
import IconTwitter from '../../components/Icon/IconTwitter';
import IconDribbble from '../../components/Icon/IconDribbble';
import IconGithub from '../../components/Icon/IconGithub';
import IconShoppingBag from '../../components/Icon/IconShoppingBag';
import IconTag from '../../components/Icon/IconTag';
import IconCreditCard from '../../components/Icon/IconCreditCard';
import IconClock from '../../components/Icon/IconClock';
import IconHorizontalDots from '../../components/Icon/IconHorizontalDots';
import IconLaptop from '../../components/Icon/IconLaptop';
import IconBookmark from '../../components/Icon/IconBookmark';
import IconBook from '../../components/Icon/IconBook';
import IconUser from '../../components/Icon/IconUser';
import { API_BASE_URL } from '../API';
import IconOpenBook from '../../components/Icon/IconOpenBook';
import useAuth from '../UseAuth';
import IconEye from '../../components/Icon/IconEye';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
interface InputState{
    Current:string;
    New:string;
    Confirm:string;
}

const Profile : React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Profile'));
    });
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const access_token = sessionStorage.getItem('access_token');
    const userName = sessionStorage.getItem('userName');
    const userEmail = sessionStorage.getItem('userEmail');
    const company = sessionStorage.getItem('corporate_name');
    const contact = sessionStorage.getItem('contact');
    const employee_id = sessionStorage.getItem('user_cid');
    const UserRole1 = sessionStorage.getItem('userRole') == 'admin';
    const UserRole2 = sessionStorage.getItem('userRole') == 'spoc';
    const UserRole3 = sessionStorage.getItem('userRole') == 'approver1';
    const UserRole4 = sessionStorage.getItem('userRole') == 'approver2';
    const UserRole5 = sessionStorage.getItem('userRole') == 'employee';
    const Role = localStorage.getItem('userRole');
    const navigate = useNavigate();
    const [Taxi, setTaxi] = useState(0);
    const [Train, setTrain] = useState(0);
    const [Bus, setBus] = useState(0);
    const [Hotel, setHotel] = useState(0);
    const [Flight, setFlight] = useState(0);
    const [total_uc,setTotal_uc]=useState(0);
    const [total_tom,setTotal_tom]=useState(0);
    const [total_pa,setTotal_pa]=useState(0);
    const [total_user,setTotal_user]=useState(0);
    const [total_booking,setTotal_booking]=useState(0);
    const [currentPassword, setCurrentPassword] = useState(false);
    const [newPassword, setNewPassword] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState(false);
    const togglePasswordVisibility = (field : any,show:any) => {
        switch (field) {
          case "Current":
            setCurrentPassword(show);
            break;
          case "New":
            setNewPassword(show);
            break;
          case "Confirm":
            setConfirmPassword(show);
            break;
          default:
            break;
        }
      };
    const [InputValues, setInputValues] = useState<InputState>({
       Current:'',
       New:'',
       Confirm:'',
    });

    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));

    };

    const handlesubmit = async (event:any) => {
        event.preventDefault();
        try{
            if(access_token){
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('current_password',InputValues.Current);
                formData.append('new_password',InputValues.New);
                formData.append('confirm_new_password',InputValues.Confirm);
                console.log(formData.toString());
                if(UserRole1){
                    const response = await fetch(`${API_BASE_URL}/adminChangePassword`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    const data = await response.json();

                    if (response.ok && data.success === '1') {
                        const profile = data.response.user;
                        console.log(profile);
                        const message = profile.message;
                        console.log(message);
                        window.location.reload();
                        navigate('/users/profile', { state: { message } });
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Bus', { state: { message2 } });
                    }
                }
                else if(UserRole2){
                    const response = await fetch(`${API_BASE_URL}/spocChangePassword`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    const data = await response.json();
                    console.log(data);

                    // const message = data.response.Message;
                    if (response.ok && data.success === '1') {
                        const profile = data.response.user;
                        console.log(profile);
                        const message = profile.message;
                        console.log(message);
                        window.location.reload();

                        navigate('/users/profile', { state: { message } });
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Bus', { state: { message2 } });
                    }
                }
                else if(UserRole3){
                    const response = await fetch(`${API_BASE_URL}/authoneChangePassword`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    const data = await response.json();

                    if (response.ok && data.success === '1') {
                        const profile = data.response.user;
                        console.log(profile);
                        const message = profile.message;
                        console.log(message);
                        window.location.reload();
                        navigate('/users/profile', { state: { message } });
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Bus', { state: { message2 } });
                    }
                }
                else if(UserRole4){
                    const response = await fetch(`${API_BASE_URL}/authtwoChangePassword`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                
                const data = await response.json();

                if (response.ok && data.success === '1') {
                    const profile = data.response.user;
                    console.log(profile);
                    const message = profile.message;
                    console.log(message);
                    window.location.reload();
                    navigate('/users/profile', { state: { message } });
                } else {
                    const message2 = data.error;
                    alert(message2);
                    //  navigate('/Spoc/Bus', { state: { message2 } });
                }
                    }
            }

        }catch (error) {
            console.error('Error cancelling booking:', error);
        }
    }
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if(UserRole2){
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/spocDashboard`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const responseData = await response.json();
                const data = responseData.response.TotalBookings;
                setBus(data.uc_bus_bookings_count || 0);
            setTaxi(data.uc_taxi_bookings_count || 0);
            setTrain(data.uc_train_bookings_count || 0);
            setFlight(data.uc_flight_bookings_count || 0);
            setHotel(data.uc_hotel_bookings_count || 0);
            setTotal_uc(data.uc_total_bookings_count ||0);
            setTotal_booking(data.total_bookings_count ||0);
            setTotal_pa(data.pa_total_bookings_count ||0);
            setTotal_tom(data.tom_total_bookings_count ||0);
            setTotal_user(data.total_active_users ||0);
            
                // console.log(Bus);
            }
        }
        else if(UserRole1){
            if (access_token) {
                const year = '2024';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
              
                formData.append('year',year);
               
                console.log(formData.toString());
                const response = await fetch(`${API_BASE_URL}/adminDashboard`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const responseData = await response.json();
                const data = responseData.response.TotalBookings;
                setBus(data.uc_bus_bookings_count || 0);
                setTaxi(data.uc_taxi_bookings_count || 0);
                setTrain(data.uc_train_bookings_count || 0);
                setFlight(data.uc_flight_bookings_count || 0);
                setHotel(data.uc_hotel_bookings_count || 0);
                setTotal_uc(data.uc_total_bookings_count ||0);
                setTotal_booking(data.total_bookings_count ||0);
                setTotal_pa(data.pa_total_bookings_count ||0);
                setTotal_tom(data.tom_total_bookings_count ||0);
                setTotal_user(data.total_active_users ||0);
            }

        }
        else if(UserRole3){
            if (access_token) {
                // If access_token exists, proceed with making the API call
                //  const access_token ='946ab99acc42861779a74fa59d4f89ee';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // console.log(access_token);

                const response = await fetch(`${API_BASE_URL}/authoneHome`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const responseData = await response.json();
                const data = responseData.response.TotalBookings;
                setBus(data.uc_bus_bookings_count || 0);
                setTaxi(data.uc_taxi_bookings_count || 0);
                setTrain(data.uc_train_bookings_count || 0);
                setFlight(data.uc_flight_bookings_count || 0);
                setHotel(data.uc_hotel_bookings_count || 0);
                setTotal_uc(data.uc_total_bookings_count ||0);
                setTotal_booking(data.total_bookings_count ||0);
                setTotal_pa(data.pa_total_bookings_count ||0);
                setTotal_tom(data.tom_total_bookings_count ||0);
                setTotal_user(data.total_active_users ||0);

        }
    }else if(UserRole4){
        if (access_token) {
            // If access_token exists, proceed with making the API call
            //  const access_token ='0db0cc83b9f5e681cf886c7988af1cb2';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);

            const response = await fetch(`${API_BASE_URL}/approver2/Home`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });
            const responseData = await response.json();
            const data = responseData.response.TotalBookings;
            setBus(data.uc_bus_bookings_count || 0);
            setTaxi(data.uc_taxi_bookings_count || 0);
            setTrain(data.uc_train_bookings_count || 0);
            setFlight(data.uc_flight_bookings_count || 0);
            setHotel(data.uc_hotel_bookings_count || 0);
            setTotal_uc(data.uc_total_bookings_count ||0);
            setTotal_booking(data.total_bookings_count ||0);
            setTotal_pa(data.pa_total_bookings_count ||0);
            setTotal_tom(data.tom_total_bookings_count ||0);
            setTotal_user(data.total_active_users ||0);

    }
}
        } catch (error) {}
    };
    const location = useLocation();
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
    return (
        <div>
             
            <div className="pt-5">
            {message && (
                        <div className={`alert alert-success ${fadeOut ? 'fade-out' : ''}`} role="alert">
                            {message}
                        </div>
                    )}
                    {message2 && (
                        <div className={`flex items-center p-3.5 rounded text-danger bg-danger-light dark:bg-danger-dark-light ${fadeOut ? 'fade-out' : ''}`} role="alert">
                            {message2}
                        </div>
                    )}
                <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 px-8 md:px-0  gap-8 mb-5">
                    <div className="panel">
                        <div className="flex items-center justify-between mb-5">
                            <h5 className="font-semibold text-lg dark:text-white-light">Profile</h5>
                           
                        </div>
                        <div className="mb-5">
                            <div className="flex flex-col justify-center items-center">
                                <img src="/assets/images/profile-34.jpeg" alt="img" className="w-24 h-24 rounded-full object-cover  mb-5" />
                                <p className="font-semibold  text-xl" style={{color:'#785eff'}}>{userName}</p>
                            </div>
                            <ul className="mt-5 flex flex-col max-w-[160px] m-auto space-y-4 font-semibold text-white-dark">
                                <li>
                                    <button className="flex items-center gap-2">
                                        <IconMail className="w-5 h-5 shrink-0" />
                                        <span className="ytruncate">{userEmail}</span>
                                    </button>
                                </li>
                              

                                {UserRole1 && (
                                <li>
                                    <button className="flex items-center gap-2">
                                        <IconLaptop className="w-5 h-5 shrink-0" />
                                        <span className=" truncate">{company}</span>
                                    </button>
                                </li>
                                )}
                                
                                {(UserRole2 || UserRole3 || UserRole4) && (
                                    <li>
                                        <button className="flex items-center gap-2">
                                            <IconUser className="w-5 h-5 shrink-0" />
                                            <span className=" truncate">{employee_id}</span>
                                        </button>
                                    </li>
                                )}
                                <li className="flex items-center gap-2">
                                    <IconPhone />
                                    <span className="whitespace-nowrap" dir="ltr">
                                        {contact}
                                    </span>
                                </li>
                            </ul>
                           
                        </div>
                    </div>
                    <div className="panel lg:col-span-2 xl:col-span-3">
                        <div className="mb-5">
                            <h5 className="font-semibold text-lg dark:text-white-light">Upcoming Bookings</h5>
                        </div>
                        <div className="mb-5">
                            <div className="table-responsive text-[#515365] dark:text-white-light font-semibold">
                                <table className="whitespace-nowrap">
                                    <thead>
                                        <tr>
                                            <th>Bookings</th>
                                            <th>Progress</th>
                                            <th>Upcoming</th>
                                        </tr>
                                    </thead>
                                    <tbody className="dark:text-white-dark">
                                        <tr>
                                            <td>Taxi</td>
                                            <td>
                                                <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full">
                                                    <div className="bg-danger rounded-full" style={{ width: `${Taxi}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="text-danger">{Taxi}%</td>
                                        </tr>
                                        <tr>
                                            <td>Bus</td>
                                            <td>
                                                <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full">
                                                    <div className="bg-info rounded-full" style={{ width: `${Bus}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="text-danger">{Bus}%</td>
                                        </tr>
                                        <tr>
                                            <td>Train</td>
                                            <td>
                                                <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full">
                                                    <div className="bg-warning rounded-full" style={{ width: `${Train}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="text-danger">{Train}%</td>
                                        </tr>
                                        <tr>
                                            <td>Hotel</td>
                                            <td>
                                                <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full">
                                                    <div className="bg-success rounded-full" style={{ width: `${Hotel}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="text-danger">{Hotel}%</td>
                                        </tr>
                                        <tr>
                                            <td>Flight</td>
                                            <td>
                                                <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full">
                                                    <div className="bg-secondary rounded-full" style={{ width: `${Flight}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="text-danger">{Flight}%</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-8 mb-5 px-8 md:px-0 " >
                    
                    <div className="panel  "  >
                        <div className="mb-5">
                            <h5 className="font-semibold text-lg dark:text-white-light">Summary</h5>
                        </div>
                        <div className="space-y-4">
                            
                            <div className="border border-[#ebedf2] rounded dark:bg-[#1b2e4b] dark:border-0">
                                <div className="flex items-center justify-between p-4 py-2">
                                    <div className="grid place-content-center w-9 h-9 rounded-md bg-secondary-light dark:bg-secondary text-secondary dark:text-secondary-light">
                                        <IconShoppingBag />
                                    </div>
                                    <div className="ltr:ml-4 rtl:mr-4 flex items-start justify-between flex-auto font-semibold">
                                        <h6 className="text-white-dark text-[13px] dark:text-white-dark">
                                            Total Upcoming Bookings
                                            {/* <span className="block text-base text-[#515365] dark:text-white-light">$</span> */}
                                        </h6>
                                        <p className="ltr:ml-auto rtl:mr-auto text-secondary">{total_uc}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="border border-[#ebedf2] rounded dark:bg-[#1b2e4b] dark:border-0">
                                <div className="flex items-center justify-between p-4 py-2">
                                    <div className="grid place-content-center w-9 h-9 rounded-md bg-danger-light dark:bg-info text-danger dark:text-info-light">
                                        <IconBook />
                                    </div>
                                    <div className="ltr:ml-4 rtl:mr-4 flex items-start justify-between flex-auto font-semibold">
                                        <h6 className="text-white-dark text-[13px] dark:text-white-dark">
                                            Total Active Users
                                            
                                        </h6>
                                        <p className="ltr:ml-auto rtl:mr-auto text-danger">{total_user}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="border border-[#ebedf2] rounded dark:bg-[#1b2e4b] dark:border-0">
                                <div className="flex items-center justify-between p-4 py-2">
                                    <div className="grid place-content-center w-9 h-9 rounded-md bg-info-light dark:bg-info text-info dark:text-info-light">
                                        <IconTag />
                                    </div>
                                    <div className="ltr:ml-4 rtl:mr-4 flex items-start justify-between flex-auto font-semibold">
                                        <h6 className="text-white-dark text-[13px] dark:text-white-dark">
                                            Total Pending Bookings
                                            
                                        </h6>
                                        <p className="ltr:ml-auto rtl:mr-auto text-info">{total_pa}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="border border-[#ebedf2] rounded dark:bg-[#1b2e4b] dark:border-0">
                                <div className="flex items-center justify-between p-4 py-2">
                                    <div className="grid place-content-center w-9 h-9 rounded-md bg-warning-light dark:bg-warning text-warning dark:text-warning-light">
                                        <IconCreditCard />
                                    </div>
                                    <div className="ltr:ml-4 rtl:mr-4 flex items-start justify-between flex-auto font-semibold">
                                        <h6 className="text-white-dark text-[13px] dark:text-white-dark">
                                            Total Bookings
                                           
                                        </h6>
                                        <p className="ltr:ml-auto rtl:mr-auto text-warning">{total_booking}</p>
                                    </div>
                                </div>
                            </div>
                            {/* <div className="border border-[#ebedf2] rounded dark:bg-[#1b2e4b] dark:border-0">
                                <div className="flex items-center justify-between p-4 py-2">
                                    <div className="grid place-content-center w-9 h-9 rounded-md bg-warning-light dark:bg-warning text-danger dark:text-warning-light">
                                        <IconBookmark />
                                    </div>
                                    <div className="ltr:ml-4 rtl:mr-4 flex items-start justify-between flex-auto font-semibold">
                                        <h6 className="text-white-dark text-[13px] dark:text-white-dark">
                                         Today/Tomorrow Bookings
                                            
                                        </h6>
                                        <p className="ltr:ml-auto rtl:mr-auto text-danger">{total_tom}</p>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                    </div>
                    <div className="panel">
                        <div className="flex items-center justify-between  mb-10">
                            <h5 className="font-semibold text-lg dark:text-white-light">Change Password</h5>
                            
                        </div>
                     
                            <form className='space-y-5'onSubmit={handlesubmit} >
                                                 <div className="flex sm:flex-row flex-col gap-10">
                                                    <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2 label-font">
                                                       Current Password
                                                    </label>
                                                    <div className='relative'>
                                                    <input
                                                        id="horizontalAssessmentCode"
                                                        // type="password" 
                                                        type={currentPassword ? 'text' : 'password'}
                                                        placeholder='Current Password'
                                                        value={InputValues.Current}
                                                        onChange={(e) => handleInputChange('Current', e.target.value)}
                                                        className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    />

                                                    <button
                                                        type="button"
                                                        className="absolute end-4 top-1/2 -translate-y-1/2 "
                                                        onMouseOver={() => togglePasswordVisibility("Current", true)}
                                                        onMouseOut={() => togglePasswordVisibility("Current", false)}
                                                    >
                                                        {currentPassword ? (
                                                            <FontAwesomeIcon icon={faEye} style={{width:'13px'}} />
                                                            ) : (
                                                                <FontAwesomeIcon icon={faEyeSlash} style={{width:'13px'}} />
                                                            )}
                                                    </button>
                                                    </div>
                                                </div>
                                                <div className="flex sm:flex-row flex-col gap-10 ">
                                                    <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2 label-font ">
                                                       New Password
                                                    </label>
                                                    <div className='relative'>
                                                    <input
                                                        id="horizontalAssessmentCode"
                                                        // type="password"
                                                        type={newPassword ? 'text' : 'password'}
                                                        placeholder='New Password'
                                                        value={InputValues.New}
                                                        onChange={(e) => handleInputChange('New', e.target.value)}
                                                        className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                                    />
                                                    <button
                                                        type="button"
                                                        className="absolute end-4 top-1/2 -translate-y-1/2"
                                                        onMouseOver={() => togglePasswordVisibility("New", true)}
                                                        onMouseOut={() => togglePasswordVisibility("New", false)}
                                                    >
                                                        {newPassword ? (
                                                            <FontAwesomeIcon icon={faEye} style={{width:'13px'}} />
                                                            ) : (
                                                                <FontAwesomeIcon icon={faEyeSlash} style={{width:'13px'}} />
                                                            )}
                                                    </button>
                                                    </div>
                                                </div>
                                                <div className="flex sm:flex-row flex-col gap-10">
                                                    <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2 label-font gap-10">
                                                       Confirm Password
                                                    </label>
                                                    <div className='relative'>
                                                    <input
                                                        id="horizontalAssessmentCode"
                                                        // type="password"
                                                        type={confirmPassword ? 'text' : 'password'}
                                                        placeholder='Confirm Password'
                                                        value={InputValues.Confirm}
                                                        onChange={(e) => handleInputChange('Confirm', e.target.value)}
                                                        className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark "
                                                        
                                                    />
                                                    <button
                                                        type="button"
                                                        className="absolute end-4 top-1/2 -translate-y-1/2 right"
                                                        onMouseOver={() => togglePasswordVisibility("Confirm", true)}
                                                        onMouseOut={() => togglePasswordVisibility("Confirm", false)}
                                                    >
                                                        {confirmPassword ? (
                                                            <FontAwesomeIcon icon={faEye} style={{width:'13px'}} />
                                                            ) : (
                                                                <FontAwesomeIcon icon={faEyeSlash} style={{width:'13px'}} />
                                                            )}
                                                    </button>
                                                </div>
                                                </div>
                                                <div className='flex justify-center '>
                                                    
                                                    <button type='submit' className='btn btn-success btn-lg center'>Update</button>
                                                </div>
                                                </form>
                       
                    </div>
                    {/* <div className="panel">
                        <div className="flex items-center justify-between mb-5">
                            <h5 className="font-semibold text-lg dark:text-white-light">Payment History</h5>
                        </div>
                        <div>
                            <div className="border-b border-[#ebedf2] dark:border-[#1b2e4b]">
                                <div className="flex items-center justify-between py-2">
                                    <h6 className="text-[#515365] font-semibold dark:text-white-dark">
                                        March
                                        <span className="block text-white-dark dark:text-white-light">Pro Membership</span>
                                    </h6>
                                    <div className="flex items-start justify-between ltr:ml-auto rtl:mr-auto">
                                        <p className="font-semibold">90%</p>
                                        <div className="dropdown ltr:ml-4 rtl:mr-4">
                                            <Dropdown
                                                offset={[0, 5]}
                                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                btnClassName="hover:text-primary"
                                                button={<IconHorizontalDots className="opacity-80 hover:opacity-100" />}
                                            >
                                                <ul className="!min-w-[150px]">
                                                    <li>
                                                        <button type="button">View Invoice</button>
                                                    </li>
                                                    <li>
                                                        <button type="button">Download Invoice</button>
                                                    </li>
                                                </ul>
                                            </Dropdown>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="border-b border-[#ebedf2] dark:border-[#1b2e4b]">
                                <div className="flex items-center justify-between py-2">
                                    <h6 className="text-[#515365] font-semibold dark:text-white-dark">
                                        February
                                        <span className="block text-white-dark dark:text-white-light">Pro Membership</span>
                                    </h6>
                                    <div className="flex items-start justify-between ltr:ml-auto rtl:mr-auto">
                                        <p className="font-semibold">90%</p>
                                        <div className="dropdown ltr:ml-4 rtl:mr-4">
                                            <Dropdown offset={[0, 5]} placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`} button={<IconHorizontalDots className="opacity-80 hover:opacity-100" />}>
                                                <ul className="!min-w-[150px]">
                                                    <li>
                                                        <button type="button">View Invoice</button>
                                                    </li>
                                                    <li>
                                                        <button type="button">Download Invoice</button>
                                                    </li>
                                                </ul>
                                            </Dropdown>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center justify-between py-2">
                                    <h6 className="text-[#515365] font-semibold dark:text-white-dark">
                                        January
                                        <span className="block text-white-dark dark:text-white-light">Pro Membership</span>
                                    </h6>
                                    <div className="flex items-start justify-between ltr:ml-auto rtl:mr-auto">
                                        <p className="font-semibold">90%</p>
                                        <div className="dropdown ltr:ml-4 rtl:mr-4">
                                            <Dropdown offset={[0, 5]} placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`} button={<IconHorizontalDots className="opacity-80 hover:opacity-100" />}>
                                                <ul className="!min-w-[150px]">
                                                    <li>
                                                        <button type="button">View Invoice</button>
                                                    </li>
                                                    <li>
                                                        <button type="button">Download Invoice</button>
                                                    </li>
                                                </ul>
                                            </Dropdown>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="panel">
                        <div className="flex items-center justify-between mb-5">
                            <h5 className="font-semibold text-lg dark:text-white-light">Card Details</h5>
                        </div>
                        <div>
                            <div className="border-b border-[#ebedf2] dark:border-[#1b2e4b]">
                                <div className="flex items-center justify-between py-2">
                                    <div className="flex-none">
                                        <img src="/assets/images/card-americanexpress.svg" alt="img" />
                                    </div>
                                    <div className="flex items-center justify-between flex-auto ltr:ml-4 rtl:mr-4">
                                        <h6 className="text-[#515365] font-semibold dark:text-white-dark">
                                            American Express
                                            <span className="block text-white-dark dark:text-white-light">Expires on 12/2025</span>
                                        </h6>
                                        <span className="badge bg-success ltr:ml-auto rtl:mr-auto">Primary</span>
                                    </div>
                                </div>
                            </div>
                            <div className="border-b border-[#ebedf2] dark:border-[#1b2e4b]">
                                <div className="flex items-center justify-between py-2">
                                    <div className="flex-none">
                                        <img src="/assets/images/card-mastercard.svg" alt="img" />
                                    </div>
                                    <div className="flex items-center justify-between flex-auto ltr:ml-4 rtl:mr-4">
                                        <h6 className="text-[#515365] font-semibold dark:text-white-dark">
                                            Mastercard
                                            <span className="block text-white-dark dark:text-white-light">Expires on 03/2025</span>
                                        </h6>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center justify-between py-2">
                                    <div className="flex-none">
                                        <img src="/assets/images/card-visa.svg" alt="img" />
                                    </div>
                                    <div className="flex items-center justify-between flex-auto ltr:ml-4 rtl:mr-4">
                                        <h6 className="text-[#515365] font-semibold dark:text-white-dark">
                                            Visa
                                            <span className="block text-white-dark dark:text-white-light">Expires on 10/2025</span>
                                        </h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default Profile;
