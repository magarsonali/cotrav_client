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
import { faBottleWater, faBowlFood, faBus, faBusSimple, faCab, faCircleDollarToSlot, faCode, faHome, faHotel, faMoneyBill, faPeopleGroup, faPlane, faPlaneDeparture, faSubway, faTaxi, faTrain, faTrainSubway, faUser, faUserGroup, faUtensils } from '@fortawesome/free-solid-svg-icons';

const Header: React.FC = () => {
    const location = useLocation();

    const userRole = localStorage.getItem('userRole');
    // console.log(userRole);
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const dispatch = useDispatch();

    const { t } = useTranslation();
    const handleLogout = () => {
        // Perform logout logic here, such as clearing session storage
        sessionStorage.removeItem('accessToken');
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
                    <div className="horizontal-logo flex  justify-between items-center ltr:mr-2 rtl:ml-2">
                       {UserRole1 &&(
                                <Link to="/Admin/Dashboard">  <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline" style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /></Link>
                       )}
                        {UserRole2 &&(
                                <Link to="/Spoc/Dashboard">  <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline" style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /></Link>
                       )}
                        {UserRole3 &&(
                                <Link to="/Approver1/Dashboard">  <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline" style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /></Link>
                       )}
                        {UserRole4 &&(
                                <Link to="/Approver2/Dashboard">  <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline" style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /></Link>
                       )}
                        {UserRole5 &&(
                                <Link to="/Employee/Dashboard">  <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline" style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /></Link>
                       )}
                          
                       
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
                        <ul className=" font-semibold  rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}}>
                
                <li className="menu nav-item relative">
                    <NavLink to="/Admin/Dashboard" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faHome} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Dashboard')}</span>
                           
                        </div>
                    </NavLink>
                </li>
                <li className="menu nav-item relative">
                    <NavLink to="/Admin/Rates" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faCircleDollarToSlot} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                        <span className="px-1 test nav-color">{t('Rates')}</span>
                            
                        </div>
                    </NavLink>
                </li>
                <li className="menu nav-item relative">
                    <NavLink to="/Admin/AssessmentCode" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faCode} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Assessment')}</span>
                        </div>
                    </NavLink>
                </li>
                <li className="menu nav-item relative">
                    <NavLink to="/Admin/Group" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faUserGroup} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Group')}</span>
                        </div>
                    </NavLink>
                </li>
                <li className="menu nav-item relative">
                    <NavLink to="/Admin/SubGroup" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faPeopleGroup} style={{width:'15px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Sub Group')}</span>
                        </div>
                    </NavLink>
                </li>
                <li className="menu nav-item relative">
                    <NavLink to="/Admin/Spoc" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faUser} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('User')}</span>
                        </div>
                    </NavLink>
                </li>
               
                <li className="menu nav-item relative">
                    <NavLink to="/Admin/Employee" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faUser} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Employee')}</span>
                        </div>
                    </NavLink>
                </li>
                
               
                  
                {Employee &&(
                    <li className="menu nav-item relative">
                    <NavLink to="/Admin/TaxiEmployee" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faUser} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Taxi Employee')}</span>
                        </div>
                    </NavLink>
                </li>
            )}
                <li className="menu nav-item relative">
                    <NavLink to="/Admin/Taxi" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faCab} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Taxi')}</span>
                        </div>
                    </NavLink>
                </li>
                    
                
                    {Bus &&(
                    <li className="menu nav-item relative">
                    <NavLink to="/Admin/Bus" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faBusSimple} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                        <span className="px-1 test nav-color">{t('Bus')}</span>
                        </div>
                    </NavLink>
                </li>
                )}

                    
                    {Train &&(
                    <li className="menu nav-item relative">
                    <NavLink to="/Admin/Train" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faSubway} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Train')}</span>
                        </div>
                    </NavLink>
                </li>
                )}
                    {Hotel &&(
                    <li className="menu nav-item relative">
                    <NavLink to="/Admin/Hotel" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faHotel} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Hotel')}</span>
                        </div>
                    </NavLink>
                </li>
                    )}
                    
                    {Flight &&(
                    <li className="menu nav-item relative">
                    <NavLink to="/Admin/Flight" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faPlaneDeparture} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('FLight')}</span>
                        </div>
                    </NavLink>
                </li>)}
                                         {Employee &&(
                    <li className="menu nav-item relative">
                    <NavLink to="/Admin/Meals" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faBowlFood} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 test nav-color">{t('Meals')}</span>
                        </div>
                    </NavLink>
                </li>
            )}
            {Employee &&(
                    <li className="menu nav-item relative">
                    <NavLink to="/Admin/Water-Bottel-Booking" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faBottleWater} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                        <span className="px-1 test nav-color">{t('Water Bottle')}</span>
                        </div>
                    </NavLink>
                </li>
            )}
            
                    <li className="menu nav-item relative">
                    <NavLink to="/Admin/Bills" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faMoneyBill} style={{width:'13px'}} className="nav-icon-color shrink-0" />
                            <span className="px-1 test nav-color">{t('Bills')}</span>
                        </div>
                    </NavLink>
                </li>
                </ul>
                    </div>
                )}
                {UserRole2 && (
                    <div className="testMenu">
                        <ul
                            className="font-semibold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}} >
                            <li className="menu nav-item relative">
                                <NavLink to="/Spoc/Dashboard" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHome} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 test nav-color">{t('Dashboard')}</span>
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
                                <NavLink to="/Spoc/Taxi" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faTaxi} style={{ width: '13px' }} className="nav-icon-color shrink-0" />
                                        <span className="px-1 test nav-color">{t('Taxi')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            {/* {Bus && ( */}
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Bus" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faBus} style={{ width: '15px' }} className="nav-icon-color shrink-0" />
                                            <span className="px-1 test nav-color">{t('Bus')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            {/* )} */}

                            {/* {Train && ( */}
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Train" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faTrain} style={{ width: '12px' }} className="nav-icon-color shrink-0" />
                                            <span className="px-1 test nav-color">{t('Train')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            {/* )} */}
                            {/* {Hotel && ( */}
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Hotel" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faHotel} style={{ width: '12px' }} className="nav-icon-color shrink-0" />
                                            <span className="px-1 test nav-color">{t('Hotel')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            {/* )} */}

                            {/* {Flight && ( */}
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Flight" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faPlaneDeparture} style={{ width: '13px' }} className=" nav-icon-color shrink-0" />

                                            <span className="px-1 test nav-color">{t('Flight')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            {/* )} */}
                           
                           
                        </ul>
                    </div>
                )}
                {UserRole3 && (
                    <div className="testMenu">
                        <ul
                            className="font-semibold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}}>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver1/Dashboard" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHome} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('dashboard')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_1/Taxi" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faCab} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('Taxi')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_1/Bus" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faBus} style={{ width: '15px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('Bus')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_1/Train" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faTrainSubway} style={{ width: '11px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('Train')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_1/Hotel" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHotel} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('Hotel')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_1/Flight" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faPlaneDeparture} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('Flight')}</span>
                                    </div>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                )}
                {UserRole4 && (
                    <div className="testMenu">
                        <ul className="font-semibold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}}>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver2/Dashboard" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHome} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('dashboard')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_2/Taxi" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faCab} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('Taxi')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_2/Bus" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faBus} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('Bus')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_2/Train" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faTrainSubway} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('Train')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_2/Hotel" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHotel} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('Hotel')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className="menu nav-item relative">
                                <NavLink to="/Approver_2/Flight" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faPlaneDeparture} style={{ width: '13px' }} className="nav-icon-color shrink-0 " />
                                        <span className="px-1 nav-color">{t('Flight')}</span>
                                    </div>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                )}
                {UserRole5 && (
                    <div className='testMenu'>
                        <ul className="font-semibold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}}>
                <li className="menu nav-item relative">
                    <NavLink to="/Employee/Dashboard" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faHome} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 nav-color">{t('dashboard')}</span>
                        </div>
                    </NavLink>
                </li>

                   
                    <li className="menu nav-item relative">
                    <NavLink to="/Employee/Taxi" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faCab} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 nav-color">{t('Taxi')}</span>
                        </div>
                    </NavLink>
                </li>
                  
                <li className="menu nav-item relative">
                    <NavLink to="/Employee/Bus" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faBusSimple} style={{width:'11px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 nav-color">{t('Bus')}</span>
                        </div>
                    </NavLink>
                </li>
                
                    <li className="menu nav-item relative">
                    <NavLink to="/Employee/Train" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faTrainSubway} style={{width:'11px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 nav-color">{t('Train')}</span>
                        </div>
                    </NavLink>
                </li>
                  
    
                     <li className="menu nav-item relative">
                    <NavLink to="/Employee/Hotel" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faHotel} style={{width:'11px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 nav-color">{t('Hotel')}</span>
                        </div>
                    </NavLink>
                </li>
                <li className="menu nav-item relative">
                    <NavLink to="/Employee/Flight" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faPlaneDeparture} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                            <span className="px-1 nav-color">{t('Flight')}</span>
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
