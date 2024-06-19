import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { IRootState } from '../../store';
import { toggleRTL, toggleTheme, toggleSidebar } from '../../store/themeConfigSlice';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Dropdown from '../Dropdown';
import IconMenu from '../Icon/IconMenu';
import IconCalendar from '../Icon/IconCalendar';
import IconEdit from '../Icon/IconEdit';
import IconChatNotification from '../Icon/IconChatNotification';
import IconSearch from '../Icon/IconSearch';
import IconXCircle from '../Icon/IconXCircle';
import IconSun from '../Icon/IconSun';
import IconMoon from '../Icon/IconMoon';
import IconLaptop from '../Icon/IconLaptop';
import IconMailDot from '../Icon/IconMailDot';
import IconArrowLeft from '../Icon/IconArrowLeft';
import IconInfoCircle from '../Icon/IconInfoCircle';
import IconBellBing from '../Icon/IconBellBing';
import IconUser from '../Icon/IconUser';
import IconMail from '../Icon/IconMail';
import IconLockDots from '../Icon/IconLockDots';
import IconLogout from '../Icon/IconLogout';
import IconMenuDashboard from '../Icon/Menu/IconMenuDashboard';
import IconCaretDown from '../Icon/IconCaretDown';
import IconMenuApps from '../Icon/Menu/IconMenuApps';
import IconMenuComponents from '../Icon/Menu/IconMenuComponents';
import IconMenuElements from '../Icon/Menu/IconMenuElements';
import IconMenuDatatables from '../Icon/Menu/IconMenuDatatables';
import IconMenuForms from '../Icon/Menu/IconMenuForms';
import IconMenuPages from '../Icon/Menu/IconMenuPages';
import IconMenuMore from '../Icon/Menu/IconMenuMore';
import IconCode from '../Icon/IconCode';
import IconUsers from '../Icon/IconUsers';
import IconUsersGroup from '../Icon/IconUsersGroup';
import IconFacebook from '../Icon/IconFacebook';
import IconMenuDocumentation from '../Icon/Menu/IconMenuDocumentation';
import IconDesktop from '../Icon/IconDesktop';
import IconDollarSign from '../Icon/IconDollarSign';
import IconMenuFontIcons from '../Icon/Menu/IconMenuFontIcons';
import IconMenuInvoice from '../Icon/Menu/IconMenuInvoice';
import IconSave from '../Icon/IconSave';
import IconHorizontalDots from '../Icon/IconHorizontalDots';
import IconHome from '../Icon/IconHome';
import IconMenuAuthentication from '../Icon/Menu/IconMenuAuthentication';
import IconMenuCalendar from '../Icon/Menu/IconMenuCalendar';
import { faBus, faBusSimple, faCab, faHome, faHotel, faPlane, faPlaneDeparture, faTaxi, faTrain, faTrainSubway, faUser, faUtensils } from '@fortawesome/free-solid-svg-icons';

