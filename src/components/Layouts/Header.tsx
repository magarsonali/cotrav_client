import { Fragment, SetStateAction, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { IRootState } from '../../store';
import { toggleRTL, toggleTheme, toggleSidebar } from '../../store/themeConfigSlice';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Dropdown from '../Dropdown';
import IconMenu from '../Icon/IconMenu';
import IconUser from '../Icon/IconUser';
import moment from 'moment';
import IconLogout from '../Icon/IconLogout';
import IconMenuDocumentation from '../Icon/Menu/IconMenuDocumentation';
import Masterbookingform from '../../pages/Employee/UnifiedBookings/Unifiedbookingform';

import {
    faBagShopping,
    faBasketShopping,
    faBell,
    faBellConcierge,
    faBellSlash,
    faBottleWater,
    faBowlFood,
    faBus,
    faBusSimple,
    faCab,
    faCircleDollarToSlot,
    faCode,
    faHome,
    faHotel,
    faInfoCircle,
    faMoneyBill,
    faPeopleGroup,
    faPlane,
    faPlaneDeparture,
    faScrewdriver,
    faScrewdriverWrench,
    faShoppingBag,
    faSubway,
    faTaxi,
    faTrain,
    faTrainSubway,
    faUser,
    faUserGroup,
    faUtensils,
} from '@fortawesome/free-solid-svg-icons';
import { Dialog, Tab, Transition } from '@headlessui/react';
import { ButtonGroup } from '@mantine/core/lib/Button/ButtonGroup/ButtonGroup';
import IconX from '../Icon/IconX';
import IconInfoCircle from '../Icon/IconInfoCircle';
import IconXCircle from '../Icon/IconXCircle';
import IconBellBing from '../Icon/IconBellBing';
import { API_BASE_URL } from '../../pages/API';
import { MomentInput } from 'moment';
import IconPencil from '../Icon/IconPencil';

interface CustomNotification {
    reference_no: string;
    booking_datetime: string;
    type: string;
    booking_date: string;
}
import Swal from 'sweetalert2';
import { event } from 'jquery';
import { FaTripadvisor } from 'react-icons/fa';

const Header: React.FC = () => {
    const location = useLocation();

    const userRole = localStorage.getItem('userRole');
    const [modal1, setModal1] = useState(false);
    const currentRole = localStorage.getItem('currentRole');
    const userName = localStorage.getItem(`${userRole}_userName`) || '';
    const userEmail = localStorage.getItem('userEmail');
    const has_assessment_codes = localStorage.getItem('admin_has_assessment_codes') || '';
    const has_project_code = localStorage.getItem('admin_has_project_code') || '';
    const has_auth_level = localStorage.getItem('admin_has_auth_level') == '1';
    const has_reporting_manager = localStorage.getItem(`${currentRole}_has_reporting_manager`) || '';
    const navigate = useNavigate();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const dispatch = useDispatch();
    const [showCustomizer, setShowCustomizer] = useState(false);
    const { t } = useTranslation();

    // const access_token = localStorage.getItem('access_token');
    const Train = localStorage.getItem('is_train') == '1';
    const Bus = localStorage.getItem('is_bus') == '1';
    const Hotel = localStorage.getItem('is_hotel') == '1';
    const Flight = localStorage.getItem('is_flight') == '1';
    const Admin_id = localStorage.getItem(`${currentRole}_admin_id`) || '';
    const Spoc_Admin_id = localStorage.getItem('spoc_admin_id') == '1';
    // const Employee = localStorage.getItem('is_employee_self_spoc') == '0';
    const UserRole1 = localStorage.getItem('userRole') == 'admin';
    const UserRole2 = localStorage.getItem('userRole') == 'spoc';
    const UserRole3 = localStorage.getItem('userRole') == 'approver1';
    const UserRole4 = localStorage.getItem('userRole') == 'approver2';
    const UserRole5 = localStorage.getItem('userRole') == 'employee';
    const Admin_Bills = localStorage.getItem('admin_has_biiling') == '1';
    const DefaultUser = localStorage.getItem('user');
    const has_trip_booking_access = localStorage.getItem(`${currentRole}_has_trip_booking_access`) || '';
    const web_logo = localStorage.getItem(`${currentRole}_web_logo`);
    // console.log(web_logo);
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;

    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--header--bgcolor', themeColor.header['Background-color']);
        document.documentElement.style.setProperty('--variable--header--text', themeColor.header['textColor']);
        document.documentElement.style.setProperty('--variable--header--hovercolor', themeColor.header['hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }

    const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--variable--header--bgcolor').trim();

    const access_token = localStorage.getItem('access_token');
    if (UserRole3) {
        const approver_access_token = localStorage.getItem('');
    }
    if (UserRole4) {
        const approver_access_token = localStorage.getItem('');
    }
    const defaultRoute = location.pathname;

    const selected = location.pathname;
    const handleSelect = (route: string) => { };
    const [selectedRole, setSelectedRole] = useState<string>('');
    const [availableRoles, setAvailableRoles] = useState<{ name: string }[]>([]);
    const handleLogout = () => {
        // Clear all items from session storage
        setNotifications([]);
        localStorage.clear();
        document.documentElement.style.setProperty('--variable--fontFamily', 'Nunito, sans-serif');
    };
    const handleAlert = () => {
        // event.preventDefault();

        Swal.fire({
            title: 'Are you sure?',
            text: 'Do you really want to Sign Out?',
            // icon: 'warning',
            showCancelButton: true, // Shows the "No" button
            confirmButtonColor: themeColor, // Color for "Yes" button
            cancelButtonColor: '#d33', // Color for "No" button
            confirmButtonText: 'Yes, Sign Out!',
            cancelButtonText: 'No, stay',
            customClass: 'sweet-alerts',
        }).then((result) => {
            if (result.isConfirmed) {
                // User clicked "Yes"
                handleLogout();
                navigate('/login');
                // Reloads the page
            } else {
                // User clicked "No" or dismissed the alert
            }
        });
    };
    useEffect(() => {
        const storedCurrentRole = localStorage.getItem('userRole') || '';
        // console.log('Stored Current Role:', storedCurrentRole); // Debugging line
        if (storedCurrentRole) {
            setSelectedRole(storedCurrentRole);
        }

        const storedRoles = localStorage.getItem('availableRoles');
        // console.log('Stored Roles:', storedRoles); // Debugging line
        if (storedRoles) {
            try {
                const rolesArray = JSON.parse(storedRoles);
                // console.log('Parsed Roles Array:', rolesArray); // Debugging line
                setAvailableRoles(rolesArray);
            } catch (error) {
                console.error('Error parsing stored roles:', error);
            }
        }
    }, [modal1]);

    const handleRoleChange = (newRole: string) => {
        // console.log('Selected Role:', newRole);
        const rolesData = JSON.parse(localStorage.getItem('availableRoles') || '[]');
        // console.log(rolesData);

        if (!Array.isArray(rolesData) || rolesData.length === 0) {
            alert('No available roles found.');
            return;
        }

        const roleData = rolesData.find((role: { name: string }) => role.name.toLowerCase() === newRole.toLowerCase());
        // console.log('Role Data:', roleData);

        if (roleData && roleData.data?.access_token) {
            const roleData = rolesData.find((role: { name: string }) => role.name.toLowerCase() === newRole.toLowerCase());
            // console.log('Role Data:', roleData);

            if (roleData && roleData.data?.access_token) {
                const lowerCaseRole = newRole.toLowerCase();

                // Set the dynamic role-related localStorage values
                const roleValues = {
                    currentRole: lowerCaseRole,
                    userRole: lowerCaseRole,
                    [`${lowerCaseRole}_access_token`]: roleData.data.access_token,
                    [`${lowerCaseRole}_emp_id`]: roleData.data.emp_id,
                    [`${lowerCaseRole}_id`]: roleData.data.id,
                    [`${lowerCaseRole}employee_id`]: roleData.data.employee_id,
                    [`${lowerCaseRole}_is_local`]: roleData.data.is_local,
                    [`${lowerCaseRole}_has_assessment_codes`]: roleData.data.has_assessment_codes,
                    [`${lowerCaseRole}_has_project_code`]: roleData.data.has_project_code,
                    [`${lowerCaseRole}_has_auth_level`]: roleData.data.has_auth_level,

                    [`${lowerCaseRole}_has_single_employee`]: roleData.data.has_single_employee,
                    [`${lowerCaseRole}_is_outstation`]: roleData.data.is_outstation,
                    [`${lowerCaseRole}_is_radio`]: roleData.data.is_radio,
                    [`${lowerCaseRole}_is_bus`]: roleData.data.is_bus,
                    [`${lowerCaseRole}_is_train`]: roleData.data.is_train,
                    [`${lowerCaseRole}_is_flight`]: roleData.data.is_flight,
                    [`${lowerCaseRole}employee_is_flight`]: roleData.data.is_flight,
                    [`${lowerCaseRole}_is_hotel`]: roleData.data.is_hotel,
                    [`${lowerCaseRole}_admin_id`]: roleData.data.admin_id,
                    [`${lowerCaseRole}_subgroup_id`]: roleData.data.subgroup_id,
                    [`${lowerCaseRole}_group_id`]: roleData.data.group_id,
                    [`${lowerCaseRole}_userName`]: roleData.data.employee_name,
                    [`${lowerCaseRole}_userID`]: roleData.data.employee_id,
                    [`${lowerCaseRole}_company_name`]: roleData.data.corporate_name,
                    [`${lowerCaseRole}_web_logo`]: roleData.data.website_logo,
                    [`${lowerCaseRole}_colors`]: JSON.stringify(roleData.data.colors),
                    [`${lowerCaseRole}_has_admin_approve`]: roleData.data.has_admin_approve,
                    [`${lowerCaseRole}_gender`]: roleData.data.gender,
                    [`${lowerCaseRole}_designation`]: roleData.data.designation,
                    [`${lowerCaseRole}_has_reporting_manager`]: roleData.data.has_reporting_manager,
                    [`${lowerCaseRole}_department`]: roleData.data.department,
                    [`${lowerCaseRole}_has_trip_booking_access`]: roleData.data.has_trip_booking_access,
                    [`${lowerCaseRole}_has_biiling`]: roleData.data.has_billing_admin_auth_level,
                    [`${lowerCaseRole}_client_name`]: roleData.data.client_name,
                    [`${lowerCaseRole}_card_bg_color`]: roleData.data.card_bg_color,
                    [`${lowerCaseRole}_ticket_price`]: roleData.data.show_ticket_price,
                    [`${lowerCaseRole}_ticket_price`]: roleData.data.show_ticket_price,
                    [`billing_date_basis`]: roleData.data.billing_date_basis,
                    [`hotel_service_date_basis`]: roleData.data.hotel_service_date_basis,
                    [`has_auth_level_after_options`]: roleData.data.has_auth_level_after_options,
                };

                // Set localStorage values and log them
                Object.entries(roleValues).forEach(([key, value]) => {
                    localStorage.setItem(key, value);
                    console.log(`localStorage Key: ${key}, Value: ${value}`);
                });

                setSelectedRole(newRole);

                // Navigate to the respective dashboard
                const path = `/${newRole.charAt(0).toUpperCase() + newRole.slice(1)}/Dashboard`;
                // console.log('Navigating to:', path);
                navigate(path);

                // Close the modal
                setModal1(false);
            }
        } else {
            alert(`You do not have access for the ${newRole.charAt(0).toUpperCase() + newRole.slice(1)} portal.`);
        }
    };

    const handleNotificationClick = (type: string, id: string) => {
        let route = '';
        const bookingid = id.replace(/\D/g, '');
        switch (type) {
            case 'Taxi':
                route = `/Taxi/view/${bookingid}`;
                break;
            case 'Flight':
                route = `/Flight/view/${bookingid}`;
                break;
            case 'Train':
                route = `/Train/view/${bookingid}`;
                break;
            case 'Bus':
                route = `/Bus/view/${bookingid}`;
                break;
            case 'Hotel':
                route = `/Hotel/view/${bookingid}`;
                break;
            default:
                route = '/';
        }
        // Append the dynamic user role to the route
        if (userRole === 'approver1') {
            const finalRoute = `/Approver_1${route}`;
            navigate(finalRoute, { state: { bookingId: id } });
            setShowCustomizer(false);
        } else if (userRole === 'approver2') {
            const finalRoute = `/Approver_2${route}`;
            navigate(finalRoute, { state: { bookingId: id } });
            setShowCustomizer(false);
        }
    };

    const [notifications, setNotifications] = useState<CustomNotification[]>([]); // Use an array type

    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        const savedNotifications = sessionStorage.getItem('notifications');
        if (savedNotifications) {
            setNotifications(JSON.parse(savedNotifications));
        } else if (UserRole3 || UserRole4) {
            fetchNotifications();
        }
    }, [UserRole3, UserRole4]);

    let approver_access_token = '';
    if (UserRole3) {
        approver_access_token = localStorage.getItem('approver1_access_token') || '';
    } else if (UserRole4) {
        approver_access_token = localStorage.getItem('approver2_access_token') || '';
    }

    const fetchNotifications = async () => {
        try {
            if (approver_access_token && userRole) {
                //   const  userRole='Approver 1';

                const formData = new URLSearchParams();
                formData.append('access_token', approver_access_token);
                formData.append('user_type', userRole);
                // console.log(formData.toString())
                const response = await fetch(`${API_BASE_URL}/notification/getAllApproverBookings`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: formData.toString(),
                });

                if (!response.ok) throw new Error('Network response was not ok');

                const responseData = await response.json();
                setNotifications(responseData.response || []);
            }
        } catch (error) {
            console.error('Error fetching notifications:', error);
        }
    };

    const getTimeDifference = (bookingDateTime: string): string => {
        // console.log(bookingDateTime);
        const now = moment();
        const bookingTime = moment(bookingDateTime);
        const diffMinutes = now.diff(bookingTime, 'minutes');

        if (diffMinutes < 60) {
            return `${diffMinutes} min${diffMinutes > 1 ? 's' : ''} ago`;
        } else {
            const diffHours = now.diff(bookingTime, 'hours');
            return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        }
    };

    const removeNotification = (value: string) => {
        setNotifications(notifications.filter((notification) => notification.reference_no !== value));
    };

    const [selectedButton, setSelectedButton] = useState('');

    // Function to handle button click
    const handleButtonClick = (button: SetStateAction<string>) => {
        setSelectedButton(button);
    };
    //Subdomain condition

    const Hostname = window.location.hostname;
    const parts = Hostname.split('.');
    const Host_Name = parts[0];
    const [Logo, setLogo] = useState('');
    useEffect(() => {
        if (Host_Name === 'innovatiview' || Host_Name == 'demoinnovatiview') {
            setLogo('/assets/images/Innovative_logo.svg');
        } else if (Host_Name === 'getitrent') {
            setLogo('/assets/images/Getitrent_Logo.svg');
        } else {
            setLogo('/assets/images/taxivaxi_logo.svg');
        }
    });
    return (
        <header className={`z-40 ${themeConfig.semidark && themeConfig.menu === 'horizontal' ? 'dark' : ''}`}>
            <div className="shadow-sm">
                <div className="relative bg-white flex w-full items-center px-5 py-1 dark:bg-black">
                    <div className="horizontal-logo flex  justify-between items-center ltr:mr-2 rtl:ml-2 ">
                        {!UserRole1 && !UserRole2 && !UserRole3 && !UserRole4 && !UserRole5 ? (
                            <Link to="/">
                                {' '}
                                <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline" onClick={() => handleSelect('/login')} style={{ width: '150px', height: '30px' }} src={`${Logo}`} alt="logo" />
                            </Link>
                        ) : (
                            <>
                                {UserRole1 && (
                                    <Link to="/Admin/Dashboard">
                                        {' '}
                                        <img
                                            className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                                            onClick={() => handleSelect('/Admin/Dashboard')}
                                            style={{ width: '100px', maxHeight: '60px' }}
                                            src={`${web_logo}`}
                                            alt="logo"
                                        />
                                    </Link>
                                )}
                                {UserRole2 && (
                                    <Link to="/Spoc/Dashboard">
                                        {' '}
                                        <img
                                            className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                                            onClick={() => handleSelect('/Spoc/Dashboard')}
                                            style={{ width: '100px', maxHeight: '60px' }}
                                            src={`${web_logo}`}
                                            alt="logo"
                                        />
                                    </Link>
                                )}
                                {UserRole3 && (
                                    <Link to="/Approver1/Dashboard">
                                        {' '}
                                        <img
                                            className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                                            onClick={() => handleSelect('/Approver1/Dashboard')}
                                            style={{ width: '100px', maxHeight: '60px' }}
                                            src={`${web_logo}`}
                                            alt="logo"
                                        />
                                    </Link>
                                )}
                                {UserRole4 && (
                                    <Link to="/Approver2/Dashboard">
                                        {' '}
                                        <img
                                            className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                                            onClick={() => handleSelect('/Approver2/Dashboard')}
                                            style={{ width: '100px', maxHeight: '60px' }}
                                            src={`${web_logo}`}
                                            alt="logo"
                                        />
                                    </Link>
                                )}
                                {UserRole5 && (
                                    <Link to="/Employee/Dashboard">
                                        {' '}
                                        <img
                                            className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                                            onClick={() => handleSelect('/Employee/Dashboard')}
                                            style={{ width: '100px', maxHeight: '60px' }}
                                            src={`${web_logo}`}
                                            alt="logo"
                                        />
                                    </Link>
                                )}
                                <button
                                    type="button"
                                    className="hideside  dark:text-[#d0d2d6] hover:text-primary dark:hover:text-primary rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60  right-5 lg:hidden"
                                    onClick={() => {
                                        dispatch(toggleSidebar());
                                    }}
                                >
                                    <IconMenu className="w-5 h-5" />
                                </button>
                            </>
                        )}
                        {(defaultRoute === '/login' || defaultRoute === '/sign_up') && (
                            <button
                                type="button"
                                className="hideside collapse-icon flex-none dark:text-[#d0d2d6] hover:text-primary dark:hover:text-primary flex p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60 absolute right-5 lg:hidden"
                                onClick={() => {
                                    dispatch(toggleSidebar());
                                }}
                            >
                                <IconMenu className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    <div className=" sm:flex-1  ltr:sm:ml-0 ltr:ml-auto sm:rtl:mr-0 rtl:mr-auto flex  sm:flex-row items-center space-y-2 sm:space-y-0 space-x-0 sm:space-x-1.5 lg:space-x-2  rtl:space-x-reverse dark:text-[#d0d2d6]">
                        <div className=" sm:ltr:mr-auto sm:rtl:ml-auto"></div>

                        <>
                            {(defaultRoute == '/login' || defaultRoute == '/sign_up' || defaultRoute == '/') && (Host_Name === 'demo' || Host_Name === 'portal') ? (
                                <div className="hideheader testMenu justify-end flex">
                                    <ul className=" font-bold   bg-white  border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h">
                                        <li>
                                            <NavLink to="https://cotrav.co/" target="_blank">
                                                <div className="flex items-center" onClick={() => handleSelect('/')}>
                                                    <span className={`px-3 text-sm sm:text-base font-semibold  ${selected === '/' ? 'active-link font-bold' : 'hover:text-[#785eff]'}`}>
                                                        {t('Home')}
                                                    </span>
                                                </div>
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="https://cotrav.co/about-cotrav/" target="_blank">
                                                <div className="flex items-center" onClick={() => handleSelect('/')}>
                                                    <span className="px-3 text-sm sm:text-base font-semibold">{t('About us')}</span>
                                                </div>
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="/login" className="">
                                                <div className="flex items-center" onClick={() => handleSelect('/login')}>
                                                    <span
                                                        className={`px-3 text-sm sm:text-base hover:active-link font-semibold ${selected === '/login' ? 'active-link font-bold' : ' text-black hover:text-[#785eff] '
                                                            }`}
                                                    >
                                                        {t('Login')}
                                                    </span>
                                                </div>
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="/sign_up" className="">
                                                <div className="flex items-center" onClick={() => handleSelect('/sign_up')}>
                                                    <span
                                                        className={`px-3 text-sm sm:text-base hover:active-link font-semibold ${selected === '/sign_up' ? 'active-link font-bold' : ' text-black hover:text-[#785eff] '
                                                            }`}
                                                    >
                                                        {t('Sign up')}
                                                    </span>
                                                </div>
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="https://cotrav.co/contact-us/" target="_blank">
                                                <div className="flex items-center">
                                                    <span className="px-3 text-sm sm:text-base font-semibold">{t('Contact us')}</span>
                                                </div>
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="https://cotrav.co/support/" target="_blank">
                                                <div className="flex items-center">
                                                    <span className="px-3 text-sm sm:text-base font-semibold">{t('Support')}</span>
                                                </div>
                                            </NavLink>
                                        </li>
                                    </ul>
                                </div>
                            ) : !(defaultRoute == '/login' || defaultRoute == '/sign_up' || defaultRoute == '/') ? (
                                <div className="  dropdown shrink-0 flex gap-2">
                                    <div className="grid grid-rows-1">
                                        <div className="flex h-full truncate flex-col sm:flex-row sm:items-center">
                                            <h2 className="text-xs ltr:ml-2 userRole rtl:mr-3  sm:mt-0">
                                                Current Role : <span style={{ color: 'green', fontWeight: 'bold' }}>{userRole}</span>
                                            </h2>
                                            {DefaultUser && (
                                                <div className="ltr:ml-2 rtl:mr-3 mb-1 mt-1 sm:mt-0">
                                                    <button className="btn btn-success button_color test2" onClick={() => setModal1(true)}>
                                                        Change Role
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {(UserRole3 || UserRole4) && (
                                        <div className="dropdown shrink-0">
                                            <Dropdown
                                                offset={[0, 8]}
                                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                btnClassName="relative block p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                                                button={
                                                    <span>
                                                        <button onClick={fetchNotifications}>
                                                            <FontAwesomeIcon icon={faBell} style={{ width: '25px', height: '16px', color: themeColor }} />
                                                        </button>
                                                        {/* <IconBellBing /> */}
                                                        {notifications.length > 0 && (
                                                            <span className="flex absolute w-3 h-3 ltr:right-0 rtl:left-0 top-0">
                                                                <span className="animate-ping absolute ltr:-left-[3px] rtl:-right-[3px] -top-[3px] inline-flex h-full w-full rounded-full bg-success/50 opacity-75"></span>
                                                                <span className="relative inline-flex rounded-full w-[6px] h-[6px] bg-success"></span>
                                                            </span>
                                                        )}
                                                    </span>
                                                }
                                            >
                                                <ul className="!py-0 text-dark dark:text-white-dark w-[100px] sm:w-[280px] divide-y dark:divide-white/10">
                                                    <li>
                                                        {notifications.length ? (
                                                            <div className="flex items-center px-4 py-2 justify-between font-semibold">
                                                                <h4 className="text-sm">Notifications</h4>
                                                                <span className="badge button_color">{notifications.length} New</span>
                                                            </div>
                                                        ) : (
                                                            ''
                                                        )}
                                                    </li>
                                                    {notifications.slice(0, showAll ? notifications.length : 3).map((notification: CustomNotification) => (
                                                        <li
                                                            key={notification.reference_no}
                                                            className="group flex items-center px-4 py-2 notify"
                                                            onClick={() => handleNotificationClick(notification.type, notification.reference_no)}
                                                        >
                                                            <div className="w-5 h-5 flex justify-center items-center bg-gray-100 rounded-full">
                                                                {notification.type === 'Taxi' && <FontAwesomeIcon icon={faCab} className="w-4 h-4 text-primary" />}
                                                                {notification.type === 'Flight' && <FontAwesomeIcon icon={faPlaneDeparture} className="w-4 h-4 text-blue-500" />}
                                                                {notification.type === 'Train' && <FontAwesomeIcon icon={faTrainSubway} className="w-4 h-4 text-green-500" />}
                                                                {notification.type === 'Bus' && <FontAwesomeIcon icon={faBusSimple} className="w-4 h-4 text-yellow-500" />}
                                                                {notification.type === 'Hotel' && <FontAwesomeIcon icon={faHotel} className="w-4 h-4 text-red-500" />}
                                                            </div>
                                                            <div className="ml-3 flex-1 ">
                                                                <h6 className="text-xs font-medium">
                                                                    Booking ID: <span className="id-font">{notification.reference_no} </span> <p>Pending For Approval</p>
                                                                </h6>
                                                                <p className="text-xs text-gray-500">{getTimeDifference(notification.booking_datetime || notification.booking_date)}</p>
                                                            </div>
                                                        </li>
                                                    ))}
                                                    {notifications.length > 3 && (
                                                        <li>
                                                            <div className="p-4">
                                                                <button className="btn button_color w-full" style={{ color: 'white', height: '30px' }} onClick={() => setShowCustomizer(true)}>
                                                                    Read All Notifications
                                                                </button>
                                                            </div>
                                                        </li>
                                                    )}
                                                </ul>
                                            </Dropdown>
                                        </div>
                                    )}

                                    <Dropdown
                                        offset={[0, 8]}
                                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                        btnClassName="relative group block"
                                        button={
                                            <img
                                                className={`w-9 h-9 rounded-full object-cover saturate-50 group-hover:saturate-100 ${selected === ' ' ? 'active-nav-item' : ''}`}
                                                onClick={() => handleSelect('')}
                                                src="/assets/images/user-profile.jpeg"
                                                alt="userProfile"
                                            />
                                        }
                                    >
                                        <ul className="text-dark dark:text-white-dark !py-0 w-[230px] font-semibold dark:text-white-light/90">
                                            <li>
                                                <div className="flex items-center px-4 py-4">
                                                    <img className="rounded-md w-10 h-10 object-cover" src="/assets/images/user-profile.jpeg" alt="userProfile" />

                                                    <div className="ltr:pl-4 rtl:pr-4 truncate">
                                                        <h4 className="text-base color-text">{userName}</h4>
                                                        <h2 className="text-xs userRole">Role : {userRole}</h2>
                                                        <button type="button" className="text-black/60 hover:text-primary dark:text-dark-light/60 dark:hover:text-white mail_text">
                                                            {userEmail}
                                                        </button>
                                                    </div>
                                                </div>
                                            </li>

                                            <li>
                                                <Link to="/users/profile">
                                                    <IconUser className="w-4.5 h-4.5 ltr:mr-2 rtl:ml-2 shrink-0" />
                                                    Profile
                                                </Link>
                                            </li>

                                            <li className="border-t border-white-light dark:border-white-light/10">
                                                <Link to="" className="text-danger !py-3" onClick={handleAlert}>
                                                    <IconLogout className="w-4.5 h-4.5 ltr:mr-2 rtl:ml-2 rotate-90 shrink-0" />
                                                    Sign Out
                                                </Link>
                                            </li>
                                        </ul>
                                    </Dropdown>
                                </div>
                            ) : null}
                        </>
                    </div>
                </div>

                <div>
                    {UserRole1 && defaultRoute !== '/login' && (
                        <div className="hideheader testMenu header-theme">
                            <ul className="header-theme font-bold  rtl:space-x-reverse bg-white  border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h">
                                <li className={`menu nav-item relative ${selected === '/Admin/Dashboard' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Dashboard')}>
                                    <NavLink to="/Admin/Dashboard" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faHome}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Admin/Dashboard' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Admin/Dashboard' ? 'active-text-color' : ''}`}>{t('Dashboard')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                <li className={`menu nav-item relative ${selected === '/Admin/Rates' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Rates')}>
                                    <NavLink to="/Admin/Rates" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faCircleDollarToSlot}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Admin/Rates' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Admin/Rates' ? 'active-text-color' : ''}`}>{t('Rates')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                {(has_assessment_codes == '1' || has_project_code == '1') && (
                                    <li className={`menu nav-item relative ${selected === '/Admin/ProjectCode' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/ProjectCode')}>
                                        <NavLink to="/Admin/ProjectCode" className="nav-link">
                                            <div className="flex items-center">
                                                <FontAwesomeIcon
                                                    icon={faCode}
                                                    style={{ width: '13px' }}
                                                    className={`nav-icon-color shrink-0 ${selected === '/Admin/ProjectCode' ? 'active-icon-color' : ''}`}
                                                />
                                                <span className={`px-1 test nav-color ${selected === '/Admin/ProjectCode' ? 'active-text-color' : ''}`}>{t('Project Code')}</span>
                                            </div>
                                        </NavLink>
                                    </li>
                                )}
                                {has_auth_level && has_reporting_manager == '0' && (
                                    <>
                                        <li className={`menu nav-item relative ${selected === '/Admin/Group' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Group')}>
                                            <NavLink to="/Admin/Group" className="nav-link">
                                                <div className="flex items-center">
                                                    <FontAwesomeIcon
                                                        icon={faUserGroup}
                                                        style={{ width: '13px' }}
                                                        className={`nav-icon-color shrink-0 ${selected === '/Admin/Group' ? 'active-icon-color' : ''}`}
                                                    />
                                                    <span className={`px-1 test nav-color ${selected === '/Admin/Group' ? 'active-text-color' : ''}`}>{t('Group')}</span>
                                                </div>
                                            </NavLink>
                                        </li>
                                        <li className={`menu nav-item relative ${selected === '/Admin/SubGroup' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/SubGroup')}>
                                            <NavLink to="/Admin/SubGroup" className="nav-link">
                                                <div className="flex items-center">
                                                    <FontAwesomeIcon
                                                        icon={faPeopleGroup}
                                                        style={{ width: '15px' }}
                                                        className={`nav-icon-color shrink-0 ${selected === '/Admin/SubGroup' ? 'active-icon-color' : ''}`}
                                                    />
                                                    <span className={`px-1 test nav-color ${selected === '/Admin/SubGroup' ? 'active-text-color' : ''}`}>{t('Sub Group')}</span>
                                                </div>
                                            </NavLink>
                                        </li>
                                    </>
                                )}
                                <li className={`menu nav-item relative ${selected === '/Admin/Spoc' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Spoc')}>
                                    <NavLink to="/Admin/Spoc" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faUser} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Admin/Spoc' ? 'active-icon-color' : ''}`} />
                                            <span className={`px-1 test nav-color ${selected === '/Admin/Spoc' ? 'active-text-color' : ''}`}>{t('Spoc')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li className={`menu nav-item relative ${selected === '/Admin/Employee' || selected === '/Employee/Details' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Employee')}>
                                    <NavLink to="/Admin/Employee" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faUser}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Admin/Employee' || selected === '/Employee/Details' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Admin/Employee' || selected === '/Employee/Details' ? 'active-text-color' : ''}`}>{t('Employee')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                {Admin_id == '1' && (
                                    <li className={`menu nav-item relative ${selected === '/Admin/TaxiEmployee' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/TaxiEmployee')}>
                                        <NavLink to="/Admin/TaxiEmployee" className="nav-link">
                                            <div className="flex items-center">
                                                <FontAwesomeIcon
                                                    icon={faUser}
                                                    style={{ width: '13px' }}
                                                    className={`nav-icon-color shrink-0 ${selected === '/Admin/TaxiEmployee' ? 'active-icon-color' : ''}`}
                                                />
                                                <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/TaxiEmployee' ? 'active-text-color' : ''}`}>{t('Taxi Employee')}</span>
                                            </div>
                                        </NavLink>
                                    </li>
                                )}
                                <li className={`menu nav-item relative ${selected === '/Admin/Taxi' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Taxi')}>
                                    <NavLink to="/Admin/Taxi" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faCab} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Admin/Taxi' ? 'active-icon-color' : ''}`} />
                                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Taxi' ? 'active-icon-color' : ''}`}>{t('Taxi')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Admin/Bus') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Bus')}>
                                    <NavLink to="/Admin/Bus" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faBusSimple}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Admin/Bus' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Admin/Bus' ? 'active-text-color' : ''}`}>{t('Bus')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Admin/Train') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Train')}>
                                    <NavLink to="/Admin/Train" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faSubway}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Admin/Train' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Admin/Train' ? 'active-text-color' : ''}`}>{t('Train')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Admin/Hotel') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Hotel')}>
                                    <NavLink to="/Admin/Hotel" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faHotel} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Admin/Hotel' ? 'active-icon-color' : ''}`} />
                                            <span className={`px-1 test nav-color ${selected === '/Admin/Hotel' ? 'active-icon-color' : ''}`}>{t('Hotel')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Admin/Flight')
                                    // || location.pathname.startsWith('/admin/flight/SearchFlight')
                                    ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Flight')}>
                                    <NavLink to="/Admin/Flight" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faPlaneDeparture}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Admin/Flight' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Admin/Flight' ? 'active-text-color' : ''}`}>{t('Flight')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                {/* {Admin_id &&(
                    <li className="menu nav-item relative">
                    <NavLink to="/Admin/Meals" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faBowlFood} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Meals')}</span>
                        </div>
                    </NavLink>
                </li>
            )} */}
                                {Admin_id === '1' && (
                                    <li className={`menu nav-item relative ${selected === '/Admin/WaterBottle' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/WaterBottle')}>
                                        <NavLink to="/Admin/WaterBottle" className="nav-link">
                                            <div className="flex items-center">
                                                <FontAwesomeIcon
                                                    icon={faBottleWater}
                                                    style={{ width: '13px' }}
                                                    className={`nav-icon-color shrink-0 ${selected === '/Admin/WaterBottle' ? 'active-icon-color' : ''}`}
                                                />
                                                <span className={`px-1 test nav-color ${selected === '/Admin/WaterBottle' ? 'active-text-color' : ''}`}>{t('Water Bottle')}</span>
                                            </div>
                                        </NavLink>
                                    </li>
                                )}

                                {Admin_Bills && (
                                    <li className={`menu nav-item relative ${selected === '/Admin/Bills' ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Bills')}>
                                        <NavLink to="/Admin/Bills" className="nav-link">
                                            <div className="flex items-center">
                                                <FontAwesomeIcon
                                                    icon={faMoneyBill}
                                                    style={{ width: '13px' }}
                                                    className={`nav-icon-color shrink-0 ${selected === '/Admin/Bills' ? 'active-icon-color' : ''}`}
                                                />
                                                <span className={`px-1 test nav-color ${selected === '/Admin/Bills' ? 'active-text-color' : ''}`}>{t('Bills')}</span>
                                            </div>
                                        </NavLink>
                                    </li>
                                )}
                                {/* {Admin_id == '13' && ( */}
                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Admin/Invoice') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Admin/Invoice')}>
                                    <NavLink to="/Admin/Invoice" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faInfoCircle}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Admin/Invoice' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Admin/Invoice' ? 'active-text-color' : ''}`}>{t('Invoices')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                {/* )} */}
                                {has_trip_booking_access == '1' && (
                                    <li
                                        className={`menu nav-item relative ${location.pathname.startsWith('/Admin/UnifiedBooking') ? 'active-nav-item' : ''}`}
                                        onClick={() => handleSelect('/Admin/UnifiedBooking')}
                                    >
                                        <NavLink to="/Admin/UnifiedBooking" className="nav-link">
                                            <div className="flex items-center">
                                                <FontAwesomeIcon
                                                    icon={faScrewdriverWrench}
                                                    style={{ width: '13px' }}
                                                    className={`nav-icon-color shrink-0 ${selected === '/Admin/UnifiedBooking' ? 'active-icon-color' : ''}`}
                                                />
                                                <span className={`px-1 test nav-color ${selected === '/Admin/UnifiedBooking' ? 'active-text-color' : ''}`}>{t('Trip Bookings')}</span>
                                            </div>
                                        </NavLink>
                                    </li>
                                )}
                            </ul>
                        </div>
                    )}
                    {UserRole2 && defaultRoute !== '/login' && (
                        <div className="hideheader testMenu header-theme themeColor">
                            <ul className="themeColor header-theme font-bold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h">
                                <li
                                    className={`menu nav-item relative ${location.pathname.startsWith('/Spoc/Dashboard') || location.pathname.startsWith('/SPOC/Dashboard') ? 'active-nav-item' : ''}`}
                                    onClick={() => handleSelect('/Spoc/Dashboard')}
                                >
                                    <NavLink to="/Spoc/Dashboard" className="nav-link  ">
                                        <div className="flex items-center nav-item">
                                            <FontAwesomeIcon
                                                icon={faHome}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Spoc/Dashboard' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Spoc/Dashboard' ? 'active-text-color' : ''}`}>{t('Dashboard')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                {Spoc_Admin_id && (
                                    <li className="menu nav-item relative">
                                        <NavLink to="/Spoc/Employee" className="nav-link">
                                            <div className="flex items-center">
                                                <FontAwesomeIcon icon={faUser} style={{ width: '11px' }} className="nav-icon-color shrink-0" />
                                                <span className="px-1 test nav-color">{t('Employee')}</span>
                                            </div>
                                        </NavLink>
                                    </li>
                                )}

                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Spoc/Taxi') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Spoc/Taxi')}>
                                    <NavLink to="/Spoc/Taxi" className="nav-link ">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faTaxi} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Spoc/Taxi' ? 'active-icon-color' : ''}`} />
                                            <span className={`px-1 test nav-color ${selected === '/Spoc/Taxi' ? 'active-text-color' : ''}`}>{t('Taxi')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                {/* {Bus && ( */}
                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Spoc/Bus') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Spoc/Bus')}>
                                    <NavLink to="/Spoc/Bus" className="nav-link ">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faBus} style={{ width: '15px' }} className={`nav-icon-color shrink-0 ${selected === '/Spoc/Bus' ? 'active-icon-color' : ''}`} />
                                            <span className={`px-1 test nav-color ${selected === '/Spoc/Bus' ? 'active-text-color' : ''}`}>{t('Bus')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                {/* )} */}

                                {/* {Train && ( */}
                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Spoc/Train') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Spoc/Train')}>
                                    <NavLink to="/Spoc/Train" className="nav-link ">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faTrain} style={{ width: '12px' }} className={`nav-icon-color shrink-0 ${selected === '/Spoc/Train' ? 'active-icon-color' : ''}`} />
                                            <span className={`px-1 test nav-color ${selected === '/Spoc/Train' ? 'active-text-color' : ''}`}>{t('Train')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                {/* )} */}
                                {/* {Hotel && ( */}
                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Spoc/Hotel') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Spoc/Hotel')}>
                                    <NavLink to="/Spoc/Hotel" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faHotel} style={{ width: '12px' }} className={`nav-icon-color shrink-0 ${selected === '/Spoc/Hotel' ? 'active-icon-color' : ''}`} />
                                            <span className={`px-1 test nav-color ${selected === '/Spoc/Hotel' ? 'active-text-color' : ''}`}>{t('Hotel')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                {/* )} */}

                                {/* {Flight && ( */}
                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Spoc/Flight') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Spoc/Flight')}>
                                    <NavLink to="/Spoc/Flight" className="nav-link ">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faPlaneDeparture}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Spoc/Flight' ? 'active-icon-color' : ''}`}
                                            />

                                            <span className={`px-1 test nav-color ${selected === '/Spoc/Flight' ? 'active-text-color' : ''}`}>{t('Flight')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                {has_trip_booking_access == '1' && (
                                    <li
                                        className={`menu nav-item relative ${location.pathname.startsWith('/Spoc/UnifiedBooking') ? 'active-nav-item' : ''}`}
                                        onClick={() => handleSelect('/Spoc/UnifiedBooking')}
                                    >
                                        <NavLink to="/Spoc/UnifiedBooking" className="nav-link">
                                            <div className="flex items-center">
                                                <FontAwesomeIcon
                                                    icon={faScrewdriverWrench}
                                                    style={{ width: '13px' }}
                                                    className={`nav-icon-color shrink-0 ${selected === '/Spoc/UnifiedBooking' ? 'active-icon-color' : ''}`}
                                                />
                                                <span className={`px-1 test nav-color ${selected === '/Spoc/UnifiedBooking' ? 'active-text-color' : ''}`}>{t('Trip Bookings')}</span>
                                            </div>
                                        </NavLink>
                                    </li>
                                )}
                                {/* )} */}
                            </ul>
                        </div>
                    )}
                    {UserRole3 && defaultRoute !== '/login' && (
                        <div className="hideheader testMenu header-theme">
                            <ul className="header-theme font-bold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white  border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h">
                                <li
                                    className={`menu nav-item relative ${location.pathname.startsWith('/Approver1/Dashboard') ? 'active-nav-item' : ''}`}
                                    onClick={() => handleSelect('/Approver1/Dashboard')}
                                >
                                    <NavLink to="/Approver1/Dashboard" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faHome}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver1/Dashboard' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver1/Dashboard' ? 'active-text-color' : ''}`}>{t('dashboard')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Approver_1/Taxi') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Approver_1/Taxi')}>
                                    <NavLink to="/Approver_1/Taxi" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faCab}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver_1/Taxi' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver_1/Taxi' ? 'active-text-color' : ''}`}>{t('Taxi')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Approver_1/Bus') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Approver_1/Bus')}>
                                    <NavLink to="/Approver_1/Bus" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faBus}
                                                style={{ width: '15px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver_1/Bus' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver_1/Bus' ? 'active-text-color' : ''}`}>{t('Bus')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                <li
                                    className={`menu nav-item relative ${location.pathname.startsWith('/Approver_1/Train') ? 'active-nav-item' : ''}`}
                                    onClick={() => handleSelect('/Approver_1/Train')}
                                >
                                    <NavLink to="/Approver_1/Train" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faTrainSubway}
                                                style={{ width: '11px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver_1/Train' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver_1/Train' ? 'active-text-color' : ''}`}>{t('Train')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li
                                    className={`menu nav-item relative ${location.pathname.startsWith('/Approver_1/Hotel') ? 'active-nav-item' : ''}`}
                                    onClick={() => handleSelect('/Approver_1/Hotel')}
                                >
                                    <NavLink to="/Approver_1/Hotel" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faHotel}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver_1/Hotel' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver_1/Hotel' ? 'active-text-color' : ''}`}>{t('Hotel')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                <li
                                    className={`menu nav-item relative ${location.pathname.startsWith('/Approver_1/Flight') ? 'active-nav-item' : ''}`}
                                    onClick={() => handleSelect('/Approver_1/Flight')}
                                >
                                    <NavLink to="/Approver_1/Flight" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faPlaneDeparture}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver_1/Flight' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver_1/Flight' ? 'active-text-color' : ''}`}>{t('Flight')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                {has_trip_booking_access == '1' && (
                                    <li
                                        className={`menu nav-item relative ${location.pathname.startsWith('/Approver_1/UnifiedBooking') ? 'active-nav-item' : ''}`}
                                        onClick={() => handleSelect('/Approver_1/MasterBooking')}
                                    >
                                        <NavLink to="/Approver_1/UnifiedBooking" className="nav-link">
                                            <div className="flex items-center">
                                                <FontAwesomeIcon
                                                    icon={faScrewdriverWrench}
                                                    style={{ width: '13px' }}
                                                    className={`nav-icon-color shrink-0 ${selected === '/Approver_1/UnifiedBooking' ? 'active-icon-color' : ''}`}
                                                />
                                                <span className={`px-1 test nav-color ${selected === '/Approver_1/UnifiedBooking' ? 'active-text-color' : ''}`}>{t('Trip Bookings')}</span>
                                            </div>
                                        </NavLink>
                                    </li>
                                )}
                            </ul>
                        </div>
                    )}
                    {UserRole4 && defaultRoute !== '/login' && (
                        <div className="hideheader testMenu header-theme">
                            <ul className="header-theme font-bold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h">
                                <li
                                    className={`menu nav-item relative ${location.pathname.startsWith('/Approver2/Dashboard') ? 'active-nav-item' : ''}`}
                                    onClick={() => handleSelect('/Approver2/Dashboard')}
                                >
                                    <NavLink to="/Approver2/Dashboard" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faHome}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver2/Dashboard' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver2/Dashboard' ? 'active-text-color' : ''}`}>{t('dashboard')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Approver_2/Taxi') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Approver_2/Taxi')}>
                                    <NavLink to="/Approver_2/Taxi" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faCab}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver_2/Taxi' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver_2/Taxi' ? 'active-text-color' : ''}`}>{t('Taxi')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Approver_2/Bus') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Approver_2/Bus')}>
                                    <NavLink to="/Approver_2/Bus" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faBus}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver_2/Bus' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver_2/Bus' ? 'active-text-color' : ''}`}>{t('Bus')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                <li
                                    className={`menu nav-item relative ${location.pathname.startsWith('/Approver_2/Train') ? 'active-nav-item' : ''}`}
                                    onClick={() => handleSelect('/Approver_2/Train')}
                                >
                                    <NavLink to="/Approver_2/Train" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faTrainSubway}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver_2/Train' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver_2/Train' ? 'active-text-color' : ''}`}>{t('Train')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                <li
                                    className={`menu nav-item relative ${location.pathname.startsWith('/Approver_2/Hotel') ? 'active-nav-item' : ''}`}
                                    onClick={() => handleSelect('/Approver_2/Hotel')}
                                >
                                    <NavLink to="/Approver_2/Hotel" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faHotel}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Approver_2/Hotel' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver_2/Hotel' ? 'active-text-color' : ''}`}>{t('Hotel')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                <li
                                    className={`menu nav-item relative ${location.pathname.startsWith('/Approver_2/Flight') ? 'active-nav-item' : ''}`}
                                    onClick={() => handleSelect('/Approver_2/Flight')}
                                >
                                    <NavLink to="/Approver_2/Flight" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faPlaneDeparture}
                                                style={{ width: '13px' }}
                                                className={`px-1 test nav-color ${selected === '/Approver_2/Flight' ? 'active-text-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Approver_2/Flight' ? 'active-text-color' : ''}`}>{t('Flight')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                {has_trip_booking_access == '1' && (
                                    <li
                                        className={`menu nav-item relative ${location.pathname.startsWith('/Approver_2/UnifiedBooking') ? 'active-nav-item' : ''}`}
                                        onClick={() => handleSelect('/Approver_2/UnifiedBooking')}
                                    >
                                        <NavLink to="/Approver_2/UnifiedBooking" className="nav-link">
                                            <div className="flex items-center">
                                                <FontAwesomeIcon
                                                    icon={faScrewdriverWrench}
                                                    style={{ width: '13px' }}
                                                    className={`nav-icon-color shrink-0 ${selected === '/Approver_2/UnifiedBooking' ? 'active-icon-color' : ''}`}
                                                />
                                                <span className={`px-1 test nav-color ${selected === '/Approver_2/UnifiedBooking' ? 'active-text-color' : ''}`}>{t('Trip Bookings')}</span>
                                            </div>
                                        </NavLink>
                                    </li>
                                )}
                            </ul>
                        </div>
                    )}
                    {UserRole5 && defaultRoute !== '/login' && (
                        <div className="hideheader testMenu header-theme ">
                            <ul className="header-theme font-bold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white  border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h">
                                <li
                                    className={`menu nav-item relative ${location.pathname.startsWith('/Employee/Dashboard') ? 'active-nav-item' : ''}`}
                                    onClick={() => handleSelect('/Employee/Dashboard')}
                                >
                                    <NavLink to="/Employee/Dashboard" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faHome}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Employee/Dashboard' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Employee/Dashboard' ? 'active-text-color' : ''}`}>{t('dashboard')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Employee/Taxi') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Employee/Taxi')}>
                                    <NavLink to="/Employee/Taxi" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faCab} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Employee/Taxi' ? 'active-icon-color' : ''}`} />
                                            <span className={`px-1 test nav-color ${selected === '/Employee/Taxi' ? 'active-text-color' : ''}`}>{t('Taxi')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Employee/Bus') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Employee/Bus')}>
                                    <NavLink to="/Employee/Bus" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faBusSimple}
                                                style={{ width: '11px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Employee/Bus' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Employee/Bus' ? 'active-text-color' : ''}`}>{t('Bus')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Employee/Train') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Employee/Train')}>
                                    <NavLink to="/Employee/Train" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faTrainSubway}
                                                style={{ width: '11px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Employee/Train' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Employee/Train' ? 'active-text-color' : ''}`}>{t('Train')}</span>
                                        </div>
                                    </NavLink>
                                </li>

                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Employee/Hotel') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Employee/Hotel')}>
                                    <NavLink to="/Employee/Hotel" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faHotel}
                                                style={{ width: '11px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Employee/Hotel' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Employee/Hotel' ? 'active-text-color' : ''}`}>{t('Hotel')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                <li className={`menu nav-item relative ${location.pathname.startsWith('/Employee/Flight') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Employee/Flight')}>
                                    <NavLink to="/Employee/Flight" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faPlaneDeparture}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Employee/Flight' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Employee/Flight' ? 'active-text-color' : ''}`}>{t('Flight')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                                {has_trip_booking_access == '1' && (
                                    <li
                                        className={`menu nav-item relative ${location.pathname.startsWith('/Employee/UnifiedBooking') ? 'active-nav-item' : ''}`}
                                        onClick={() => handleSelect('/Employee/UnifiedBooking')}
                                    >
                                        <NavLink to="/Employee/UnifiedBooking" className="nav-link">
                                            <div className="flex items-center">
                                                <FontAwesomeIcon
                                                    icon={faScrewdriverWrench}
                                                    style={{ width: '13px' }}
                                                    className={`nav-icon-color shrink-0 ${selected === '/Employee/UnifiedBooking' ? 'active-icon-color' : ''}`}
                                                />
                                                <span className={`px-1 test nav-color ${selected === '/Employee/UnifiedBooking' ? 'active-text-color' : ''}`}>{t('Trip Bookings')}</span>
                                            </div>
                                        </NavLink>
                                    </li>
                                )}
                                {/* {Admin_id =='13'&&( */}
                                {/* <li className={`menu nav-item relative ${location.pathname.startsWith('/Employee/unified') ? 'active-nav-item' : ''}`} onClick={() => handleSelect('/Employee/unified')}>
                                    <NavLink to="/Employee/unified" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon
                                                icon={faScrewdriverWrench}
                                                style={{ width: '13px' }}
                                                className={`nav-icon-color shrink-0 ${selected === '/Employee/unified' ? 'active-icon-color' : ''}`}
                                            />
                                            <span className={`px-1 test nav-color ${selected === '/Employee/unified' ? 'active-text-color' : ''}`}>{t('Trip  Form')}</span>
                                        </div>
                                    </NavLink>
                                </li> */}
                                {/* )} */}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
            <div className="">
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(false)}>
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
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Select the Role</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => setModal1(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5">
                                            <div className="button-container flex flex-row gap-3 justify-center mb-2 px-3 py-2 flex-wrap">
                                                {availableRoles.length > 0 ? (
                                                    availableRoles
                                                        .filter((role) => role.name.toLowerCase() !== selectedRole.toLowerCase())
                                                        .map((role, index) => (
                                                            <button
                                                                key={index}
                                                                onClick={() => handleRoleChange(role.name)}
                                                                className="flex items-center justify-center px-2 py-2 btn-success button_color text-white transition-all"
                                                                style={{ flexGrow: 0, minWidth: '30%' }}
                                                            >
                                                                {role.name}
                                                            </button>
                                                        ))
                                                ) : (
                                                    <p>No available roles found.</p>
                                                )}
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
            <div>
                <div className={`${(showCustomizer && '!block') || ''} fixed inset-0 bg-[black]/60 z-[51] px-4 hidden transition-[display]`} onClick={() => setShowCustomizer(false)}></div>

                <nav
                    className={`${(showCustomizer && 'ltr:!right-3 rtl:!left-0') || ''
                        } bg-white fixed ltr:-right-[400px] rtl:-left-[400px] notifications top-0 bottom-0 w-full max-w-[286px] shadow-[5px_0_25px_0_rgba(94,92,154,0.1)] transition-[right] duration-300 z-[51] dark:bg-black p-4`}
                >
                    <div className="flex items-center justify-between font-semibold mb-4">
                        <h4 className="text-sm">Notifications</h4>
                        {notifications.length > 0 && <span className="badge button_color">{notifications.length} New</span>}
                    </div>

                    <ul className="divide-y dark:divide-white/10 notification_card">
                        {notifications.map((notification: CustomNotification) => (
                            <li
                                key={notification.reference_no}
                                className="py-3 ml-3 flex items-start cursor-pointer notify"
                                onClick={() => handleNotificationClick(notification.type, notification.reference_no)}
                            >
                                <div className="w-5 h-5 flex justify-center items-center bg-gray-100 rounded-full">
                                    {notification.type === 'Taxi' && <FontAwesomeIcon icon={faCab} className="w-4 h-4 text-primary" />}
                                    {notification.type === 'Flight' && <FontAwesomeIcon icon={faPlaneDeparture} className="w-4 h-4 text-blue-500" />}
                                    {notification.type === 'Train' && <FontAwesomeIcon icon={faTrainSubway} className="w-4 h-4 text-green-500" />}
                                    {notification.type === 'Bus' && <FontAwesomeIcon icon={faBusSimple} className="w-4 h-4 text-yellow-500" />}
                                    {notification.type === 'Hotel' && <FontAwesomeIcon icon={faHotel} className="w-4 h-4 text-red-500" />}
                                </div>
                                <div className="ml-3 flex-1">
                                    <h6 className="text-xs font-medium">
                                        Booking ID: <span className="id-font">{notification.reference_no}</span>
                                        <p>Pending For Approval</p>
                                    </h6>
                                    <p className="text-xs text-gray-500">{getTimeDifference(notification.booking_datetime || notification.booking_date)}</p>
                                </div>
                            </li>
                        ))}
                    </ul>

                    {/* {notifications.length > 3 && (
                        <button className="btn w-full button_color text-white mt-4" onClick={() => setShowAll(!showAll)}>
                            {showAll ? 'Show Less' : 'Read All Notifications'}
                        </button>
                    )} */}
                </nav>
            </div>
        </header>
    );
};

export default Header;
