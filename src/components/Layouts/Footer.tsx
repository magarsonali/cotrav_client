import { Link } from 'react-router-dom';
import IconInstagram from '../Icon/IconInstagram';
import IconFacebook from '../Icon/IconFacebook';
import IconTwitter from '../Icon/IconTwitter';
import IconLinkedin from '../Icon/IconLinkedin';
import IconMailDot from '../Icon/IconMailDot';
import IconMapPin from '../Icon/IconMapPin';
import IconPhone from '../Icon/IconPhone';
import IconMail from '../Icon/IconMail';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faEnvelope,
    faLocation,
    faLocationDot,
    faMailBulk,
    faMailForward,
    faMailReply,
    faMapLocation,
    faMapMarked,
    faMapMarkedAlt,
    faMapPin,
    faMessage,
    faPhone,
    faVoicemail,
} from '@fortawesome/free-solid-svg-icons';
import { Fragment, useEffect, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../components/Icon/IconX';
import { API_BASE_URL } from '../../pages/API';
interface RowData {
    service_name: string;
    level1_name: string;
    level1_contact: string;
    level1_mail: string;
    level2_mail: string;
    level2_name: string;
    level2_contact: string;
}
const Footer = () => {
    const defaultRoute = location.pathname;
    const [modal1, setModal1] = useState(false);
        const [modal2, setModal2] = useState(false);
    const UserRole1 = localStorage.getItem('userRole') == 'admin';
    const UserRole2 = localStorage.getItem('userRole') == 'spoc';
    const UserRole3 = localStorage.getItem('userRole') == 'approver1';
    const UserRole4 = localStorage.getItem('userRole') == 'approver2';
    const UserRole5 = localStorage.getItem('userRole') == 'employee';
    const currentRole = localStorage.getItem('currentRole');
    const [escalationData, setEscalationData] = useState<any[]>([]);
    const privacy_policy = localStorage.getItem('privacy_policy');
    const faq = localStorage.getItem('faq');
    const relationalship_manager = localStorage.getItem('relationalship_manager');
    const terms_conditions = localStorage.getItem('terms_conditions');
    const disclaimer = localStorage.getItem('disclaimer');
    const customer_care = localStorage.getItem('customer_care');
    const user = localStorage.getItem('userRole');
    const clientName = localStorage.getItem(`${currentRole}_client_name`);
    // console.log(clientName);
    const access_token = localStorage.getItem(`${user}_access_token`) || '';
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        // document.documentElement.style.setProperty('--variable--header--bgcolor', themeColor.header["Background-color"]);
        // document.documentElement.style.setProperty('--variable--header--hovercolor', themeColor.header["hover-color"]);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
        document.documentElement.style.setProperty('--variable--footer-maincolor', themeColor.footerContent["mainColor"]);

    }
    // console.log(access_token);
    const handleOpen = () => {
        fetchData();
        setModal1(true);
    };
    const fetchData = async () => {
        try {
            if (access_token && user) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);

                const response = await fetch(`${API_BASE_URL}/excaltionmatrixbyadmin`, {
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

                // Transform response for table
                const formattedData = Object.keys(responseData.result).map((serviceType) => {
                    const levels = responseData.result[serviceType];
                    const level1 = levels.find((item: any) => item.level_name === 'L1');
                    const level2 = levels.find((item: any) => item.level_name === 'L2');

                    return {
                        service_name: serviceType,
                        level1_name: level1 ? level1.username : 'N/A',
                        level1_contact: level1 ? level1.contact_no : 'N/A',
                        level1_mail: level1 ? level1.email : 'N/A',
                        level2_name: level2 ? level2.username : 'N/A',
                        level2_contact: level2 ? level2.contact_no : 'N/A',
                        level2_mail: level2 ? level2.email : 'N/A',
                    };
                });

                setEscalationData(formattedData);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    //Subdomain condition

    const Hostname = window.location.hostname;
    const parts = Hostname.split('.');
    const Host_Name = parts[0];

    return (
        <>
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
                            <div className="flex min-h-screen items-start justify-center px-4">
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
                                            <div className="text-sm font-bold">Escalation Matrix</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => setModal1(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-2">
                                            <table>
                                                <thead>
                                                    <tr>
                                                        <th className="mb-5 mr-5 text-xs">Service Type</th>
                                                        <th className="mb-5 mr-5 text-xs">Level 1</th>
                                                        <th className="mb-5 mr-5 text-xs">Level 2</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="table_border">
                                                    {escalationData.map((item, index) => (
                                                        <tr key={index}>
                                                            <td className="mb-5 mr-5 text-xs">{item.service_name}</td>
                                                            <td className="mb-5 mr-5 text-xs">
                                                                {item.level1_name} <br />
                                                                {item.level1_contact} <br />
                                                                {item.level1_mail}
                                                            </td>
                                                            <td className="mb-5 mr-5 text-xs">
                                                                {item.level2_name} <br />
                                                                {item.level2_contact} <br />
                                                                {item.level2_mail}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={() => setModal1(false)}>
                                                    Close
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
            <div className="">
                <Transition appear show={modal2} as={Fragment}>
                    <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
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
                            <div className="flex min-h-screen items-start justify-center px-4">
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
                                            <div className="text-sm font-bold">Relationship Manger</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => setModal2(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-2">
                                            <table className=" w-full table-auto table-striped text-xs">
                                                                        
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Hotel</td>
                                                                                        <td className="mb-5 mr-5 table-cell">Siddharth Sircar | +91-8800471679 | siddharthsarkar@taxivaxi.com</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Bus</td>
                                                                                        <td className="mb-5 mr-5 table-cell">Ritika Dhamija | +91-9625257041 | ritika.dhamija@taxivaxi.com </td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Train</td>
                                                                                            <td className="mb-5 mr-5 table-cell">Ritika Dhamija | +91-9625257041 | ritika.dhamija@taxivaxi.com </td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Flight</td>
                                                                                        <td className="mb-5 mr-5 table-cell"> Akhilesh Kumar | +91-8750940991 | akhilesh.kumar@cotrav.co </td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Taxi</td>
                                                                                        <td className="mb-5 mr-5 table-cell">Vinod Singh | +91-9560073077 | vinod.singh@taxivaxi.com </td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">FRO/Visa </td>
                                                                                        <td className="mb-5 mr-5 table-cell">Ramesh Patel | +91-9582005503 | ramesh.patel@taxivaxi.com</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            
                                                                        </table>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={() => setModal2(false)}>
                                                    Close
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
            <div className=" p-1  custom-footer">
                {(defaultRoute === '/login' || defaultRoute == '/sign_up' || defaultRoute === '/' || defaultRoute === '/Escalation_Matrix') && (Host_Name === 'demo' || Host_Name === 'portal') && (
                    <div>
                        <div className=" p-2 table-background footer test w-full">
                            <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12  ">
                                <div className="sm:col-span-1  md:col-span-3 lg:col-span-3  ">
                                    <h1 className=" px-10 p-3 font-semibold px-3 footer_font_label ">Follow Us</h1>
                                    <div className=" p-3 float-left footer-border ">
                                        <ul>
                                            <li className="p-1 ">
                                                <a href="https://www.instagram.com/cotravofficial/" target="_blank" className="flex ">
                                                    <IconInstagram className="icon icon_effect" />
                                                    &nbsp;&nbsp;&nbsp;<span className="mt-1 footer_font">Instagram</span>
                                                </a>
                                            </li>
                                            <li className="p-1 ">
                                                <a href="https://x.com/cotravofficial" target="_blank" className="flex">
                                                    <IconTwitter fill={true} className="icon icon_effect" />
                                                    &nbsp;&nbsp;&nbsp;<span className="mt-1 footer_font">Twitter</span>
                                                </a>
                                            </li>

                                            <li className="p-1 ">
                                                <a href="https://www.facebook.com/Cotravofficial/" target="_blank" className="flex">
                                                    <IconFacebook fill={true} className="icon icon_effect" />
                                                    &nbsp;&nbsp;&nbsp;<span className="mt-1 footer_font">Facebook</span>
                                                </a>
                                            </li>
                                            <li className="p-1 ">
                                                <a href="https://www.linkedin.com/company/cotravofficial" target="_blank" className="flex">
                                                    <IconLinkedin fill={true} className="icon icon_effect   " />
                                                    &nbsp;&nbsp;&nbsp;<span className="mt-1 footer_font">Linkedin</span>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="sm:col-span-1  md:col-span-3 lg:col-span-3 ">
                                    <h1 className=" p-3  font-semibold px-2 footer_font_label">Contents</h1>
                                    <div className=" p-3 float-left footer-border">
                                        <ul className=" footer-list">
                                            <li>
                                                <a href="https://cotrav.co/" target="_blank" className="p-2 footer_font">
                                                    Home
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://cotrav.co/about-cotrav/" target="_blank" className="p-2 footer_font">
                                                    About us
                                                </a>
                                            </li>
                                            {defaultRoute !== '/Escalation_Matrix' && (
                                                <>
                                                    <li>
                                                        <a href="/login" className="p-2 footer_font">
                                                            Login
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="/sign_up" className="p-2 footer_font">
                                                            Sign up
                                                        </a>
                                                    </li>
                                                </>
                                            )}
                                        </ul>
                                    </div>
                                </div>
                                <div className="sm:col-span-1  md:col-span-3 lg:col-span-3 ">
                                    <h1 className=" p-3 font-semibold px-2 footer_font_label">Support</h1>
                                    <div className=" p-3 float-left footer-border">
                                        <ul className=" footer-list">
                                            <li>
                                                <a href="https://cotrav.co/contact-us" target="_blank" className="p-2 footer_font">
                                                    Contact Us
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://cotrav.co/support/" target="_blank" className="p-2 footer_font">
                                                    Support Center
                                                </a>
                                            </li>

                                            <li>
                                                <a href="https://cotrav.co/getting-started/" target="_blank" className="p-2 footer_font">
                                                    Getting Started
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://cotrav.co/how-does-it-work/" target="_blank" className="p-2 footer_font">
                                                    How does it work
                                                </a>
                                            </li>

                                            <li>
                                                <a href="https://cotrav.co/faqs/" target="_blank" className="p-2 footer_font">
                                                    Faqs
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://cotrav.co/manual/" target="_blank" className="p-2 footer_font">
                                                    User Manual
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="sm:col-span-1  md:col-span-3 lg:col-span-3 ">
                                    <div>
                                        {' '}
                                        <h1 className=" p-3 font-semibold px-2 footer_font_label ">Get in Touch</h1>
                                        <div className="p-3 float-left  footer-border">
                                            <ul className="footer-list">
                                                <li className="p-1 flex items-start">
                                                    <a href="https://maps.app.goo.gl/CcAsTKhiRRcgkPB36" target="_blank" rel="noopener noreferrer" className="flex">
                                                        <div className="icon-container">
                                                            <FontAwesomeIcon icon={faLocationDot} className="icon" />
                                                        </div>
                                                        <div className="text-container ml-3">
                                                            <span className="float-justify footer_font">
                                                                <b> BAI Infosolutions Private Limited</b>
                                                                <br />
                                                                6th Floor, Unit No. 603, Global Business Park, Tower B,
                                                                <br />
                                                                Gurugram, Haryana 122002
                                                            </span>
                                                        </div>
                                                    </a>
                                                </li>
                                                <li className="p-1 flex">
                                                    <a className="flex">
                                                        {' '}
                                                        <FontAwesomeIcon icon={faPhone} className="icon footer_font" />
                                                        &nbsp;&nbsp;&nbsp;<span>0124-423-4958</span>
                                                    </a>
                                                </li>
                                                <li className="p-1 ">
                                                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@cotrav.co" target="_blank" className="flex footer_font">
                                                        <FontAwesomeIcon icon={faEnvelope} className="icon" /> &nbsp;&nbsp;&nbsp;<span>info@cotrav.co </span>{' '}
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="text-center test pt-1">
                    {(UserRole1 || UserRole2 || UserRole3 || UserRole4 || UserRole5) && defaultRoute !== '/' && defaultRoute !== '/Escalation_Matrix' && (
                        <>
                            <div className="justify-center flex">
                                <a href={`${customer_care}`} target={`${customer_care != '#' ? '_blank' : '_self'}`} className="p-2 custom-hover">
                                    Customer Care
                                </a>
                                <p className="p-2 pl-2 custom-hover cursor-pointer" onClick={handleOpen}>
                                    Escalation Matrix
                                </p>
                                {/* <a href={`${relationalship_manager}`} target={`${relationalship_manager != '#' ? '_blank' : '_self'}`} className="p-2 pl-2 custom-hover">
                                    Relationship Manager
                                </a> */}
                                <p className="p-2 pl-2 custom-hover cursor-pointer" onClick={() => setModal2(true)}>
                                    Relationship Manager
                                </p>

                                {Host_Name == 'demo' && (
                                    <>
                                        {UserRole1 && (
                                            <a href="/assets/Manuals/Admin.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover ">
                                                User Manual
                                            </a>
                                        )}
                                        {UserRole2 && (
                                            <a href="/assets/Manuals/spoc.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">
                                                User Manual
                                            </a>
                                        )}
                                        {UserRole3 && (
                                            <a href="/assets/Manuals/Approver.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">
                                                User Manual
                                            </a>
                                        )}
                                        {UserRole4 && (
                                            <a href="/assets/Manuals/Approver.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">
                                                User Manual
                                            </a>
                                        )}
                                        {UserRole5 && (
                                            <a href="/assets/Manuals/Employee.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">
                                                User Manual
                                            </a>
                                        )}

                                    </>
                                )}
                                {/* <a href="#" target="blank" className="p-2 pl-2 custom-hover"> Refer & Feedback</a> */}
                            </div>
                            <a href={`${disclaimer}`} target={`${disclaimer != '#' ? '_blank' : '_self'}`} className="p-2 link custom-hover-test">
                                Disclaimer
                            </a>
                            |
                            <a href={`${terms_conditions}`} target={`${terms_conditions != '#' ? '_blank' : '_self'}`} className="p-2 pl-2 link custom-hover-test">
                                Terms And Conditions
                            </a>
                            |
                            <a href={`${privacy_policy}`} target={`${privacy_policy != '#' ? '_blank' : '_self'}`} className="p-2 pl-2 link custom-hover-test">
                                Privacy Policy
                            </a>
                            |
                            <a href={`${faq}`} target={`${faq != '#' ? '_blank' : '_self'}`} className="p-2 pl-2 link custom-hover-test">
                                FAQ
                            </a>
                        </>
                    )}
                </div>
                {!UserRole1 && !UserRole2 && !UserRole3 && !UserRole4 && !UserRole5 && (
                    <div>
                        {Host_Name === 'innovatiview' || Host_Name === 'demoinnovatiview' ? (
                            <div className="dark:text-white-dark text-center">© {new Date().getFullYear()}. Innovatiview India Limited All rights reserved.</div>
                        ) : Host_Name === 'getitrent' ? (
                            <div className="dark:text-white-dark text-center">© {new Date().getFullYear()}. Get It Rent India Limited All rights reserved.</div>
                        ) : (
                            <div className="dark:text-white-dark text-center">© {new Date().getFullYear()}. BAI Infosolution Private Limited All rights reserved.</div>
                        )}
                    </div>
                )}
                {UserRole1 && (
                    <div className="dark:text-white-dark text-center">
                        © {new Date().getFullYear()}. {clientName} All rights reserved.
                    </div>
                )}
                {UserRole2 && (
                    <div className="dark:text-white-dark text-center">
                        © {new Date().getFullYear()}. {clientName} All rights reserved.
                    </div>
                )}
                {UserRole3 && (
                    <div className="dark:text-white-dark text-center">
                        © {new Date().getFullYear()}. {clientName} All rights reserved.
                    </div>
                )}
                {UserRole4 && (
                    <div className="dark:text-white-dark text-center">
                        © {new Date().getFullYear()}. {clientName} All rights reserved.
                    </div>
                )}
                {UserRole5 && (
                    <div className="dark:text-white-dark text-center">
                        © {new Date().getFullYear()}. {clientName} All rights reserved.
                    </div>
                )}
            </div>
        </>
    );
};

export default Footer;
