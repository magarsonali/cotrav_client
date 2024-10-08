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
interface InputState {
    Current: string;
    New: string;
    Confirm: string;
}

const Profile: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Profile'));
    });
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const access_token = sessionStorage.getItem('access_token');
    const userName = sessionStorage.getItem('userName');
    const userEmail = sessionStorage.getItem('userEmail');

    const contact = sessionStorage.getItem('contact');

    // const UserRole1 = sessionStorage.getItem('userRole') == 'admin';
    // const UserRole2 = sessionStorage.getItem('userRole') == 'spoc';
    // const UserRole3 = sessionStorage.getItem('userRole') == 'approver1';
    // const UserRole4 = sessionStorage.getItem('userRole') == 'approver2';
    // const UserRole5 = sessionStorage.getItem('userRole') == 'employee';
    const DefaultUser = sessionStorage.getItem('user');
    // console.log(user);
    const navigate = useNavigate();
    const [Taxi, setTaxi] = useState(0);
    const [Train, setTrain] = useState(0);
    const [Bus, setBus] = useState(0);
    const [Hotel, setHotel] = useState(0);
    const [Flight, setFlight] = useState(0);
    const [total_uc, setTotal_uc] = useState(0);
    const [total_tom, setTotal_tom] = useState(0);
    const [total_pa, setTotal_pa] = useState(0);
    const [total_user, setTotal_user] = useState(0);
    const [total_booking, setTotal_booking] = useState(0);
    const [currentPasswordVisible, setCurrentPasswordVisible] = useState(false);
    const [newPasswordVisible, setNewPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

    const togglePasswordVisibility = (field: any, isVisible: any) => {
        if (field === 'Current') {
            setCurrentPasswordVisible(isVisible);
        } else if (field === 'New') {
            setNewPasswordVisible(isVisible);
        } else if (field === 'Confirm') {
            setConfirmPasswordVisible(isVisible);
        }
    };
    const [InputValues, setInputValues] = useState<InputState>({
        Current: '',
        New: '',
        Confirm: '',
    });

    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    const userRole = sessionStorage.getItem('userRole');

    const UserRole2 = sessionStorage.getItem('spoc_access_token');
    const UserRole3 = sessionStorage.getItem('approver1_access_token');
    const UserRole4 = sessionStorage.getItem('approver2_access_token');
    const UserRole1 = sessionStorage.getItem('admin_access_token');
    const UserRole5 = sessionStorage.getItem('access_token'); // employee token
    const handleSubmit = async (event: any) => {
        event.preventDefault();
        if (!access_token) {
            alert('Access token is missing.');
            return;
        }

        const formData = new URLSearchParams();
        formData.append('access_token', access_token);
        formData.append('current_password', InputValues.Current);
        formData.append('new_password', InputValues.New);
        formData.append('confirm_new_password', InputValues.Confirm);

        try {
            let response;
            let data;

            if (UserRole1) {
                response = await fetch(`${API_BASE_URL}/adminChangePassword`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: formData.toString(),
                });
            } else if (UserRole2) {
                response = await fetch(`${API_BASE_URL}/spocChangePassword`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: formData.toString(),
                });
            } else if (UserRole3) {
                response = await fetch(`${API_BASE_URL}/authoneChangePassword`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: formData.toString(),
                });
            } else if (UserRole4) {
                response = await fetch(`${API_BASE_URL}/authtwoChangePassword`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: formData.toString(),
                });
            } else {
                alert('Invalid user role or access token.');
                return;
            }

            data = await response.json();

            if (response.ok && data.success === '1') {
                const profile = data.response.user;
                const message = profile.message;
                window.location.reload();
                navigate('/users/profile', { state: { message } });
            } else {
                const errorMessage = data.error || 'Error changing password.';
                alert(errorMessage);
            }
        } catch (error) {
            console.error('Error changing password:', error);
            alert('An error occurred. Please try again later.');
        }
    };
    const [selectedRole, setSelectedRole] = useState<string>('');
    const [availableRoles, setAvailableRoles] = useState<{ name: string }[]>([]);

    useEffect(() => {
        // Get the current role from session storage
        const currentRole = sessionStorage.getItem('userRole') || '';
        setSelectedRole(currentRole);

        // Get available roles from session storage
        const storedRoles = sessionStorage.getItem('availableRoles');
        console.log(storedRoles);
        if (storedRoles) {
            setAvailableRoles(JSON.parse(storedRoles));
        }
    }, []);

    const roleTokenMap: Record<string, string | null> = {
        admin: 'admin_access_token',
        employee: 'access_token',
        spoc: 'spoc_access_token',
        approver1: 'approver1_access_token',
        approver2: 'approver2_access_token',
    };
    const handleRoleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const newRole = event.target.value;
    
        // Retrieve the available roles from session storage
        const rolesData = JSON.parse(sessionStorage.getItem('availableRoles') || '[]');
    
        // Find the selected role's data
        const roleData = rolesData.find((role: { name: string }) => role.name.toLowerCase() === newRole);
    
        // Check if the role has a valid access token
        if (roleData && roleData.data && roleData.data.access_token) {
            // Set current role in sessionStorage and update state
            sessionStorage.setItem('currentRole', newRole);
            sessionStorage.setItem('userRole', newRole);
            sessionStorage.setItem(`${newRole}_access_token`, roleData.data.access_token);
            setSelectedRole(newRole);
    
            // Navigate to the respective role dashboard
            navigate(`/${newRole.charAt(0).toUpperCase() + newRole.slice(1)}/Dashboard`);
    
            // Refresh to apply the new role settings
            window.location.reload();
        } else {
            alert(`You Do Not Have Access For ${newRole.charAt(0).toUpperCase() + newRole.slice(1)} Portal.`);
        }
    };
    

    // Function to get all role options available in sessionStorage
    const getRoleOptions = () => {
        const roles = JSON.parse(sessionStorage.getItem('availableRoles') || '[]');
        return roles.map((role: { name: string }) => (
            <option key={role.name} value={role.name.toLowerCase()}>
                {role.name.charAt(0).toUpperCase() + role.name.slice(1)}
            </option>
        ));
    };

    // Function to handle role change
    // const handleRoleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    //     const newRole = event.target.value;

    //     if (roleTokenMap[newRole] && sessionStorage.getItem(roleTokenMap[newRole]!)) {
    //         sessionStorage.setItem('currentRole', newRole);
    //         sessionStorage.setItem('userRole', newRole);
    //         setSelectedRole(newRole);
    //         navigate(`/${newRole.charAt(0).toUpperCase() + newRole.slice(1)}/Dashboard`);
    //         window.location.reload();
    //     } else {
    //         alert(`You Do Not Have Access For ${newRole.charAt(0).toUpperCase() + newRole.slice(1)} Portal.`);
    //     }
    // };
    // const getRoleOptions = () => {
    //     return Object.keys(roleTokenMap).map((role) => {
    //         if (sessionStorage.getItem(roleTokenMap[role]!)) {
    //             return (
    //                 <option key={role} value={role}>
    //                     {role.charAt(0).toUpperCase() + role.slice(1)}
    //                 </option>
    //             );
    //         }
    //         return null;
    //     });

    // };
    useEffect(() => {
        if (DefaultUser === 'user' && selectedRole) {
            fetchData();
        }
    }, [selectedRole, DefaultUser]);

    const fetchData = async () => {
        try {
            const accessToken = sessionStorage.getItem(`${selectedRole}_access_token`);
            const apiUrlMap: Record<string, string> = {
                admin: `${API_BASE_URL}/adminDashboard`,
                employee: `${API_BASE_URL}/employee/employeehome`,
                spoc: `${API_BASE_URL}/spocDashboard`,
                approver1: `${API_BASE_URL}/authoneHome`,
                approver2: `${API_BASE_URL}/approver2/Home`,
            };

            if (accessToken) {
                const formData = new URLSearchParams();
                formData.append('access_token', accessToken);

                if (selectedRole === 'admin') {
                    formData.append('year', '2024');
                }

                const response = await fetch(apiUrlMap[selectedRole], {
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
                const data2 = responseData.response.UpcomingBookings;
                const data3 = responseData.response.TomorrowBookings;
                const data4 = responseData.response.PendingInvoice;

                // console.log(data2);
               if(userRole==='employee'){
                setBus(data2.bus_bookings_count || 0);
                setTaxi(data2.taxi_bookings_count || 0);
                setTrain(data2.train_bookings_count || 0);
                setFlight(data2.flight_bookings_count || 0);
                setHotel(data2.hotel_bookings_count || 0);
                setTotal_uc(data2.total_bookings_count || 0);
                setTotal_booking(data.total_bookings_count || 0);
                setTotal_user(data3.total_bookings_count || 0);
                setTotal_pa(data4.total_bookings_count || 0);
                setTotal_tom(data3.total_bookings_count || 0);
                // (data.total_active_users || 0);
               }
               else{
                setBus(data.uc_bus_bookings_count || 0);
                setTaxi(data.uc_taxi_bookings_count || 0);
                setTrain(data.uc_train_bookings_count || 0);
                setFlight(data.uc_flight_bookings_count || 0);
                setHotel(data.uc_hotel_bookings_count || 0);
                setTotal_uc(data.uc_total_bookings_count || 0);
                setTotal_booking(data.total_bookings_count || 0);
                setTotal_pa(data.pa_total_bookings_count || 0);
                setTotal_tom(data.tom_total_bookings_count || 0);
                setTotal_user(data.total_active_users || 0);
            }
        }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchdata2();
    }, []);
    const fetchdata2 = async () => {
        try {
            if (UserRole2) {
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
                    setTotal_uc(data.uc_total_bookings_count || 0);
                    setTotal_booking(data.total_bookings_count || 0);
                    setTotal_pa(data.pa_total_bookings_count || 0);
                    setTotal_tom(data.tom_total_bookings_count || 0);
                    setTotal_user(data.total_active_users || 0);

                    // console.log(Bus);
                }
            } else if (UserRole1) {
                if (access_token) {
                    const year = '2024';
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);

                    formData.append('year', year);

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
                    setTotal_uc(data.uc_total_bookings_count || 0);
                    setTotal_booking(data.total_bookings_count || 0);
                    setTotal_pa(data.pa_total_bookings_count || 0);
                    setTotal_tom(data.tom_total_bookings_count || 0);
                    setTotal_user(data.total_active_users || 0);
                }
            } else if (UserRole3) {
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
                    setTotal_uc(data.uc_total_bookings_count || 0);
                    setTotal_booking(data.total_bookings_count || 0);
                    setTotal_pa(data.pa_total_bookings_count || 0);
                    setTotal_tom(data.tom_total_bookings_count || 0);
                    setTotal_user(data.total_active_users || 0);
                }
            } else if (UserRole4) {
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
                    setTotal_uc(data.uc_total_bookings_count || 0);
                    setTotal_booking(data.total_bookings_count || 0);
                    setTotal_pa(data.pa_total_bookings_count || 0);
                    setTotal_tom(data.tom_total_bookings_count || 0);
                    setTotal_user(data.total_active_users || 0);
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
                                <img src="/assets/images/user-profile.jpeg" alt="img" className="w-24 h-24 rounded-full object-cover  mb-5" />
                                <p className="font-semibold  text-xl" style={{ color: '#785eff' }}>
                                    {userName}
                                </p>
                            </div>

                            <ul className="mt-5 flex flex-col max-w-[160px] m-auto space-y-4 font-semibold text-white-dark">
                                {/* {DefaultUser && (
                                    <button className="flex items-center gap-2">
                                        <IconUser className="w-5 h-5 shrink-0" />
                                        <select id="UserRole" className="form-select truncate w-full" value={selectedRole} onChange={handleRoleChange}>
                                            {getRoleOptions()}
                                        </select>
                                    </button>
                                )} */}
                                 {DefaultUser && (
                                <button className="flex items-center gap-2">
                                    <IconUser className="w-5 h-5 shrink-0" />
                                    <select id="roleSelect" className="form-select truncate w-full" value={selectedRole} onChange={(e) => handleRoleChange(e)}>
                                        {availableRoles.map((role) => (
                                            <option key={role.name} value={role.name.toLowerCase()}>
                                                {role.name.charAt(0).toUpperCase() + role.name.slice(1)}
                                            </option>
                                        ))}
                                    </select>
                                </button>
                                 )}
                                <li>
                                    <button className="flex items-center gap-2">
                                        <IconMail className="w-5 h-5 shrink-0" />
                                        <span className="ytruncate text-sm">{userEmail}</span>
                                    </button>
                                </li>

                                <li className="flex items-center gap-2">
                                    <IconPhone />
                                    <span className="whitespace-nowrap text-sm" dir="ltr">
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
                            <div className="table-responsive text-[#515365] text-sm dark:text-white-light font-semibold">
                                <table className="whitespace-nowrap">
                                    <thead>
                                        <tr>
                                            <th>Bookings</th>
                                            <th>Upcoming Bookings</th>
                                            <th>Number Of Bookings</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Taxi</td>
                                            <td>
                                                <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full">
                                                    <div className="bg-danger rounded-full" style={{ width: `${Taxi}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="text-danger">{Taxi}</td>
                                        </tr>
                                        <tr>
                                            <td>Bus</td>
                                            <td>
                                                <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full">
                                                    <div className="bg-info rounded-full" style={{ width: `${Bus}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="text-danger">{Bus}</td>
                                        </tr>
                                        <tr>
                                            <td>Train</td>
                                            <td>
                                                <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full">
                                                    <div className="bg-warning rounded-full" style={{ width: `${Train}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="text-danger">{Train}</td>
                                        </tr>
                                        <tr>
                                            <td>Hotel</td>
                                            <td>
                                                <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full">
                                                    <div className="bg-success rounded-full" style={{ width: `${Hotel}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="text-danger">{Hotel}</td>
                                        </tr>
                                        <tr>
                                            <td>Flight</td>
                                            <td>
                                                <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full">
                                                    <div className="bg-secondary rounded-full" style={{ width: `${Flight}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="text-danger">{Flight}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-8 mb-5 px-8 md:px-0 ">
                    <div className="panel">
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
                                        <h6 className="text-sm text-white-dark text-[13px] dark:text-white-dark">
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
                                        {userRole==='employee'&& (
                                            <h6 className="text-sm text-white-dark text-[13px] dark:text-white-dark">Total Tomorrow Bookings</h6>
                                        )}
                                         {!(userRole ==='employee')&& (
                                        <h6 className="text-sm text-white-dark text-[13px] dark:text-white-dark">Total Active Users</h6>
                                         )}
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
                                        <h6 className="text-sm text-white-dark text-[13px] dark:text-white-dark">Total Pending Bookings</h6>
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
                                        <h6 className="text-sm text-white-dark text-[13px] dark:text-white-dark">Total Bookings</h6>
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
{/*                   
                        <div className="panel">
                            <div className="flex items-center justify-between  mb-10 ml-3">
                                <h5 className="font-semibold text-lg dark:text-white-light">Change Password</h5>
                            </div>

                            <form className="space-y-5 ml-3" onSubmit={handleSubmit}>
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="currentPassword" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Current Password
                                    </label>
                                    <div className="relative textin">
                                        <input
                                            id="currentPassword"
                                            type={currentPasswordVisible ? 'text' : 'password'}
                                            placeholder="Current Password"
                                            value={InputValues.Current}
                                            onChange={(e) => handleInputChange('Current', e.target.value)}
                                            className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                        />
                                        <button
                                            type="button"
                                            className="absolute end-4 top-1/2 -translate-y-1/2"
                                            onMouseDown={() => togglePasswordVisibility('Current', true)}
                                            onMouseUp={() => togglePasswordVisibility('Current', false)}
                                        >
                                            {currentPasswordVisible ? <FontAwesomeIcon icon={faEye} style={{ width: '13px' }} /> : <FontAwesomeIcon icon={faEyeSlash} style={{ width: '13px' }} />}
                                        </button>
                                    </div>
                                </div>

                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="newPassword" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        New Password
                                    </label>
                                    <div className="relative textin">
                                        <input
                                            id="newPassword"
                                            type={newPasswordVisible ? 'text' : 'password'}
                                            placeholder="New Password"
                                            value={InputValues.New}
                                            onChange={(e) => handleInputChange('New', e.target.value)}
                                            className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                        />
                                        <button
                                            type="button"
                                            className="absolute end-4 top-1/2 -translate-y-1/2"
                                            onMouseDown={() => togglePasswordVisibility('New', true)}
                                            onMouseUp={() => togglePasswordVisibility('New', false)}
                                        >
                                            {newPasswordVisible ? <FontAwesomeIcon icon={faEye} style={{ width: '13px' }} /> : <FontAwesomeIcon icon={faEyeSlash} style={{ width: '13px' }} />}
                                        </button>
                                    </div>
                                </div>

                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="confirmPassword" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Confirm Password
                                    </label>
                                    <div className="relative textin">
                                        <input
                                            id="confirmPassword"
                                            type={confirmPasswordVisible ? 'text' : 'password'}
                                            placeholder="Confirm Password"
                                            value={InputValues.Confirm}
                                            onChange={(e) => handleInputChange('Confirm', e.target.value)}
                                            className="form-input-sm w-full h-full ps-10 placeholder:text-white-dark"
                                        />
                                        <button
                                            type="button"
                                            className="absolute end-4 top-1/2 -translate-y-1/2"
                                            onMouseDown={() => togglePasswordVisibility('Confirm', true)}
                                            onMouseUp={() => togglePasswordVisibility('Confirm', false)}
                                        >
                                            {confirmPasswordVisible ? <FontAwesomeIcon icon={faEye} style={{ width: '13px' }} /> : <FontAwesomeIcon icon={faEyeSlash} style={{ width: '13px' }} />}
                                        </button>
                                    </div>
                                </div>

                                <div className="flex justify-center">
                                    <button type="submit" className="btn btn-success btn-lg center">
                                        Update
                                    </button>
                                </div>
                            </form>
                        </div> */}
                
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