const Header: React.FC = () => {
    const location = useLocation();

    const userRole = localStorage.getItem('userRole');
    console.log(userRole);
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const dispatch = useDispatch();

    const { t } = useTranslation();
    const handleLogout = () => {
        // Perform logout logic here, such as clearing session storage
        sessionStorage.removeItem('accessToken');
        // You can also perform additional logout tasks if needed
    };

    const access_token = localStorage.getItem('access_token');
    const Train = localStorage.getItem('is_train') == '1';
    const Bus = localStorage.getItem('is_bus') == '1';
    const Hotel = localStorage.getItem('is_hotel') == '1';
    const Flight = localStorage.getItem('is_flight') == '1';
    const Admin_id = localStorage.getItem('admin_id') == '1';
    const Employee = localStorage.getItem('is_employee_self_spoc') == '0';
    const UserRole1 = localStorage.getItem('userRole') == 'admin';
    const UserRole2 = localStorage.getItem('userRole') == 'spoc';
    const UserRole3 = localStorage.getItem('userRole') == 'approver1';
    const UserRole4 = localStorage.getItem('userRole') == 'approver2';
    const UserRole5 = localStorage.getItem('userRole') == 'employee';
    return (
        <header className={`z-40 ${themeConfig.semidark && themeConfig.menu === 'horizontal' ? 'dark' : ''}`}>
            <div className="shadow-sm">
                <div className="relative bg-white flex w-full items-center px-5 py-2.5 dark:bg-black">
                    <div className="horizontal-logo flex lg:hidden justify-between items-center ltr:mr-2 rtl:ml-2">
                        <Link to="/" className="main-logo flex items-center shrink-0">
                            <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline" style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" />
                        </Link>
                        <button
                            type="button"
                            className="collapse-icon flex-none dark:text-[#d0d2d6] hover:text-primary dark:hover:text-primary flex lg:hidden ltr:ml-2 rtl:mr-2 p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
                            onClick={() => {
                                dispatch(toggleSidebar());
                            }}
                        >
                            <IconMenu className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="sm:flex-1 ltr:sm:ml-0 ltr:ml-auto sm:rtl:mr-0 rtl:mr-auto flex items-center space-x-1.5 lg:space-x-2 rtl:space-x-reverse dark:text-[#d0d2d6]">
                        <div className="sm:ltr:mr-auto sm:rtl:ml-auto"></div>

                        <div className="dropdown shrink-0 flex">
                            <Dropdown
                                offset={[0, 8]}
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="relative group block"
                                button={<img className="w-9 h-9 rounded-full object-cover saturate-50 group-hover:saturate-100" src="/assets/images/user-profile.jpeg" alt="userProfile" />}
                            >
                                <ul className="text-dark dark:text-white-dark !py-0 w-[230px] font-semibold dark:text-white-light/90">
                                    <li>
                                        <div className="flex items-center px-4 py-4">
                                            <img className="rounded-md w-10 h-10 object-cover" src="/assets/images/user-profile.jpeg" alt="userProfile" />
                                            <div className="ltr:pl-4 rtl:pr-4 truncate">
                                                <h4 className="text-base">{userName}</h4>
                                                <button type="button" className="text-black/60 hover:text-primary dark:text-dark-light/60 dark:hover:text-white">
                                                    {userEmail}
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <Link to="/users/profile" className="dark:hover:text-white">
                                            <IconUser className="w-4.5 h-4.5 ltr:mr-2 rtl:ml-2 shrink-0" />
                                            Profile
                                        </Link>
                                    </li>

                                    <li className="border-t border-white-light dark:border-white-light/10">
                                        <Link to="/" className="text-danger !py-3" onClick={handleLogout}>
                                            <IconLogout className="w-4.5 h-4.5 ltr:mr-2 rtl:ml-2 rotate-90 shrink-0" />
                                            Sign Out
                                        </Link>
                                    </li>
                                </ul>
                            </Dropdown>
                        </div>
                    </div>
                </div>
                {UserRole1 && (
                    <div className="testMenu">
                        <ul className=" py-1.5 font-semibold  bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark">
                            <li className="menu nav-item relative">
                                <NavLink to="/admin_dashboard" className="nav-link">
                                    <div className="flex items-center">
                                        <IconMenuDashboard className="group-hover:!text-primary shrink-0" />
                                        <span className="px-1 test">{t('dashboard')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/admin/Rates" className="nav-link">
                                    <div className="flex items-center">
                                        <IconMenuInvoice className="shrink-0" />
                                        <span className="px-1 test">{t('Rates')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/admin/AssessmentCode" className="nav-link">
                                    <div className="flex items-center">
                                        <IconCode className="shrink-0" />
                                        <span className="px-1 test">{t('Assessment')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/admin/Groups" className="nav-link">
                                    <div className="flex items-center">
                                        <IconUsers className="shrink-0" />
                                        <span className="px-1 test">{t('Group')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/admin/Sub-Groups" className="nav-link">
                                    <div className="flex items-center">
                                        <IconUsersGroup className="shrink-0" />
                                        <span className="px-1 test">{t('Sub Group')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/admin/Spoc" className="nav-link">
                                    <div className="flex items-center">
                                        <IconUser className="shrink-0" />
                                        <span className="px-1 test">{t('Spoc')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/admin/Empolyee" className="nav-link">
                                    <div className="flex items-center">
                                        <IconUser className="shrink-0" />
                                        <span className="px-1 test">{t('Employee')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            {Admin_id && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/admin/Empolyee" className="nav-link">
                                        <div className="flex items-center">
                                            <IconUser className="shrink-0" />
                                            <span className="px-1 test">{t('Employee')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                            {Employee && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/admin/TaxiEmployee" className="nav-link">
                                        <div className="flex items-center">
                                            <IconMenuDocumentation className="shrink-0" />
                                            <span className="px-1 test">{t('Taxi Employee')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                            <li className="menu nav-item relative">
                                <NavLink to="/admin/taxi" className="nav-link">
                                    <div className="flex items-center">
                                        <IconMenuApps className="shrink-0" />
                                        <span className="px-1 test">{t('Taxi')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            {Bus && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/admin/Bus" className="nav-link">
                                        <div className="flex items-center">
                                            <IconMenuComponents className="shrink-0" />
                                            <span className="px-1 test">{t('Bus')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}

                            {Train && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/admin/Train" className="nav-link">
                                        <div className="flex items-center">
                                            <IconMenuElements className="shrink-0" />
                                            <span className="px-1 test">{t('Train')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                            {Hotel && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/admin/Hotel" className="nav-link">
                                        <div className="flex items-center">
                                            <IconMenuDatatables className="shrink-0" />
                                            <span className="px-1 test">{t('Hotel')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}

                            {Flight && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/admin/Flight" className="nav-link">
                                        <div className="flex items-center">
                                            <IconMenuForms className="shrink-0" />
                                            <span className="px-1 test">{t('Flight')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                            {Employee && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/admin/Meals" className="nav-link">
                                        <div className="flex items-center">
                                            <IconMenuPages className="shrink-0" />
                                            <span className="px-1 test">{t('Meals')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                            {Employee && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/admin/Water-Bottel-Booking" className="nav-link">
                                        <div className="flex items-center">
                                            <IconMenuCalendar className="shrink-0" />
                                            <span className="px-1 test">{t('Water Bottels')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}

                            <li className="menu nav-item relative">
                                <NavLink to="/admin/Bills" className="nav-link">
                                    <div className="flex items-center">
                                        <IconMenuDocumentation className="shrink-0" />
                                        <span className="px-1 test">{t('Bills')}</span>
                                    </div>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                )}
                {UserRole2 && (
                    <div className="testMenu">
                        <ul
                            className=" py-1.5 font-semibold  bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark"
                            style={{ backgroundColor: '#785eff' }}
                        >
                            <li className="menu nav-item relative">
                                <NavLink to="/Spoc_Dashborad" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHome} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 test nav-color">{t('Dashborad')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            {Admin_id && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Employee" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faUser} style={{ width: '11px' }} className="nav-icon-color shrink-0" />
                                            <span className="px-1 test nav-color">{t('Employee')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                            {Employee && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/TaxiEmployee" className="nav-link">
                                        <div className="flex items-center">
                                            <IconMenuDocumentation className="nav-icon-color shrink-0" />
                                            <span className="px-1 test nav-color">{t('Taxi Employee')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                            <li className="menu nav-item relative">
                                <NavLink to="/Spoc/taxi" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faTaxi} style={{ width: '13px' }} className="nav-icon-color shrink-0" />
                                        <span className="px-1 test nav-color">{t('Taxi')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            {Bus && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Bus" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faBus} style={{ width: '15px' }} className="nav-icon-color shrink-0" />
                                            <span className="px-1 test nav-color">{t('Bus')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}

                            {Train && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Train" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faTrain} style={{ width: '12px' }} className="nav-icon-color shrink-0" />
                                            <span className="px-1 test nav-color">{t('Train')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                            {Hotel && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Hotel" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faHotel} style={{ width: '12px' }} className="nav-icon-color shrink-0" />
                                            <span className="px-1 test nav-color">{t('Hotel')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}

                            {Flight && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Flight" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faPlane} style={{ width: '13px' }} className=" nav-icon-color shrink-0" />

                                            <span className="px-1 test nav-color">{t('Flight')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                            {/* {Employee &&( */}
                            <li className="menu nav-item relative">
                                <NavLink to="/Spoc/Meals" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faUtensils} style={{ width: '12px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 test nav-color">{t('Meals')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            {/* )} */}
                            {Employee && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Water-Bottel-Booking" className="nav-link">
                                        <div className="flex items-center">
                                            <IconMenuCalendar className="shrink-0" />
                                            <span className="px-1 test">{t('Water Bottels')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                        </ul>
                    </div>
                )}
                {UserRole3 && (
                    <div className="testMenu">
                        <ul
                            className="py-1.5 font-semibold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark"
                            style={{ backgroundColor: '#785eff' }}
                        >
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver1_Dashbord" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHome} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('dashboard')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_1/Taxi" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faCab} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('Taxi')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_1/Bus" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faBus} style={{ width: '15px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('Bus')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_1/Train" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faTrainSubway} style={{ width: '11px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('Train')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_1/Hotel" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHotel} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('Hotel')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_1/Flight" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faPlaneDeparture} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('Flight')}</span>
                                    </div>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                )}
                {UserRole4 && (
                    <div className="testMenu">
                        <ul
                            className="py-1.5 font-semibold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark"
                            style={{ backgroundColor: '#785eff' }}
                        >
                            <li className="menu nav-item relative">
                                <NavLink to="/approval2_dashboard" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHome} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('dashboard')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/approver2/taxi-bookings/Taxi" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faCab} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('Taxi')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/approver2/bus-bookings/Bus" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faBus} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('Bus')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/approver2/train-bookings/Train" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faTrainSubway} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('Train')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/approver2/hotel-bookings/Hotel" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHotel} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('Hotel')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/approver2/flight-bookings/Flight" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faPlaneDeparture} style={{ width: '13px' }} className="nav-icon-color shrink-0 w-1 h-2" />
                                        <span className="px-1 nav-color">{t('Flight')}</span>
                                    </div>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                )}
                {UserRole5 && (
                    <div className='testMenu'>
                        <ul className="horizontal-menu hidden  font-semibold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}}>
                <li className="menu nav-item relative">
                    <NavLink to="/employee_dashboard" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faHome} style={{width:'13px'}} className="nav-icon-color shrink-0 w-1 h-2" />
                            <span className="px-1 nav-color">{t('dashboard')}</span>
                        </div>
                    </NavLink>
                </li>

                   
                    <li className="menu nav-item relative">
                    <NavLink to="/employee/taxi-bookings/Taxi" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faCab} style={{width:'13px'}} className="nav-icon-color shrink-0 w-1 h-2" />
                            <span className="px-1 nav-color">{t('Taxi')}</span>
                        </div>
                    </NavLink>
                </li>
                  
                <li className="menu nav-item relative">
                    <NavLink to="/employee/bus-bookings/Bus" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faBusSimple} style={{width:'11px'}} className="nav-icon-color shrink-0 w-1 h-2" />
                            <span className="px-1 nav-color">{t('Bus')}</span>
                        </div>
                    </NavLink>
                </li>
                
                    <li className="menu nav-item relative">
                    <NavLink to="/employee/train-bookings/Train" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faTrainSubway} style={{width:'11px'}} className="nav-icon-color shrink-0 w-1 h-2" />
                            <span className="px-1 nav-color">{t('Train')}</span>
                        </div>
                    </NavLink>
                </li>
                  
                    <li className="menu nav-item relative">
                    <NavLink to="/employee/flight-bookings/Flight" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faPlaneDeparture} style={{width:'13px'}} className="nav-icon-color shrink-0 w-1 h-2" />
                            <span className="px-1 nav-color">{t('Flight')}</span>
                        </div>
                    </NavLink>
                </li>   
                 
                     <li className="menu nav-item relative">
                    <NavLink to="/employee/hotel-bookings/Hotel" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faHotel} style={{width:'11px'}} className="nav-icon-color shrink-0 w-1 h-2" />
                            <span className="px-1 nav-color">{t('Hotel')}</span>
                        </div>
                    </NavLink>
                </li>
                    </ul>
                        </div>
                )}
            </div>
        </header>
    );
};

export default Header;
