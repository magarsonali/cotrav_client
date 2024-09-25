import PerfectScrollbar from 'react-perfect-scrollbar';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { toggleSidebar } from '../../store/themeConfigSlice';
import AnimateHeight from 'react-animate-height';
import { IRootState } from '../../store';
import { useState, useEffect } from 'react';
import IconCaretsDown from '../Icon/IconCaretsDown';
import IconCaretDown from '../Icon/IconCaretDown';
import IconMenuDashboard from '../Icon/Menu/IconMenuDashboard';
import IconMinus from '../Icon/IconMinus';
import IconMenuChat from '../Icon/Menu/IconMenuChat';
import IconMenuMailbox from '../Icon/Menu/IconMenuMailbox';
import IconMenuTodo from '../Icon/Menu/IconMenuTodo';
import IconMenuNotes from '../Icon/Menu/IconMenuNotes';
import IconMenuScrumboard from '../Icon/Menu/IconMenuScrumboard';
import IconMenuContacts from '../Icon/Menu/IconMenuContacts';
import IconMenuInvoice from '../Icon/Menu/IconMenuInvoice';
import IconMenuCalendar from '../Icon/Menu/IconMenuCalendar';
import IconMenuComponents from '../Icon/Menu/IconMenuComponents';
import IconMenuElements from '../Icon/Menu/IconMenuElements';
import IconMenuCharts from '../Icon/Menu/IconMenuCharts';
import IconMenuWidgets from '../Icon/Menu/IconMenuWidgets';
import IconMenuFontIcons from '../Icon/Menu/IconMenuFontIcons';
import IconMenuDragAndDrop from '../Icon/Menu/IconMenuDragAndDrop';
import IconMenuTables from '../Icon/Menu/IconMenuTables';
import IconMenuDatatables from '../Icon/Menu/IconMenuDatatables';
import IconMenuForms from '../Icon/Menu/IconMenuForms';
import IconMenuUsers from '../Icon/Menu/IconMenuUsers';
import IconMenuPages from '../Icon/Menu/IconMenuPages';
import IconMenuAuthentication from '../Icon/Menu/IconMenuAuthentication';
import IconMenuDocumentation from '../Icon/Menu/IconMenuDocumentation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBus, faBusSimple, faCab, faCircleDollarToSlot, faCode, faHome, faHotel, faMoneyBill, faPeopleGroup, faPlaneDeparture, faSubway, faTaxi, faTrain, faTrainSubway, faUser, faUserGroup } from '@fortawesome/free-solid-svg-icons';
import Dropdown from '../Dropdown';
import IconLogout from '../Icon/IconLogout';
import IconUser from '../Icon/IconUser';

