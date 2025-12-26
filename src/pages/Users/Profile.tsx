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
import { faBusSimple, faCab, faEye, faEyeSlash, faHotel, faPlaneDeparture, faTrainSubway } from '@fortawesome/free-solid-svg-icons';
import IconPaperclip from '../../components/Icon/IconPaperclip';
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
    const access_token = localStorage.getItem('access_token');

    const userEmail = localStorage.getItem('userEmail');

    const contact = localStorage.getItem('contact');

    const DefaultUser = localStorage.getItem('user');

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
    const userRole = localStorage.getItem('userRole');

    const UserRole2 = localStorage.getItem('spoc_access_token');
    const UserRole3 = localStorage.getItem('approver1_access_token');
    const UserRole4 = localStorage.getItem('approver2_access_token');
    const UserRole1 = localStorage.getItem('admin_access_token');
    const approver1_name = localStorage.getItem('approver1_name');
    const approver1_contact = localStorage.getItem('approver1_contact');
    const approver1_email = localStorage.getItem('approver1_email');
    const approver2_name = localStorage.getItem('approver2_name');
    const approver2_contact = localStorage.getItem('approver2_contact');
    const approver2_email = localStorage.getItem('approver2_email');
    const currentRole = localStorage.getItem('currentRole');
    const spoc_name = localStorage.getItem(`${currentRole}_spoc_name`) || "";
    const spoc_contact = localStorage.getItem(`${currentRole}_spoc_contact`) || "";
    const spoc_email = localStorage.getItem(`${currentRole}_spoc_email`) || "";
    const userName = localStorage.getItem(`${currentRole}_userName`) || '';
    const is_bus = localStorage.getItem(`${currentRole}_is_bus`) == '1';
    const is_flight = localStorage.getItem(`${currentRole}_is_flight`) == '1';
    const is_hotel = localStorage.getItem(`${currentRole}_is_hotel`) == '1';
    const is_local = localStorage.getItem(`${currentRole}_is_local`) == '1';
    const is_outstation = localStorage.getItem(`${currentRole}_is_outstation`) == '1';
    const is_radio = localStorage.getItem(`${currentRole}_is_radio`) == '1';
    const is_train = localStorage.getItem(`${currentRole}_is_train`) == '1';
    const company_name = localStorage.getItem(`${currentRole}_company_name`);
    const has_auth_level = localStorage.getItem(`${currentRole}_has_auth_level`) || '';
    const UserRole5 = localStorage.getItem('access_token'); // employee token
    const Designation = localStorage.getItem('designation');
    const Band = localStorage.getItem('band');
    ;
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body["main color"]);
        // document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body["textColor2"]);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body["Hover-color"]);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }
    interface FlyerDetail {
        airline_name: string;
        loyalty_number: string;
        frequent_flyer_no: string;
    }

    const [flyerDetails, setFlyerDetails] = useState<FlyerDetail[]>([]);
    const [loading, setLoading] = useState(false);

    // Fetch frequent flyer details only if employee
    useEffect(() => {
        const fetchFrequentFlyerDetails = async () => {
            try {
                if (access_token) {


                    setLoading(true);
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    const response = await fetch(
                        "https://demo.taxivaxi.com/api/employee/getPeopleFrequentFlyerDetails",
                        {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                            body: formData.toString(),
                        }
                    );
                    const data = await response.json();

                    if (data.success === "1" && data.response?.frequent_flyer_details) {
                        setFlyerDetails(data.response.frequent_flyer_details);
                    } else {
                        setFlyerDetails([]);
                    }
                }
            } catch (error) {
                console.error("Error fetching frequent flyer details:", error);
            } finally {
                setLoading(false);
            }
        };

        if (userRole === "employee") {
            fetchFrequentFlyerDetails();
        }
    }, [userRole]);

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
        const currentRole = localStorage.getItem('userRole') || '';
        setSelectedRole(currentRole);

        // Get available roles from session storage
        const storedRoles = localStorage.getItem('availableRoles');
        // console.log(storedRoles);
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
        const rolesData = JSON.parse(localStorage.getItem('availableRoles') || '[]');

        // Find the selected role's data
        const roleData = rolesData.find((role: { name: string }) => role.name.toLowerCase() === newRole);

        // Check if the role has a valid access token
        if (roleData && roleData.data && roleData.data.access_token) {
            // Set current role in localStorage and update state
            localStorage.setItem('currentRole', newRole);
            localStorage.setItem('userRole', newRole);
            localStorage.setItem(`${newRole}_access_token`, roleData.data.access_token);
            setSelectedRole(newRole);

            // Navigate to the respective role dashboard
            navigate(`/${newRole.charAt(0).toUpperCase() + newRole.slice(1)}/Dashboard`);

            // Refresh to apply the new role settings
            window.location.reload();
        } else {
            alert(`You Do Not Have Access For ${newRole.charAt(0).toUpperCase() + newRole.slice(1)} Portal.`);
        }
    };

    // Function to get all role options available in localStorage
    const getRoleOptions = () => {
        const roles = JSON.parse(localStorage.getItem('availableRoles') || '[]');
        return roles.map((role: { name: string }) => (
            <option key={role.name} value={role.name.toLowerCase()}>
                {role.name.charAt(0).toUpperCase() + role.name.slice(1)}
            </option>
        ));
    };

    useEffect(() => {
        if (DefaultUser === 'user' && selectedRole) {
            fetchData();

        }
    }, [selectedRole, DefaultUser]);

    const fetchData = async () => {

        try {
            const accessToken = localStorage.getItem(`${selectedRole}_access_token`);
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
                    formData.append('year', '2025');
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
                if (userRole === 'employee') {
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
                } else {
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
            if (userRole == 'spoc') {
                console.log('hi');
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
            } else if (userRole === 'admin') {
                if (access_token) {
                    const year = '2025';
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
            } else if (userRole === 'approver1') {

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
            } else if (userRole === 'approver2') {
                if (access_token) {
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

            } else if (userRole === 'employee') {
                if (access_token) {
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);

                    const response = await fetch(`${API_BASE_URL}/employee/employeehome`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    const responseData = await response.json();
                    const data = responseData.response.UpcomingBookings;
                    setBus(data.bus_bookings_count || 0);
                    setTaxi(data.taxi_bookings_count || 0);
                    setTrain(data.train_bookings_count || 0);
                    setFlight(data.flight_bookings_count || 0);
                    setHotel(data.hotel_bookings_count || 0);
                    setTotal_uc(data.total_bookings_count || 0);

                    const TotalBookings = responseData.response.TotalBookings;
                    setTotal_booking(TotalBookings.total_bookings_count || 0);
                    const TomorrowBookings = responseData.response.TomorrowBookings

                    setTotal_tom(TomorrowBookings.total_bookings_count || 0);
                    const PendingApprovalBookings = responseData.response.PendingApprovalBookings;
                    setTotal_pa(PendingApprovalBookings.total_bookings_count || 0);

                    // setTotal_user(data.total_active_users || 0);
                }
            }
        } catch (error) { }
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
                <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 px-8 md:px-4 gap-8 mb-2">
                    {/* Profile Section */}
                    <div className="panel bg-white shadow-md rounded-lg p-6 dark:bg-gray-800">
                        <div className="flex items-center justify-between mb-6">
                            <h5 className="font-semibold text-xl text-gray-800 dark:text-white">Profile</h5>
                        </div>
                        <div className="flex gap-5 space-y-3">
                            <img src="/assets/images/user-profile.jpeg" alt="User Profile" className=" rounded-full object-cover mb-4 shadow-md profile-photo" />

                            <div>
                                <p className="font-semibold text-lg theme-text"> {userName ? userName.charAt(0).toUpperCase() + userName.slice(1) : 'Guest'}</p>
                                <h2 className="text-xs ltr:ml-2 userRole rtl:mr-3  sm:mt-0">
                                    Role : <span style={{ color: 'green', fontWeight: 'bold' }}>{userRole}</span>
                                </h2>
                                {/* {DefaultUser && (
                           <select
                                            id="roleSelect"
                                            className="w-full form-select px-3 mt-2 py-2 border border-gray-300 rounded-lg text-gray-800 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                            value={selectedRole}
                                            onChange={(e) => handleRoleChange(e)}
                                        >
                                            {availableRoles.map((role) => (
                                                <option key={role.name} value={role.name.toLowerCase()}>
                                                    {role.name.charAt(0).toUpperCase() + role.name.slice(1)}
                                                </option>
                                            ))}
                                        </select>
                           )} */}

                            </div>



                        </div>
                        <ul className=" space-y-3">

                            <li>
                                <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                    <IconMail className="w-3 h-3" />
                                    <span className="truncate font-semibold text-xs">{userEmail}</span>
                                </button>
                            </li>
                            <li>
                                <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                    <IconPhone className="w-3 h-3" />
                                    <span className="truncate font-semibold text-xs">{contact || 'NA'}</span>
                                </button>
                            </li>
                            <li>
                                <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                    <IconCalendar className="w-3 h-3" />
                                    <span className="truncate font-semibold text-xs">{company_name}</span>
                                </button>
                            </li>
                            {userRole === 'employee' && (
                                <>
                                    <li>
                                        <div className='flex flex-row gap-3 text-gray-700 dark:text-gray-300 cursor-pointer'>
                                            <IconPencilPaper className="w-3 h-3" />
                                            <span className="truncate font-semibold text-xs">{Designation ? Designation : 'NA'}</span>
                                        </div>
                                    </li>
                                    <li>
                                        <div className='flex flex-row gap-3 text-gray-700 dark:text-gray-300 cursor-pointer'>
                                            <IconPaperclip className="w-3 h-3" />
                                            <span className="truncate font-semibold text-xs">  {Band ? Band : 'NA'}</span>
                                        </div>
                                    </li>
                                </>
                            )}
                        </ul>


                        {(userRole === 'spoc' || userRole === 'employee') && (

                            <div className="max-w-lg mx-auto pt-2 bg-white mt-2 ">
                                <h6 className="font-medium theme-text text-center">
                                    {userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) : 'Guest'} Access
                                </h6>
                                <div className="grid grid-cols-3 sm:grid-cols-4  mt-4">
                                    {is_bus && (
                                        <div className="flex flex-col items-center text-center">
                                            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-500 rounded-full shadow-sm">
                                                <i className="fas fa-bus text-xl"></i>
                                            </div>
                                            <span className="mt-2 text-xs text-black-500 font-semibold ">Bus</span>
                                        </div>
                                    )}
                                    {is_flight && (
                                        <div className="flex flex-col items-center text-center">
                                            <div className="flex items-center justify-center w-10 h-10 bg-green-100 text-green-500 rounded-full shadow-sm">
                                                <i className="fas fa-plane text-xl"></i>
                                            </div>
                                            <span className="mt-2 text-xs text-black-500 font-semibold ">Flight</span>
                                        </div>
                                    )}
                                    {is_hotel && (
                                        <div className="flex flex-col items-center text-center">
                                            <div className="flex items-center justify-center w-10 h-10 bg-purple-100 text-purple-500 rounded-full shadow-sm">
                                                <i className="fas fa-hotel text-xl"></i>
                                            </div>
                                            <span className="mt-2 text-xs text-black-500 font-semibold ">Hotel</span>
                                        </div>
                                    )}
                                    {is_train && (
                                        <div className="flex flex-col items-center text-center">
                                            <div className="flex items-center justify-center w-10 h-10 bg-indigo-100 text-indigo-500 rounded-full shadow-sm">
                                                <i className="fas fa-train text-xl"></i>
                                            </div>
                                            <span className="mt-2 text-xs text-black-500 font-semibold ">Train</span>
                                        </div>
                                    )}
                                    {is_outstation && (
                                        <div className="flex flex-col items-center text-center ">
                                            <div className="flex items-center justify-center w-10 h-10 bg-red-100 text-red-500 rounded-full shadow-sm">
                                                <i className="fas fa-car text-xl"></i>
                                            </div>
                                            <span className="mt-2 text-xs text-black-500 font-semibold ">Outstation</span>
                                        </div>
                                    )}
                                    {is_local && (
                                        <div className="flex flex-col items-center text-center ">
                                            <div className="flex items-center justify-center w-10 h-10 bg-yellow-100 text-yellow-500 rounded-full shadow-sm">
                                                <i className="fas fa-car text-xl"></i>
                                            </div>
                                            <span className="mt-2 text-xs text-black-500 font-semibold ">Local</span>
                                        </div>
                                    )}
                                    {is_radio && (
                                        <div className="flex flex-col items-center text-center ">
                                            <div className="flex items-center justify-center w-10 h-10 bg-pink-100 text-pink-500 rounded-full shadow-sm">
                                                <i className="fas fa-car text-xl"></i>
                                            </div>
                                            <span className="mt-2 text-xs text-black-500 font-semibold ">Radio</span>
                                        </div>
                                    )}

                                </div>
                            </div>

                        )}

                        {/* Admin, Approver 1, Approver 2 */}
                        {(userRole === 'admin' || userRole === 'approver1' || userRole === 'approver2') && (
                            <div className="max-w-lg mx-auto pt-2 bg-white mt-2 ">
                                <h6 className="font-medium theme-text text-center">
                                    {userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) : 'Guest'} Access
                                </h6>
                                <div className="grid grid-cols-3 sm:grid-cols-4  mt-4">

                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-500 rounded-full shadow-sm">
                                            <i className="fas fa-bus text-xl"></i>
                                        </div>
                                        <span className="mt-2 text-xs text-black-500 font-semibold ">Bus</span>
                                    </div>

                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex items-center justify-center w-10 h-10 bg-green-100 text-green-500 rounded-full shadow-sm">
                                            <i className="fas fa-plane text-xl"></i>
                                        </div>
                                        <span className="mt-2 text-xs text-black-500 font-semibold ">Flight</span>
                                    </div>

                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex items-center justify-center w-10 h-10 bg-purple-100 text-purple-500 rounded-full shadow-sm">
                                            <i className="fas fa-hotel text-xl"></i>
                                        </div>
                                        <span className="mt-2 text-xs text-black-500 font-semibold ">Hotel</span>
                                    </div>

                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex items-center justify-center w-10 h-10 bg-indigo-100 text-indigo-500 rounded-full shadow-sm">
                                            <i className="fas fa-train text-xl"></i>
                                        </div>
                                        <span className="mt-2 text-xs text-black-500 font-semibold ">Train</span>
                                    </div>

                                    <div className="flex flex-col items-center text-center ">
                                        <div className="flex items-center justify-center w-10 h-10 bg-red-100 text-red-500 rounded-full shadow-sm">
                                            <i className="fas fa-car text-xl"></i>
                                        </div>
                                        <span className="mt-2 text-xs text-black-500 font-semibold ">Outstation</span>
                                    </div>


                                    <div className="flex flex-col items-center text-center ">
                                        <div className="flex items-center justify-center w-10 h-10 bg-yellow-100 text-yellow-500 rounded-full shadow-sm">
                                            <i className="fas fa-car text-xl"></i>
                                        </div>
                                        <span className="mt-2 text-xs text-black-500 font-semibold ">Local</span>
                                    </div>

                                    {/* <div className="flex flex-col items-center text-center ">
                                        <div className="flex items-center justify-center w-10 h-10 bg-pink-100 text-pink-500 rounded-full shadow-sm">
                                            <i className="fas fa-car text-xl"></i>
                                        </div>
                                        <span className="mt-2 text-xs text-black-500 font-semibold ">Radio</span>
                                    </div> */}


                                </div>
                            </div>
                        )}
                    </div>



                    {/* Bookings Section */}
                    <div className="panel lg:col-span-2 xl:col-span-3 bg-white shadow-md rounded-lg p-6 dark:bg-gray-800">
                        <div className="mb-6">
                            <h5 className="font-semibold text-xl text-gray-800 dark:text-white mb-4">Upcoming Bookings</h5>
                            <div className="space-y-4">
                                {[
                                    { type: 'Taxi', progress: Taxi, color: 'bg-red-500', icon: <FontAwesomeIcon icon={faCab} style={{ width: '30px' }} className='profile-icon' /> },
                                    { type: 'Bus ', progress: Bus, color: 'bg-blue-500', icon: <FontAwesomeIcon icon={faBusSimple} style={{ width: '30px' }} className='profile-icon' /> },
                                    { type: 'Train', progress: Train, color: 'bg-yellow-500', icon: <FontAwesomeIcon icon={faTrainSubway} style={{ width: '30px' }} className='profile-icon' /> },
                                    { type: 'Hotel', progress: Hotel, color: 'bg-green-500', icon: <FontAwesomeIcon icon={faHotel} style={{ width: '30px' }} className='profile-icon' /> },
                                    { type: 'Flight', progress: Flight, color: 'bg-purple-500', icon: <FontAwesomeIcon icon={faPlaneDeparture} style={{ width: '30px' }} className='profile-icon' /> },
                                ].map(({ type, progress, color, icon }) => (
                                    <div key={type} className="flex items-center justify-between p-1 bg-white dark:bg-gray-900 rounded-lg shadow-md">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 flex items-center justify-center text-xl text-white rounded-lg`}>{ }</div>
                                            <div>
                                                <h3 className="text-sm title font-medium text-gray-800 dark:text-white">{type}</h3>
                                                {/* <p className="text-sm text-gray-600 dark:text-gray-400">
                            {progress}% of upcoming bookings
                        </p> */}
                                            </div>
                                        </div>
                                        <div className="w-2/5">
                                            <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full">
                                                <div className={`h-full ${color} rounded-full`} style={{ width: `${progress}%` }}></div>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-sm title font-semibold text-gray-800 dark:text-white">{progress}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                {userRole === 'employee' && flyerDetails?.length > 0 && (
                    <div className="px-5">
                        <div className="panel lg:col-span-2 xl:col-span-3 bg-white shadow-md rounded-lg p-6 dark:bg-gray-800 mt-5 mb-5">
                            <div className="mb-5">
                                <h5 className="font-semibold text-lg dark:text-white-light">
                                    Frequent Flyer
                                </h5>
                            </div>

                            {loading ? (
                                <p className="text-center text-gray-500">Loading details...</p>
                            ) : (
                                <div className="space-y-4">
                                    {flyerDetails.map((item, index) => (
                                        <div
                                            key={index}
                                            className="border border-[#ebedf2] rounded dark:bg-[#1b2e4b] dark:border-0"
                                        >
                                            <div className="flex items-center justify-between p-4 py-2">
                                                <div className="grid place-content-center w-9 h-9 rounded-md bg-secondary-light dark:bg-secondary text-secondary dark:text-secondary-light">
                                                    <FontAwesomeIcon
                                                        icon={faPlaneDeparture}
                                                        style={{ width: '30px' }}
                                                        className="profile-icon"
                                                    />
                                                </div>
                                                <div className="ltr:ml-4 rtl:mr-4 flex items-start justify-between flex-auto font-semibold">
                                                    <h6 className="text-white-dark text-[13px] dark:text-white-dark">
                                                        {item.airline_name}
                                                        <span className="block text-base text-[#515365] dark:text-white-light">
                                                            Loyalty No: {item.loyalty_number}
                                                        </span>
                                                    </h6>
                                                    <p className="ltr:ml-auto rtl:mr-auto text-secondary">
                                                        Frequent Flyer No <br></br>{item.frequent_flyer_no}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}


                {(userRole == 'spoc' || userRole == 'employee') ? (
                    <div className=" grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 px-8 md:px-4 gap-8 mb-2">
                        <div className="panel bg-white shadow-md rounded-lg p-6 dark:bg-gray-800">
                            {(has_auth_level == '1') && (userRole == 'spoc' || userRole == 'employee') && (
                                <>
                                    {approver1_email == approver2_email ? (
                                        <ul className=" space-y-3">
                                            <h6 className='font-medium theme-text text-center'>Approver Details</h6>
                                            <li>
                                                <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                                    <IconUser className="w-3 h-3" />
                                                    <span className="truncate font-semibold text-xs">{approver1_name}</span>
                                                </button>
                                            </li>
                                            <li>
                                                <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                                    <IconPhone className="w-3 h-3" />
                                                    <span className="truncate font-semibold text-xs">{approver1_contact || 'NA'}</span>
                                                </button>
                                            </li>
                                            <li>
                                                <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                                    <IconMail className="w-3 h-3" />
                                                    <span className="truncate font-semibold text-xs">{approver1_email || 'NA'}</span>
                                                </button>
                                            </li>
                                        </ul>
                                    ) : (
                                        <>
                                            <ul className=" space-y-3">
                                                <h6 className='font-medium theme-text text-center'>Approver 1 Details</h6>
                                                <li>
                                                    <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                                        <IconUser className="w-3 h-3" />
                                                        <span className="truncate font-semibold text-xs">{approver1_name}</span>
                                                    </button>
                                                </li>
                                                <li>
                                                    <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                                        <IconPhone className="w-3 h-3" />
                                                        <span className="truncate font-semibold text-xs">{approver1_contact || 'NA'}</span>
                                                    </button>
                                                </li>
                                                <li>
                                                    <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                                        <IconMail className="w-3 h-3" />
                                                        <span className="truncate font-semibold text-xs">{approver1_email || 'NA'}</span>
                                                    </button>
                                                </li>
                                            </ul>
                                            <ul className=" space-y-3">
                                                <h6 className='font-medium theme-text text-center'>Approver 2 Details</h6>
                                                <li>
                                                    <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                                        <IconUser className="w-3 h-3" />
                                                        <span className="truncate font-semibold text-xs">{approver2_name}</span>
                                                    </button>
                                                </li>
                                                <li>
                                                    <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                                        <IconPhone className="w-3 h-3" />
                                                        <span className="truncate font-semibold text-xs">{approver2_contact || 'NA'}</span>
                                                    </button>
                                                </li>
                                                <li>
                                                    <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                                        <IconMail className="w-3 h-3" />
                                                        <span className="truncate font-semibold text-xs">{approver2_email || 'NA'}</span>
                                                    </button>
                                                </li>
                                            </ul>
                                        </>
                                    )}
                                </>
                            )}
                            {userRole == 'employee' && (
                                <ul className=" space-y-3">
                                    <h6 className='font-medium theme-text text-center'>Spoc Details</h6>
                                    <li>
                                        <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                            <IconUser className="w-3 h-3" />
                                            <span className="truncate font-semibold text-xs">{spoc_name}</span>
                                        </button>
                                    </li>
                                    <li>
                                        <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                            <IconPhone className="w-3 h-3" />
                                            <span className="truncate font-semibold text-xs">{spoc_contact || 'NA'}</span>
                                        </button>
                                    </li>
                                    <li>
                                        <button className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                            <IconMail className="w-3 h-3" />
                                            <span className="truncate font-semibold text-xs">{spoc_email || 'NA'}</span>
                                        </button>
                                    </li>
                                </ul>
                            )}
                        </div>
                        <div className="panel lg:col-span-2 xl:col-span-3 bg-white shadow-md rounded-lg p-6 dark:bg-gray-800">
                            <div className="mb-6">
                                <h5 className="font-semibold text-lg dark:text-white-light">Summary</h5>
                            </div>
                            <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">
                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-secondary ">
                                            <IconShoppingBag />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title ">Total Upcoming Bookings</h6>
                                            <p className="text-white font-semibold">{total_uc}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-info ">
                                            <IconBook />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title ">{userRole === 'employee' ? 'Total Tomorrow Bookings' : 'Total Active Users'}</h6>
                                            <p className="text-white font-semibold">{total_user}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-info ">
                                            <IconTag />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title ">Total Pending Bookings</h6>
                                            <p className="text-white font-semibold">{total_pa}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-warning ">
                                            <IconCreditCard />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title ">Total Bookings</h6>
                                            <p className="text-white font-semibold">{total_booking}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className='px-5'>
                        <div className="panel">
                            <div className="mb-6">
                                <h5 className="font-semibold text-lg dark:text-white-light">Summary</h5>
                            </div>
                            <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">
                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-secondary ">
                                            <IconShoppingBag />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title ">Total Upcoming Bookings</h6>
                                            <p className="text-white font-semibold">{total_uc}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-info ">
                                            <IconBook />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title ">{userRole === 'employee' ? 'Total Tomorrow Bookings' : 'Total Active Users'}</h6>
                                            <p className="text-white font-semibold">{total_user}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-info ">
                                            <IconTag />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title ">Total Pending Bookings</h6>
                                            <p className="text-white font-semibold">{total_pa}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-warning ">
                                            <IconCreditCard />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title ">Total Bookings</h6>
                                            <p className="text-white font-semibold">{total_booking}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
