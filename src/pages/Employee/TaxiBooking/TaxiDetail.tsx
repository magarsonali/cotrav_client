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
import { FaStar } from 'react-icons/fa';
import Swal from 'sweetalert2';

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
    booking_date: string;
    pickup_datetime: string;
    city: string;
    status: string;
    booking_status: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    hour_rate: string;
    base_rate: string;
    user_email: string;
    taxi_model_name_o: string;
    approved_date: string;
    taxi_type_name: string;
    reason_booking: string;
    user_name: string;
    user_contact: string;
    assign_date: string;
    driver_contact: string;
    driver_name: string;
    taxi_reg_no: string;
    approver1_name: string;
    approver2_name: string;
    approver2_contact: number;
    approver1_contact: number;
    ass_code: string;
    booking_type: string;
    rating: string;
    issue_type: string;
    feedback_comment: string;
}

const ActiveUnassignedTaxiDetail: React.FC = () => {
    useAuth();
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    // const [companyData, setCompanyData] = useState<Company[]>([]);
    const [Data, setData] = useState<PackageData>();
    const [Package, setPackage] = useState('');
    const [loading, setLoading] = useState(true); // State to track loading
    const access_token = localStorage.getItem('employee_access_token');
    const has_assessment_codes = localStorage.getItem('employee_has_assessment_codes') == '1';
    const has_auth_level = localStorage.getItem('employee_has_auth_level') == '1';
    const Employee_admin_id = localStorage.getItem('employee_admin_id') == '1';
    const employee_id = localStorage.getItem('employee_emp_id');
    const [isuueType, setIssueType] = useState<string>('--Select One--');
    const [rating, setRating] = useState(0); // Track selected rating
    const [Comment, setComment] = useState('');

    const issues = (e: any) => {
        setIssueType(e);
        // console.log(e);
    };
    const handleRatingChange = (e: any) => {
        setRating(e);
        // console.log(e);
    };
    const handlecomment = (e: any) => {
        setComment(e);
    };
    const handlesubmit = async () => {
        try {
            if (!access_token || !employee_id) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Missing Details',
                    text: 'Access token or user ID is missing. Please try again.',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            if (!rating) {
                Swal.fire({
                    title: 'Incomplete Feedback',
                    text: 'Please provide a rating before submitting.',
                    customClass: 'sweet-alerts',
                });
                return;
            }
            if (!Comment) {
                Swal.fire({
                    title: 'Incomplete Feedback',
                    text: 'Please provide a remark before submitting.',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            const booking_id = rowData.id;
            const user_type = 'employee';

            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('booking_id', booking_id);
            formData.append('user_type', user_type);
            formData.append('user_id', employee_id);
            formData.append('rating', rating.toString());
            formData.append('comment', Comment.toString());
            formData.append('issue_type', isuueType.toString());
            console.log(formData.toString());

            const confirmation = await Swal.fire({
                title: 'Submit Feedback?',
                text: 'Do you want to proceed with submitting the feedback form? Once submitted, changes cannot be made.',
                // icon: 'question',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#3085d6',
                confirmButtonText: 'Yes, Submit!',
                customClass: 'sweet-alerts',
            });

            if (!confirmation.isConfirmed) {
                return; // Exit if the user cancels the action
            }

            const response = await fetch(`${API_BASE_URL}/employee/addTaxiFeedbackBooking`, {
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

            if (responseData.success == '1') {
                Swal.fire({
                    title: 'Feedback Submitted',
                    text: 'The feedback has been successfully submitted.',
                    icon: 'success',
                    customClass: 'sweet-alerts',
                }).then((result) => {
                    if (result.isConfirmed) {
                        window.location.reload(); // Reload the page after the user clicks "OK"
                    }
                });
            }
             else {
                Swal.fire({
                    icon: 'error',
                    title: 'Submission Failed',
                    text: responseData.message || 'Something went wrong while submitting feedback.',
                    customClass: 'sweet-alerts',
                });
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'An unexpected error occurred.',
                customClass: 'sweet-alerts',
            });
            // console.error('Error submitting feedback:', error);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true); // Set loading state to true while fetching data
                if (access_token) {
                    // const access_token = '9183df851e2d7d5ee6fe409d287d70d8';
                    const booking_id = rowData.booking_id;
                    //console.log(booking_id);
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('booking_id', booking_id);

                    const response = await fetch(`${API_BASE_URL}/taxis/viewBookingTaxivaxi`, {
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
                    console.log(data);
                    const Packages = data.tour_type_name;
                    setPackage(Packages);
                    const bookings = responseData.response.BookingDetail.People;
                    const Invoice = responseData.response.BookingDetail.InvoiceDetail;
                    // console.log(Invoice);
                    setData(data);
                    setPassengerData(bookings);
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
                return 'text-green-500'; // green color class
            case 'Active':
            case 'Accepted By Cotrav':
                return 'text-blue-500'; // blue color class
            case 'Pending Approval':
            case 'Approved':
            case 'Pending for Approval':
                return 'text-orange-500'; // orange color class
            case 'Rejected By Approver':
            case 'Rejected By Cotrav':
            case 'Cancelled':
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
                <div className="flex flex-wrap justify-center  ">
                    {Data && (
                        <div>
                            {rowData.status == 'Cancelled By TaxiVaxi' && (
                                <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                                </tr>
                                                                {Employee_admin_id && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.approved_date ? formatDate(rowData.approved_date) : 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                                                </tr>

                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.taxi_type_name}</td>
                                                                    </tr>
                                                                )}
                                                                {Package === 'Local' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Package</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                )}

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
                                                                </tr>

                                                                {has_assessment_codes && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.ass_code}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell"> Reason For Booking</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* // <div className=" grid-rows-2"> */}

                                    <div>
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            {Data && (
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Package Name</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Kms Included</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Hours Included</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Extra Km Rate(Rs)</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Extra Hour Rate(Rs)</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Base Rate(Rs)</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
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
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                </tr>
                                                                {Data && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Email</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {has_auth_level && (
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
                                    <div>
                                        {Data && (
                                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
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
                                                                                    {passenger.id_proof_type} | {passenger.id_proof_no}
                                                                                </td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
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
                            {Data.status == null && (
                                <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                                </tr>
                                                                {Employee_admin_id && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.approved_date ? formatDate(rowData.approved_date) : 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                {Data.booking_status == 'Rejected By Approver' ||
                                                                    (Data.booking_status == 'Rejected By Cotrav' && (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{rowData.cancel_reason}</td>
                                                                        </tr>
                                                                    ))}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                                                </tr>

                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                                                    </tr>
                                                                )}
                                                                {Package === 'Local' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Package</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                )}

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                                </tr>
                                                                {/* {Package === 'Outstation' &&( */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                                                </tr>
                                                                {/* )} */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
                                                                </tr>

                                                                {has_assessment_codes && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.ass_code}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell"> Reason For Booking</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* // <div className=" grid-rows-2"> */}

                                    <div>
                                        {/* <div className=" md:py-6 md:px-8 ">
                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                    <table className="w-full table-auto table-striped">
                                        {Data &&(
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Package Name</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Kms Included</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Hours Included</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Extra Km Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Extra Hour Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Base Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                            </tr>
                                        </tbody>
                                        )}
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div> */}
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                </tr>
                                                                {Data && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Email</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {has_auth_level && (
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
                                    <div>
                                        {Data && (
                                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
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
                                                                                    {passenger.id_proof_type} | {passenger.id_proof_no}
                                                                                </td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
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

                            {Data.status == 'Cancelled' && (
                                <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                                </tr>
                                                                {Employee_admin_id && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.approved_date ? formatDate(rowData.approved_date) : 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                {Data.booking_status == 'Rejected By Approver' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.cancel_reason}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                                                </tr>

                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.taxi_type_name}</td>
                                                                    </tr>
                                                                )}
                                                                {Package === 'Local' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Package</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                )}

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                                </tr>
                                                                {/* {Package === 'Outstation' &&( */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                                                </tr>
                                                                {/* )} */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
                                                                </tr>

                                                                {has_assessment_codes && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.ass_code}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell"> Reason For Booking</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* // <div className=" grid-rows-2"> */}

                                    <div>
                                        {/* <div className=" md:py-6 md:px-8 ">
                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                    <table className="w-full table-auto table-striped">
                                        {Data &&(
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Package Name</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Kms Included</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Hours Included</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Extra Km Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Extra Hour Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Base Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                            </tr>
                                        </tbody>
                                        )}
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div> */}
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                </tr>
                                                                {Data && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Email</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {has_auth_level && (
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
                                    <div>
                                        {Data && (
                                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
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
                                                                                    {passenger.id_proof_type} | {passenger.id_proof_no}
                                                                                </td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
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

                            {Data.status == 'Active' && (
                                <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                                </tr>
                                                                {Employee_admin_id && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.approved_date ? formatDate(rowData.approved_date) : 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                                                </tr>

                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.taxi_type_name}</td>
                                                                    </tr>
                                                                )}
                                                                {Package === 'Local' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Package</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                )}

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                                </tr>
                                                                {/* {Package === 'Outstation' &&( */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                                                </tr>
                                                                {/* )} */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
                                                                </tr>

                                                                {has_assessment_codes && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.ass_code}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell"> Reason For Booking</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* // <div className=" grid-rows-2"> */}

                                    <div>
                                        {/* <div className=" md:py-6 md:px-8 ">
                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                    <table className="w-full table-auto table-striped">
                                        {Data &&(
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Package Name</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Kms Included</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Hours Included</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Extra Km Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Extra Hour Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Base Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                            </tr>
                                        </tbody>
                                        )}
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div> */}
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                </tr>
                                                                {Data && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Email</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {has_auth_level && (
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
                                    <div>
                                        {Data && (
                                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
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
                                                                                    {passenger.id_proof_type} | {passenger.id_proof_no}
                                                                                </td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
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

                            {Data.status == 'Assigned' && (
                                <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                                </tr>
                                                                {Employee_admin_id && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.approved_date ? formatDate(rowData.approved_date) : 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                                                </tr>

                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                                                    </tr>
                                                                )}
                                                                {Package === 'Local' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Package</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                )}

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                                </tr>
                                                                {/* {Package === 'Outstation' &&( */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                                                </tr>
                                                                {/* )} */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
                                                                </tr>

                                                                {has_assessment_codes && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.ass_code}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell"> Reason For Booking</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">FEEDBACK</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                {/* Rating Section */}
                                                                {!Data.rating || Data.rating === 'null' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Rating</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            <div className="flex gap-2">
                                                                                {[1, 2, 3, 4, 5].map((starValue) => (
                                                                                    <FaStar
                                                                                        key={starValue}
                                                                                        size={20}
                                                                                        className="cursor-pointer"
                                                                                        color={starValue <= rating ? '#FFD700' : '#C0C0C0'} // Gold for selected, Silver for unselected
                                                                                        onClick={() => handleRatingChange(starValue)} // Update rating on click
                                                                                    />
                                                                                ))}
                                                                            </div>
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Rating</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            <div className="flex gap-2">
                                                                                {[1, 2, 3, 4, 5].map((starValue) => (
                                                                                    <FaStar
                                                                                        key={starValue}
                                                                                        size={20}
                                                                                        color={
                                                                                            starValue <= Number(Data.rating) // Convert Data.rating to number
                                                                                                ? '#FFD700'
                                                                                                : '#C0C0C0'
                                                                                        }
                                                                                    />
                                                                                ))}
                                                                            </div>
                                                                        </td>
                                                                    </tr>
                                                                )}

                                                                {/* Conditionally Show Issue Type */}
                                                                {rating < 5 && (
                                                                    <>
                                                                        {!Data.issue_type || Data.issue_type === 'null' ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Issue Type</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    <select id="ctnSelect1" className="form-select text-white-dark" onChange={(e) => issues(e.target.value)} required>
                                                                                        <option>--Select One--</option>
                                                                                        <option value="Reporting Time">Reporting Time</option>
                                                                                        <option value="Cab Quality">Cab Quality</option>
                                                                                        <option value="Driver Quality">Driver Quality</option>
                                                                                        <option value="Travel Experience">Travel Experience</option>
                                                                                        <option value="Duty Slip Properly Filled">Duty Slip Properly Filled</option>
                                                                                        <option value="Others">Others</option>
                                                                                    </select>
                                                                                </td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Issue Type</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.issue_type}</td>
                                                                            </tr>
                                                                        )}
                                                                    </>
                                                                )}

                                                                {/* Comment Section */}
                                                                {!Data.feedback_comment || Data.feedback_comment === 'null' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Comment</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            <textarea
                                                                                id="horizontalPassword"
                                                                                placeholder="remark"
                                                                                className="textarea"
                                                                                onChange={(e) => handlecomment(e.target.value)}
                                                                            />
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Feedback Comment</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.feedback_comment}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>

                                                        {/* Submit Button */}
                                                        {((!Data.issue_type || Data.issue_type === 'null') && rating < 5) ||
                                                        !Data.feedback_comment ||
                                                        Data.feedback_comment === 'null' ||
                                                        !Data.rating ||
                                                        Data.rating === 'null' ? (
                                                            <div className="button-center item-center">
                                                                <button type="button" className="btn btn-primary mt-2" onClick={handlesubmit}>
                                                                    Submit Feedback
                                                                </button>
                                                            </div>
                                                        ) : null}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* // <div className=" grid-rows-2"> */}

                                    <div>
                                        {/* <div className=" md:py-6 md:px-8 ">
                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                <div className="py-7 px-6 cards-top-border">
                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                        <table className="w-full table-auto table-striped">
                                            {Data &&(
                                            <tbody>
                                                <tr>
                                                    <td className="mb-5 mr-5 table-cell">Package Name</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5 table-cell">Kms Included</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5 table-cell">Hours Included</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5 table-cell">Extra Km Rate(Rs)</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5 table-cell">Extra Hour Rate(Rs)</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5 table-cell">Base Rate(Rs)</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                                </tr>
                                            </tbody>
                                            )}
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                </tr>
                                                                {Data && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Email</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {has_auth_level && (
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
                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED VEHICLE DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Assign Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.assign_date)}</td>
                                                                </tr>
                                                                {Data && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Model Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name_o}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Registration Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.taxi_reg_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Driver Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.driver_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Driver Mobile </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.driver_contact}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        {Data && (
                                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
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
                                                                                    {passenger.id_proof_type} | {passenger.id_proof_no}
                                                                                </td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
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
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ActiveUnassignedTaxiDetail;