const Sidebar = () => {
    const userName = sessionStorage.getItem('userName');
    const userEmail = sessionStorage.getItem('userEmail');
    const has_assessment_codes = sessionStorage.getItem('has_assessment_codes')=='1';

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const dispatch = useDispatch();

    const { t } = useTranslation();
    const handleLogout = () => {
        // Clear all items from session storage
        sessionStorage.clear();
    
        // Optionally, you can also perform any additional logout logic here, such as redirecting to the login page.
        // window.location.href = '/';  // Redirect to login page after logout
    };
    

    const access_token = sessionStorage.getItem('access_token');
    const Train = sessionStorage.getItem('is_train') == '1';
    const Bus = sessionStorage.getItem('is_bus') == '1';
    const Hotel = sessionStorage.getItem('is_hotel') == '1';
    const Flight = sessionStorage.getItem('is_flight') == '1';
    const Admin_id = sessionStorage.getItem('admin_id') == '1';
    // const Employee = sessionStorage.getItem('is_employee_self_spoc') == '0';
    const UserRole1 = sessionStorage.getItem('userRole') == 'admin';
    const UserRole2 = sessionStorage.getItem('userRole') == 'spoc';
    const UserRole3 = sessionStorage.getItem('userRole') == 'approver1';
    const UserRole4 = sessionStorage.getItem('userRole') == 'approver2';
    const UserRole5 = sessionStorage.getItem('userRole') == 'employee';
    // console.log(location.pathname);
    // const defaultRoute = location.pathname ;
    let [selected, setSelected] = useState<any>('');
    
    const handleSelect = (route:string) => {
        setSelected(route); 
        sessionStorage.setItem('selectedRoute', route);
    };
    useEffect(() => {
        const loc = location.pathname;
        const storedRoute = sessionStorage.getItem('selectedRoute');
        
        if (storedRoute=="" || storedRoute==null) {
            setSelected(loc);
        } else {
            setSelected(storedRoute);
        }
        // if(loc=="/Admin/Dashboard" || loc=="/Spoc/Dashboard" || loc=="/Approver1/Dashboard" || loc=="/Approver2/Dashboard" || loc=="/Employee/Dashboard" ){
        //     setSelected(loc);
        // }
    }, []);
    const [currentMenu, setCurrentMenu] = useState<string>('');
    const [errorSubMenu, setErrorSubMenu] = useState(false);
    // const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const semidark = useSelector((state: IRootState) => state.themeConfig.semidark);
    const location = useLocation();
    // const dispatch = useDispatch();
    // const { t } = useTranslation();
    const toggleMenu = (value: string) => {
        setCurrentMenu((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };

    useEffect(() => {
        const selector = document.querySelector('.sidebar ul a[href="' + window.location.pathname + '"]');
        if (selector) {
            selector.classList.add('active');
            const ul: any = selector.closest('ul.sub-menu');
            if (ul) {
                let ele: any = ul.closest('li.menu').querySelectorAll('.nav-link') || [];
                if (ele.length) {
                    ele = ele[0];
                    setTimeout(() => {
                        ele.click();
                    });
                }
            }
        }
    }, []);

    useEffect(() => {
        if (window.innerWidth < 1024 && themeConfig.sidebar) {
            dispatch(toggleSidebar());
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location]);

    return (
        <div className={semidark ? 'dark' : ''}>
            <nav
                className={`hideside sidebar fixed min-h-screen h-full top-0 bottom-0 w-[200px] shadow-[5px_0_25px_0_rgba(94,92,154,0.1)] z-50 transition-all duration-300 ${semidark ? 'text-white-dark' : ''}`}
            >
                <div className="bg-white dark:bg-black h-full" style={{backgroundColor:"#785eff"}}>
                    <div className="flex justify-between items-center px-4 py-3">
                        {/* <NavLink to="/" className="main-logo flex items-center shrink-0">
                         <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                               style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /> */}
                            {/* <span className="text-2xl ltr:ml-1.5 rtl:mr-1.5 font-semibold align-middle lg:inline dark:text-white-light">{t('VRISTO')}</span> */}
                        {/* </NavLink> */}

                        
                    </div>
                    <PerfectScrollbar className="h-[calc(100vh-80px)] relative">
                    <div className="shadow-sm" >
                <div className="relative bg-white flex w-full items-center px-5 py-1 dark:bg-black">
                    <div className='grid grid-cols-2'>
                    <div className=" horizontal-logo flex  justify-between items-center ltr:mr-2 rtl:ml-2">
                    {!UserRole1 && !UserRole2 && !UserRole3 && !UserRole4 && !UserRole5 ? (
                   <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                               style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" />):(
                                <>
                    {UserRole1  && (
                                <Link to="/Admin/Dashboard">  <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                                onClick={() => handleSelect('/Admin/Dashboard')}style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /></Link>
                                
                    )}
                        {UserRole2 &&(
                                <Link to="/Spoc/Dashboard">  <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                                onClick={() => handleSelect('/Spoc/Dashboard')} style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /></Link>
                    )}
                        {UserRole3 &&(
                                <Link to="/Approver1/Dashboard">  <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline"  onClick={() => handleSelect('/Approver1/Dashboard')} style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /></Link>
                    )}
                        {UserRole4 &&(
                                <Link to="/Approver2/Dashboard">  <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline" onClick={() => handleSelect('/Approver2/Dashboard')} style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /></Link>
                    )}
                        {UserRole5 &&(
                                <Link to="/Employee/Dashboard">  <img className="w-8 ltr:-ml-1 rtl:-mr-1 inline" onClick={() => handleSelect('/Employee/Dashboard')} style={{ width: '200px', height: '50px' }} src="/assets/images/taxivaxi_logo.svg" alt="logo" /></Link>
                    )}
                        </>
                )}
                        {/* <button
                            type="button"
                            className="collapse-icon flex-none dark:text-[#d0d2d6] hover:text-primary dark:hover:text-primary flex lg:hidden  sm:hidden ltr:ml-2 rtl:mr-2 p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
                            onClick={() => {
                                dispatch(toggleSidebar());
                            }}
                        > */}
                            {/* <IconMenu className="w-5 h-5" /> */}
                        {/* </button> */}
                    </div>
                    {/* <div className='hideside absolute right-5 lg:hidden dropdown shrink-0 flex'> */}
                    <div className='hideside absolute right-5 lg:hidden dropdown shrink-0 flex' style={{ top: '45%', transform: 'translateY(-50%)' }}>

                    <Dropdown
                                offset={[0, 8]}
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="relative group block"
                                button={<img   className={`w-9 h-9 rounded-full object-cover saturate-50 group-hover:saturate-100 ${selected === ' ' ? 'active-nav-item' : ''}`}
                                onClick={() => handleSelect('')} src="/assets/images/user-profile.jpeg" alt="userProfile" />}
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
                                        <Link to="/users/profile" >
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
                    
                   
                    <div className="sm:flex-1 ltr:sm:ml-0 ltr:ml-auto sm:rtl:mr-0 rtl:mr-auto flex  sm:flex-row items-center space-y-2 sm:space-y-0 space-x-0 sm:space-x-1.5 lg:space-x-2  rtl:space-x-reverse dark:text-[#d0d2d6]">
                        <div className="sm:ltr:mr-auto sm:rtl:ml-auto mt-2">
                        {!UserRole1 && !UserRole2 && !UserRole3 && !UserRole4 && !UserRole5 ? (
                        <><NavLink to="" className="">
                                <div className="flex items-center">

                                    <span className='px-1  text-sm sm:text-base font-semibold'>{t('Home')}</span>
                                </div>
                            </NavLink><NavLink to="https://cotrav.co/about-cotrav/" target='_blank' >
                                    <div className="flex items-center">

                                        <span className='px-1 text-sm sm:text-base font-semibold'>{t('About us')}</span>
                                    </div>
                                </NavLink><NavLink to="/" className="">
                                    <div className="flex items-center">

                                        <span className='px-1 text-sm sm:text-base font-semibold'>{t('Login')}</span>
                                    </div>
                                </NavLink>
                                <NavLink to="/sign_up" className="">
                                    <div className="flex items-center">

                                        <span className='px-1 text-sm sm:text-base font-semibold'>{t('Sign up')}</span>
                                    </div>
                                </NavLink>
                                <NavLink to="https://cotrav.co/contact-us/" target='_blank' className="">
                                    <div className="flex items-center">

                                        <span className='px-1 text-sm sm:text-base font-semibold'>{t('Contact Us')}</span>
                                    </div>
                                </NavLink><NavLink to="" className="">
                                    <div className="flex items-center">

                                        <span className='px-1 text-sm sm:text-base font-semibold'>{t('Support')}</span>
                                    </div>
                                </NavLink></>
                        ):(
                       

                        <div className="hideheader dropdown shrink-0 flex">
                            <Dropdown
                                offset={[0, 8]}
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="relative group block"
                                button={<img   className={`w-9 h-9 rounded-full object-cover saturate-50 group-hover:saturate-100 ${selected === ' ' ? 'active-nav-item' : ''}`}
                                onClick={() => handleSelect('')} src="/assets/images/user-profile.jpeg" alt="userProfile" />}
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
                                        <Link to="/users/profile" >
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
                        )}
                       {/* </div> */}
                    </div>
                </div>
                <div >
                {UserRole1 && (
                    <div >
                        <ul className=" font-bold  rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}}>
                
                <li className={`menu nav-item relative ${selected === '/Admin/Dashboard' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Dashboard')}>
                    <NavLink to="/Admin/Dashboard" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faHome} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Dashboard' ? 'active-icon-color' : ''}`} />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Dashboard' ? 'active-text-color' : ''}`}>{t('Dashboard')}</span>
                        
                        </div>
                    </NavLink>
                </li>
                <li className={`menu nav-item relative ${selected === '/Admin/Rates' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Rates')}>
                    <NavLink to="/Admin/Rates" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faCircleDollarToSlot} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Rates' ? 'active-icon-color' : ''}`}  />
                        <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Rates' ? 'active-text-color' : ''}`}>{t('Rates')}</span>
                            
                        </div>
                    </NavLink>
                </li>
{has_assessment_codes && (


                <li className={`menu nav-item relative ${selected === '/Admin/AssessmentCode' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/AssessmentCode')}>
                    <NavLink to="/Admin/AssessmentCode" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faCode} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/AssessmentCode' ? 'active-icon-color' : ''}`}  />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/AssessmentCode' ? 'active-text-color' : ''}`}>{t('Assessment')}</span>
                        </div>
                    </NavLink>
                </li>
)}
                <li className={`menu nav-item relative ${selected === '/Admin/Group' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Group')}>
                    <NavLink to="/Admin/Group" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faUserGroup} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Group' ? 'active-icon-color' : ''}`} />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Group' ? 'active-text-color' : ''}`}>{t('Group')}</span>
                        </div>
                    </NavLink>
                </li>
                <li className={`menu nav-item relative ${selected === '/Admin/SubGroup' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/SubGroup')}>
                    <NavLink to="/Admin/SubGroup" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faPeopleGroup} style={{width:'15px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/SubGroup' ? 'active-icon-color' : ''}`} />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/SubGroup' ? 'active-text-color' : ''}`}>{t('Sub Group')}</span>
                        </div>
                    </NavLink>
                </li>
                <li className={`menu nav-item relative ${selected === '/Admin/Spoc' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Spoc')}>
                    <NavLink to="/Admin/Spoc" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faUser} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Spoc' ? 'active-icon-color' : ''}`} />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Spoc' ? 'active-text-color' : ''}`}>{t('User')}</span>
                        </div>
                    </NavLink>
                </li>
            
                <li className={`menu nav-item relative ${selected === '/Admin/Employee' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Employee')}>
                    <NavLink to="/Admin/Employee" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faUser} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Employee' ? 'active-icon-color' : ''}`} />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Employee' ? 'active-text-color' : ''}`}>{t('Employee')}</span>
                        </div>
                    </NavLink>
                </li>
                
            
                
                {Admin_id &&(
                    <li className={`menu nav-item relative ${selected === '/Admin/TaxiEmployee' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/TaxiEmployee')}>
                    <NavLink to="/Admin/TaxiEmployee" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faUser} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/TaxiEmployee' ? 'active-icon-color' : ''}`}  />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/TaxiEmployee' ? 'active-text-color' : ''}`}>{t('Taxi Employee')}</span>
                        </div>
                    </NavLink>
                </li>
            )}
                <li className={`menu nav-item relative ${selected === '/Admin/Taxi' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Taxi')}>
                    <NavLink to="/Admin/Taxi" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faCab} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Taxi' ? 'active-icon-color' : ''}`}  />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Taxi' ? 'active-icon-color' : ''}`} >{t('Taxi')}</span>
                        </div>
                    </NavLink>
                </li>
                    
                
                   
                    <li className={`menu nav-item relative ${selected === '/Admin/Bus' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Bus')}>
                    <NavLink to="/Admin/Bus" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faBusSimple} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Bus' ? 'active-icon-color' : ''}`}  />
                        <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Bus' ? 'active-text-color' : ''}`}>{t('Bus')}</span>
                        </div>
                    </NavLink>
                </li>
             

                    
                    
                    <li className={`menu nav-item relative ${selected === '/Admin/Train' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Train')}>
                    <NavLink to="/Admin/Train" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faSubway} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Train' ? 'active-icon-color' : ''}`}  />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Train' ? 'active-text-color' : ''}`}>{t('Train')}</span>
                        </div>
                    </NavLink>
                </li>
              
                  
                    <li className={`menu nav-item relative ${selected === '/Admin/Hotel' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Hotel')}>
                    <NavLink to="/Admin/Hotel" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faHotel} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Hotel' ? 'active-icon-color' : ''}`}  />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Hotel' ? 'active-icon-color' : ''}`} >{t('Hotel')}</span>
                        </div>
                    </NavLink>
                </li>
                    
                    
                   
                    <li className={`menu nav-item relative ${selected === '/Admin/Flight' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Flight')}>
                    <NavLink to="/Admin/Flight" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faPlaneDeparture} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Flight' ? 'active-icon-color' : ''}`} />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Flight' ? 'active-text-color' : ''}`}>{t('FLight')}</span>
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
            )}
            {Admin_id &&(
                    <li className="menu nav-item relative">
                    <NavLink to="/Admin/Water-Bottel-Booking" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faBottleWater} style={{width:'13px'}} className="nav-icon-color shrink-0 " />
                        <span className="px-1 test nav-color">{t('Water Bottle')}</span>
                        </div>
                    </NavLink>
                </li>
            )} */}
            
                    <li className={`menu nav-item relative ${selected === '/Admin/Bills' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Admin/Bills')}>
                    <NavLink to="/Admin/Bills" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faMoneyBill} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Admin/Bills' ? 'active-icon-color' : ''}`}  />
                            <span className={`lg:px-1 px-3 test nav-color ${selected === '/Admin/Bills' ? 'active-text-color' : ''}`}>{t('Bills')}</span>
                        </div>
                    </NavLink>
                </li>
                </ul>
                    </div>
                )}
                {UserRole2 && (
                    <div className="testMenu">
                        
                        <ul
                            className="font-bold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}} >
                            <li className={`menu nav-item relative ${selected === '/Spoc/Dashboard' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Spoc/Dashboard')} >
                                <NavLink to="/Spoc/Dashboard" className="nav-link  ">
                                    <div className="flex items-center nav-item">
                                        <FontAwesomeIcon icon={faHome} style={{ width: '13px' }}  className={`nav-icon-color shrink-0 ${selected === '/Spoc/Dashboard' ? 'active-icon-color' : ''}`}  />
                                        <span className={`px-1 test nav-color ${selected === '/Spoc/Dashboard' ? 'active-text-color' : ''}`} >{t('Dashboard')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            {/* {Admin_id && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/Employee" className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faUser} style={{ width: '11px' }} className="nav-icon-color shrink-0" />
                                            <span className="px-1 test nav-color">{t('Employee')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )} */}
                            {Admin_id && (
                                <li className="menu nav-item relative">
                                    <NavLink to="/Spoc/TaxiEmployee"  className="nav-link ">
                                        <div className="flex items-center">
                                            <IconMenuDocumentation className="nav-icon-color shrink-0" />
                                            <span className="px-1 test nav-color">{t('Taxi Employee')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            )}
                            <li className={`menu nav-item relative ${selected === '/Spoc/Taxi' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Spoc/Taxi')}>
                                <NavLink to="/Spoc/Taxi"  className="nav-link ">

                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faTaxi} style={{ width: '13px' }}  className={`nav-icon-color shrink-0 ${selected === '/Spoc/Taxi' ? 'active-icon-color' : ''}`}  />
                                        <span  className={`px-1 test nav-color ${selected === '/Spoc/Taxi' ? 'active-text-color' : ''}`}>{t('Taxi')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            {/* {Bus && ( */}
                                <li  className={`menu nav-item relative ${selected === '/Spoc/Bus' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Spoc/Bus')}>
                                    <NavLink to="/Spoc/Bus"  className="nav-link ">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faBus} style={{ width: '15px' }}  className={`nav-icon-color shrink-0 ${selected === '/Spoc/Bus' ? 'active-icon-color' : ''}`} />
                                            <span  className={`px-1 test nav-color ${selected === '/Spoc/Bus' ? 'active-text-color' : ''}`}>{t('Bus')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            {/* )} */}

                            {/* {Train && ( */}
                                <li className={`menu nav-item relative ${selected === '/Spoc/Train' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Spoc/Train')}>
                                    <NavLink to="/Spoc/Train"  className="nav-link ">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faTrain} style={{ width: '12px' }}  className={`nav-icon-color shrink-0 ${selected === '/Spoc/Train' ? 'active-icon-color' : ''}`}    />
                                            <span  className={`px-1 test nav-color ${selected === '/Spoc/Train' ? 'active-text-color' : ''}`}>{t('Train')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            {/* )} */}
                            {/* {Hotel && ( */}
                                <li className={`menu nav-item relative ${selected === '/Spoc/Hotel' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Spoc/Hotel')}>
                                    <NavLink to="/Spoc/Hotel"  className="nav-link">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faHotel} style={{ width: '12px' }} className={`nav-icon-color shrink-0 ${selected === '/Spoc/Hotel' ? 'active-icon-color' : ''}`}  />
                                            <span  className={`px-1 test nav-color ${selected === '/Spoc/Hotel' ? 'active-text-color' : ''}`}>{t('Hotel')}</span>
                                        </div>
                                    </NavLink>
                                </li>
                            {/* )} */}

                            {/* {Flight && ( */}
                                <li  className={`menu nav-item relative ${selected === '/Spoc/Flight' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Spoc/Flight')}>
                                    <NavLink to="/Spoc/Flight" className="nav-link ">
                                        <div className="flex items-center">
                                            <FontAwesomeIcon icon={faPlaneDeparture} style={{ width: '13px' }}  className={`nav-icon-color shrink-0 ${selected === '/Spoc/Flight' ? 'active-icon-color' : ''}`}    />

                                            <span  className={`px-1 test nav-color ${selected === '/Spoc/Flight' ? 'active-text-color' : ''}`}>{t('Flight')}</span>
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
                            className="font-bold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}}>
                            <li className={`menu nav-item relative ${selected === '/Approver1/Dashboard' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver1/Dashboard')}>
                                <NavLink to="/Approver1/Dashboard" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHome} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver1/Dashboard' ? 'active-icon-color' : ''}`} />
                                        <span className={`px-1 test nav-color ${selected === '/Approver1/Dashboard' ? 'active-text-color' : ''}`}>{t('dashboard')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            <li className={`menu nav-item relative ${selected === '/Approver1/Taxi' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver1/Taxi')}>
                                <NavLink to="/Approver_1/Taxi" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faCab} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver1/Taxi' ? 'active-icon-color' : ''}`}  />
                                        <span className={`px-1 test nav-color ${selected === '/Approver1/Taxi' ? 'active-text-color' : ''}`}>{t('Taxi')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className={`menu nav-item relative ${selected === '/Approver1/Bus' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver1/Bus')}>
                                <NavLink to="/Approver_1/Bus" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faBus} style={{ width: '15px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver1/Bus' ? 'active-icon-color' : ''}`}  />
                                        <span className={`px-1 test nav-color ${selected === '/Approver1/Bus' ? 'active-text-color' : ''}`}>{t('Bus')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className={`menu nav-item relative ${selected === '/Approver1/Train' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver1/Train')}>
                                <NavLink to="/Approver_1/Train" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faTrainSubway} style={{ width: '11px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver1/Train' ? 'active-icon-color' : ''}`} />
                                        <span className={`px-1 test nav-color ${selected === '/Approver1/Train' ? 'active-text-color' : ''}`}>{t('Train')}</span>
                                    </div>
                                </NavLink>
                            </li>

                            <li className={`menu nav-item relative ${selected === '/Approver1/Hotel' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver1/Hotel')}>
                                <NavLink to="/Approver_1/Hotel" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHotel} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver1/Hotel' ? 'active-icon-color' : ''}`}  />
                                        <span className={`px-1 test nav-color ${selected === '/Approver1/Hotel' ? 'active-text-color' : ''}`}>{t('Hotel')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className={`menu nav-item relative ${selected === '/Approver1/Flight' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver1/Flight')}>
                                <NavLink to="/Approver_1/Flight" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faPlaneDeparture} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver1/Flight' ? 'active-icon-color' : ''}`}  />
                                        <span className={`px-1 test nav-color ${selected === '/Approver1/Flight' ? 'active-text-color' : ''}`}>{t('Flight')}</span>
                                    </div>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                )}
                {UserRole4 && (
                    <div className="testMenu">
                        <ul className="font-bold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}}>
                            <li className={`menu nav-item relative ${selected === '/Approver2/Dashboard' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver2/Dashboard')}>
                                <NavLink to="/Approver2/Dashboard" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHome} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver2/Dashboard' ? 'active-icon-color' : ''}`}  />
                                        <span className={`px-1 test nav-color ${selected === '/Approver2/Dashboard' ? 'active-text-color' : ''}`}>{t('dashboard')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className={`menu nav-item relative ${selected === '/Approver_2/Taxi' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver_2/Taxi')}>
                                <NavLink to="/Approver_2/Taxi" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faCab} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver_2/Taxi' ? 'active-icon-color' : ''}`}  />
                                        <span className={`px-1 test nav-color ${selected === '/Approver_2/Taxi' ? 'active-text-color' : ''}`}>{t('Taxi')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className={`menu nav-item relative ${selected === '/Approver_2/Bus' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver_2/Bus')}>
                                <NavLink to="/Approver_2/Bus" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faBus} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver_2/Bus' ? 'active-icon-color' : ''}`} />
                                        <span className={`px-1 test nav-color ${selected === '/Approver_2/Bus' ? 'active-text-color' : ''}`}>{t('Bus')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className={`menu nav-item relative ${selected === '/Approver_2/Train' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver_2/Train')}>
                                <NavLink to="/Approver_2/Train" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faTrainSubway} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver_2/Train' ? 'active-icon-color' : ''}`}  />
                                        <span className={`px-1 test nav-color ${selected === '/Approver_2/Train' ? 'active-text-color' : ''}`}>{t('Train')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className={`menu nav-item relative ${selected === '/Approver_2/Hotel' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver_2/Hotel')}>
                                <NavLink to="/Approver_2/Hotel" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faHotel} style={{ width: '13px' }} className={`nav-icon-color shrink-0 ${selected === '/Approver_2/Hotel' ? 'active-icon-color' : ''}`}  />
                                        <span className={`px-1 test nav-color ${selected === '/Approver_2/Hotel' ? 'active-text-color' : ''}`}>{t('Hotel')}</span>
                                    </div>
                                </NavLink>
                            </li>
                            <li className={`menu nav-item relative ${selected === '/Approver_2/Flight' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Approver_2/Flight')}>
                                <NavLink to="/Approver_2/Flight" className="nav-link">
                                    <div className="flex items-center">
                                        <FontAwesomeIcon icon={faPlaneDeparture} style={{ width: '13px' }} className={`px-1 test nav-color ${selected === '/Approver_2/Flight' ? 'active-text-color' : ''}`} />
                                        <span className={`px-1 test nav-color ${selected === '/Approver_2/Flight' ? 'active-text-color' : ''}`}>{t('Flight')}</span>
                                    </div>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                )}
                {UserRole5 && (
                    <div className='testMenu'>
                        <ul className="font-bold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark nav-h"style={{backgroundColor:"#785eff"}}>
                <li className={`menu nav-item relative ${selected === '/Employee/Dashboard' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Employee/Dashboard')}>
                    <NavLink to="/Employee/Dashboard" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faHome} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Employee/Dashboard' ? 'active-icon-color' : ''}`} />
                            <span className={`px-1 test nav-color ${selected === '/Employee/Dashboard' ? 'active-text-color' : ''}`}>{t('dashboard')}</span>
                        </div>
                    </NavLink>
                </li>

                
                    <li  className={`menu nav-item relative ${selected === '/Employee/Taxi' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Employee/Taxi')}>
                    <NavLink to="/Employee/Taxi" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faCab} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Employee/Taxi' ? 'active-icon-color' : ''}`} />
                            <span className={`px-1 test nav-color ${selected === '/Employee/Taxi' ? 'active-text-color' : ''}`}>{t('Taxi')}</span>
                        </div>
                    </NavLink>
                </li>
                
                <li  className={`menu nav-item relative ${selected === '/Employee/Bus' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Employee/Bus')}>
                    <NavLink to="/Employee/Bus" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faBusSimple} style={{width:'11px'}} className={`nav-icon-color shrink-0 ${selected === '/Employee/Bus' ? 'active-icon-color' : ''}`} />
                            <span className={`px-1 test nav-color ${selected === '/Employee/Bus' ? 'active-text-color' : ''}`}>{t('Bus')}</span>
                        </div>
                    </NavLink>
                </li>
                
                    <li  className={`menu nav-item relative ${selected === '/Employee/Train' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Employee/Train')}>
                    <NavLink to="/Employee/Train" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faTrainSubway} style={{width:'11px'}} className={`nav-icon-color shrink-0 ${selected === '/Employee/Train' ? 'active-icon-color' : ''}`} />
                            <span className={`px-1 test nav-color ${selected === '/Employee/Train' ? 'active-text-color' : ''}`}>{t('Train')}</span>
                        </div>
                    </NavLink>
                </li>
                
    
                    <li  className={`menu nav-item relative ${selected === '/Employee/Hotel' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Employee/Hotel')}>
                    <NavLink to="/Employee/Hotel" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faHotel} style={{width:'11px'}} className={`nav-icon-color shrink-0 ${selected === '/Employee/Hotel' ? 'active-icon-color' : ''}`} />
                            <span className={`px-1 test nav-color ${selected === '/Employee/Hotel' ? 'active-text-color' : ''}`}>{t('Hotel')}</span>
                        </div>
                    </NavLink>
                </li>
                <li  className={`menu nav-item relative ${selected === '/Employee/Flight' ? 'active-nav-item' : ''}`}
                    onClick={() => handleSelect('/Employee/Flight')}>
                    <NavLink to="/Employee/Flight" className="nav-link">
                        <div className="flex items-center">
                        <FontAwesomeIcon icon={faPlaneDeparture} style={{width:'13px'}} className={`nav-icon-color shrink-0 ${selected === '/Employee/Flight' ? 'active-icon-color' : ''}`} />
                            <span className={`px-1 test nav-color ${selected === '/Employee/Flight' ? 'active-text-color' : ''}`}>{t('Flight')}</span>
                        </div>
                    </NavLink>
                </li>   
                
                    </ul>
                        </div>
                )}
                </div>
            </div>
                    </PerfectScrollbar>
                </div>
            </nav>
        </div>
    );
};

export default Sidebar;
