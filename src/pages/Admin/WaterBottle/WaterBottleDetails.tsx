import React, { Fragment } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { API_BASE_URL } from '../../API';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';
import useAuth from '../../UseAuth';
import IconLoader from '../../../components/Icon/IconLoader';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faLock } from '@fortawesome/free-solid-svg-icons';
import Swal from 'sweetalert2';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';

interface PackageData {
    reference_no: string;
    assessment_code: string;
    city: string;
    center_code: string;
    center_name: string;
    center_address: string;
    center_pincode: number;
    delivery_date: Date;
    due_delivery_date: Date;
    units_required: number;
    category: number;
    units_per_carton: number;
    no_of_cartons: number;
    units_to_be_delivered: number;
    status: number;
    contact_person_contact: number;
    contact_person_name: string;
    contact_person_email: string;
    taxable_amount: number;
    tax: number;
    vendor_delivery_fee: number;
    sub_total: number;
    voucher: string | undefined;
    per_unit_price: number;
    status_color: string;
    main_status: string;
}

const ActiveUnassignedBusDetails: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Water Bottle'));
    }, [dispatch]);
    const location = useLocation();
    const { index, id } = location.state || {};
    var paramsId = useParams();

    const [Data, setData] = useState<PackageData>();

    const access_token = localStorage.getItem('admin_access_token');
    const [loading, setLoading] = useState(true); // State to track loading

    const { bookingId } = location.state || {};

    const currentRole = localStorage.getItem('currentRole');
    const Admin_id = localStorage.getItem(`${currentRole}_admin_id`);
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        // document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }
    const [referenceno, setreferenceno] = useState('');
    console.log(access_token);
    console.log(paramsId.id);
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const booking_id: any = paramsId.id;

                if (access_token && booking_id) {
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    // formData.append('user_type', user_type);
                    formData.append('booking_id', booking_id);

                    const response = await fetch(`${API_BASE_URL}/water_bottles/viewBooking`, {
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
                    // console.log(responseData);
                    if (responseData.success == '0') {
                        const error = responseData.error;
                        // setApierror(error);
                        // console.log(error);
                    }
                    const data = responseData.response.Booking;
                    // console.log(data);

                    setData(data);

                    // Optionally set other details like status if needed
                    // const status = data.invoice_status;

                    setLoading(false); // Set loading state to false after fetching data
                } else {
                    // Set loading to false if access_token or booking_id is not available
                    setLoading(false);
                }
            } catch (error) {
                // console.error('Error fetching data:', error);
                setLoading(false); // Set loading state to false if there's an error
            }
        };

        // Trigger fetchData when rowData changes, ensuring it's not undefined
        if (paramsId.id || bookingId) {
            fetchData();
        }
    }, [paramsId.id, bookingId, access_token]); // Dependency array ensures useEffect runs when any of these values change

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);

        if (isNaN(date.getTime())) {
            return 'Invalid date'; // Handle invalid date strings
        }

        const dateOptions: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        };

        const timeOptions: Intl.DateTimeFormatOptions = {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true, // 12-hour format with AM/PM
        };

        // Format the date and time
        const formattedDate = date.toLocaleDateString('en-GB', dateOptions).replace(',', '');
        const formattedTime = date.toLocaleTimeString('en-GB', timeOptions);

        // Regex to check if the input string has the correct date and time format
        const dateRegex = /^\d{2}\s\w{3}\s\d{4}$/; // e.g., 09 Aug 2024
        const timeRegex = /^\d{2}:\d{2}\s(?:AM|PM)$/i; // e.g., 12:36 PM
        const dateTimeRegex = /^\d{2}\s\w{3}\s\d{4}\s-\s\d{2}:\d{2}\s(?:AM|PM)$/i; // e.g., 09 Aug 2024 - 12:36 PM

        // Convert the input date string to the expected format
        const inputDate = new Date(dateString);
        const inputFormattedDate = inputDate.toLocaleDateString('en-GB', dateOptions).replace(',', '');
        const inputFormattedTime = inputDate.toLocaleTimeString('en-GB', timeOptions);

        // If the entire string is properly formatted, return it
        if (dateTimeRegex.test(`${inputFormattedDate} - ${inputFormattedTime}`)) {
            return `${inputFormattedDate} | ${inputFormattedTime}`;
        }

        // If only the date part is formatted correctly
        const [datePart, timePart] = dateString.split(' ');

        if (dateRegex.test(formattedDate)) {
            // If time is properly formatted, return the date with the given time
            if (timePart && timeRegex.test(formattedTime)) {
                return `${formattedDate} | ${formattedTime}`;
            } else {
                // Otherwise, return the date with the corrected time
                return `${formattedDate}| ${formattedTime}`;
            }
        }

        // If neither date nor time are in the correct format, return the fully formatted date and time
        return `${formattedDate} | ${formattedTime}`;
    };
    //     const formatDateTime = (dateTimeStr: string) => {
    //         // Split the dateTimeStr into two parts using "::"
    //         const parts = dateTimeStr.split('::');

    //         if (parts.length < 2) {
    //             return ''; // If the string format is incorrect, return an empty string
    //         }

    //         // Helper function to format date in 'DD MMM YYYY'
    //         const formatDate = (dateStr: string) => {
    //             const [year, month, day] = dateStr.split('-');
    //             const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    //             return `${parseInt(day)} ${months[parseInt(month) - 1]} ${year}`; // Return formatted date as 'DD MMM YYYY'
    //         };

    //         // Helper function to format time
    //         const formatTime = (timeStr: string) => {
    //             const [hour, minute] = timeStr.split('');
    //             let formattedHour = parseInt(hour);
    //             let period = 'am';

    //             // Convert to 12-hour format
    //             if (formattedHour >= 12) {
    //                 period = 'pm';
    //                 if (formattedHour > 12) {
    //                     formattedHour -= 12;
    //                 }
    //             } else if (formattedHour === 0) {
    //                 formattedHour = 12;
    //             }

    //             return `${formattedHour}:${minute} ${period}`;
    //         };

    //         // Function to format each date-time part
    //     const formatDateTime = (dateTimeString: string) => {
    //     if (!dateTimeString) return ''; // handle undefined or empty string

    //     const parts = dateTimeString.split(' to '); // or whatever separator you are using
    //     if (parts.length < 2) return dateTimeString; // fallback if not in expected format

    //     const formatDateTimePart = (part: string) => {
    //         if (!part) return '';
    //         const [datePart, timePart] = part.trim().split(' ');
    //         const formattedDate = formatDate(datePart || '');
    //         const formattedTime = formatTime(timePart || '');
    //         return `${formattedDate} | ${formattedTime}`;
    //     };

    //     const formattedStart = formatDateTimePart(parts[0]);
    //     const formattedEnd = formatDateTimePart(parts[1]);

    //     return (
    //         <span>
    //             {formattedEnd} <br />
    //             To <br />
    //             {formattedStart}
    //         </span>
    //     );
    // };

    //         // Format both date-time parts

    //     };

    return (
        <div className="panel">
            {Data && (
                <>
                    <div>
                        {loading ? ( // Display loader if loading state is true
                            <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                                <div className="theme loader mb-4">
                                    <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                                </div>
                            </div>
                        ) : (
                            <div className=" ">
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Center Code</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.center_code}</td>
                                                            </tr>

                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Center Name</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.center_name}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Center Address</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.center_address}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Center Pincode</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.center_pincode}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Scheduled Delivery Date</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.due_delivery_date?.toString())}</td>
                                                            </tr>
                                                            {/* <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr> */}
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Delivery Date</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.due_delivery_date?.toString())}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Ordered Units</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.units_required || 0}</td>
                                                            </tr>

                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Category</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.category || 'NA'}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Units Per Carton</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.units_per_carton || 'NA'}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">No. Of Cartons</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.no_of_cartons || 'NA'}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Units To Be Delivered</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.units_to_be_delivered || 'NA'}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Status</td>
                                                                <td
                                                                    className="mb-5 mr-5 table-cell"
                                                                    style={{
                                                                        backgroundColor: Data.status_color || '#f0f0f0',
                                                                    }}
                                                                >
                                                                    {Data.main_status || 'NA'}
                                                                </td>
                                                            </tr>

                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Spoc Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.contact_person_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Spoc Contact Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.contact_person_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Spoc Contact Number </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.contact_person_contact}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BILLING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">No Of Units</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.units_required || 0}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Per Unit Price</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.per_unit_price}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Total Price</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.taxable_amount}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Tax</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.tax}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Delivery Fees</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.vendor_delivery_fee}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Sub Total</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5">Voucher</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.voucher ? (
                                                                            <a href={Data.voucher} target="_blank" style={{ color: 'blue' }}>
                                                                                Click To Open
                                                                            </a>
                                                                        ) : (
                                                                            <span style={{ color: 'red' }}>Voucher Not Available</span>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default ActiveUnassignedBusDetails;
