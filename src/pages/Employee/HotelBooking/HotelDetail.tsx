import React from 'react';
import { useLocation } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { API_BASE_URL } from '../../API';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';
import useAuth from '../../UseAuth';
import IconLoader from '../../../components/Icon/IconLoader';
interface Passenger {
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;

    // Add other properties if needed
}

interface PackageData {
    taxivaxi_comment: string;
    booking_status: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    hour_rate: string;
    room_type_2_name: string;
    base_rate: string;
    user_email: string;
    total: string;
    tax_on_room: string;
    taxivaxi_charge: string;
    sub_total: string;
    invoice_status_str: string;
    taxivaxi_tax_charge: string;
    voucher: string;
    approver1_name: string;
    approver2_name: string;
    approver2_contact: number;
    approver1_contact: number;
    auth_reject_reason:string;
}
interface Invoice {
    total: string;
    ticket: string;
    invoice_status_str: string;
}

const ActiveUnassignedHotelDetail: React.FC = () => {
    useAuth();
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    // const [companyData, setCompanyData] = useState<Company[]>([]);
    const [Data, setData] = useState<PackageData>();
    const [loading, setLoading] = useState(true); // State to track loading
    const access_token = localStorage.getItem('employee_access_token');
    const [InvoiceData, setInvoiceData] = useState<Invoice[]>([]);
    const has_assessment_codes = localStorage.getItem('employee_has_assessment_codes') == '1';
    const has_auth_level = localStorage.getItem('employee_has_auth_level') == '1';
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true); // Set loading state to true while fetching data
                if (access_token) {
                    // const access_token = '9183df851e2d7d5ee6fe409d287d70d8';
                    const booking_id = rowData.id;
                    //console.log(booking_id);
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('booking_id', booking_id);

                    const response = await fetch(`${API_BASE_URL}/hotels/viewHotelBooking`, {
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
                    const data = responseData.response.BookingDetail;
                    // console.log(data);
                    const bookings = responseData.response.BookingDetail.People;
                    const Invoice = responseData.response.BookingDetail.InvoiceDetail;
                    // console.log(Invoice);
                    setData(data);
                    setInvoiceData(Invoice);
                    setPassengerData(bookings);
                    // console.log(passengerData);
                    setLoading(false); // Set loading state to true while fetching data
                }
            } catch (error) {
                // console.error('Error fetching data:', error);
                setLoading(false); // Set loading state to true while fetching data
            }
        };

        if (rowData) {
            fetchData();
        }
    }, [rowData]);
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
    const getStatusClass = (status: any) => {
        switch (status) {
            case 'Approved':
            case 'Assigned':
            case 'Invoice Created':
            case 'Assigned and Invoice Created':
                return 'text-green-500'; // green color class
            case 'Active':
            case 'Accepted By TaxiVaxi':
                return 'text-blue-500'; // blue color class
            case 'Pending Approval':
            case 'Pending for Bucket Approval':
            case 'Pending for Approval':
                case 'Booking Requested':
                return 'text-orange-500'; // orange color class
            case 'Rejected By Approver':
            case 'Rejected By TaxiVaxi':
            case 'Booking Cancelled':
            case 'Cancelled By SPOC':
            case 'Rejected | Approver':
                return 'text-red-500'; // red color class
            default:
                return 'text-black'; // default color
        }
    };
    return (
        <div className="panel">
            {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                <div className="flex flex-wrap justify-center ">
                    {rowData.status == 'Approved' && (
                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                {Data && (
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell"> {rowData.auth_accept_time === '0000-00-00 00:00:00' ||'null'? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr>
                                                        
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && (
                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {/* {rowData.status_company == 'Approved' && (
                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                {Data && (
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell"> {rowData.auth_accept_time === '0000-00-00 00:00:00' ||'null'? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && (
                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )} */}
                      {rowData.status == 'Booking Requested' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                {Data && (
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.auth_accept_time === '0000-00-00 00:00:00' || rowData.auth_accept_time === null ? 'NA' : formatDate(rowData.auth_accept_time)}
                                                            </td>
                                                        </tr>

                                                        {/* <tr>
                                        <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{Data.room_type_2_name}</td>
                                    </tr> */}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr>
                                                        
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && Data && (
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {Data.approver1_name}( {Data.approver1_contact})
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {Data.approver2_name}( {Data.approver2_contact})
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Pending for Approval' && (
                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                {Data && (
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell"> {rowData.auth_accept_time === '0000-00-00 00:00:00' ||'null'? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr>
                                                     
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && (
                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Accepted By TaxiVaxi' && (
                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                {Data && (
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell"> {rowData.auth_accept_time === '0000-00-00 00:00:00' ||'null'? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr>
                                                       
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && (
                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Cancelled By SPOC' && (
                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                {Data && (
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell"> {rowData.auth_accept_time === '0000-00-00 00:00:00' ||'null'? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr>
                                                       
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && (
                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Rejected By Approver' && (
                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                {Data && (
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell"> {rowData.auth_accept_time === '0000-00-00 00:00:00' ||'null'? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Rejected Reason</td>
                                                            <td className="mb-5 mr-5">{Data.auth_reject_reason}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr>
                                                       
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && (
                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Assigned' && (
                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                {Data && (
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell"> {rowData.auth_accept_time === '0000-00-00 00:00:00' ||'null'? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr>
                                                      
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED HOTEL DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell ">Assign Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.taxivaxi_assign_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assigned_room_type}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Hotel Name</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assigned_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Hotel Address</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assigned_hotel_address}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Hotel Contact</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.hotel_contact}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Voucher Number</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.voucher_number}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Occupancy</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.room_occupancy}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && (
                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Assigned and Invoice Created' && (
                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data && (
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell"> {rowData.auth_accept_time === '0000-00-00 00:00:00' ||'null'? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {rowData.room_type_name}
                                                                    <br />
                                                                    {Data.room_type_2_name}
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Location</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                            </tr>

                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                            </tr>
                                                         
                                                            {has_assessment_codes && (
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                                </tr>
                                                            )}
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                            </tr>
                                                        </tbody>
                                                    )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && (
                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED HOTEL DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell ">Assign Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.taxivaxi_assign_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assigned_room_type}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Hotel Name</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assigned_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Hotel Address</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assigned_hotel_address}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Hotel Contact</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.hotel_contact}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Voucher Number</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.voucher_number}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Occupancy</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.room_occupancy}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-5 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data && (
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Invoice Date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.created)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Ticket Price</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                            </tr>

                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Ticket</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    <a href={Data.voucher} target="blank" style={{ color: 'blue' }}>
                                                                        {' '}
                                                                        Click To Open
                                                                    </a>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Invoice Status</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                            </tr>
                                                        </tbody>
                                                    )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Company Comment</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.comment_client}</td>
                                                        </tr>
                                                        {Data && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_comment}</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Rejected By TaxiVaxi' && (
                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                {Data && (
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell"> {rowData.auth_accept_time === '0000-00-00 00:00:00' ||'null'? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_reject_reason}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr>
                                                       
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && (
                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Booking Cancelled' && (
                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                {Data && (
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell"> {rowData.auth_accept_time === '0000-00-00 00:00:00' ||'null'? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_reject_reason}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr>
                                                       
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Passenger {index + 1}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </React.Fragment>
                                                    ))}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                        </tr>
                                    </tbody>
                                )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {has_auth_level && (
                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ActiveUnassignedHotelDetail;
