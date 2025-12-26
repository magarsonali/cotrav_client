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
interface Passenger {
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;
    seat_no: string;
    bus_budget: string;
    bus_eligibilty: string;
    designation_name: string;
    id: string;
    // Add other properties if needed
}
interface InputState {
    Comment: string;
}
interface Company {
    invoice_status_str: string;
    total: string;
    bus_mgmt_fee: string;
    taxivaxi_tax_charge: string;
    sub_total: string;
    ticket: string;
    status: string;
}
interface PackageData {
    status_auth_taxivaxi: string;
    ticket: string | undefined;
    created: string;
    user_contact: string;
    user_name: string;
    created_type: string;
    preferred_bus: string;
    spoc_cancel_date: string;
    taxivaxi_reject_time: string;
    auth_reject_time: string;
    last_reject_date: string;
    booking_email: string;
    cancellation_charge: string;
    taxi_model_name: string;
    feedback_detail: any;
    issue_types: string;
    taxivaxi_assign_time: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    bus_mgmt_fee: string;
    invoice_status_str: string;
    assign_time: string;
    booking_status: string;
    user_email: string;
    reference_no: string;
    booking_datetime: string;
    bus_type_priority_1: string;
    bus_type_priority_2: string;
    bus_type_priority_3: string;
    auth_accept_time: string;
    pickup_city: string;
    drop_city: string;
    assessment_code: string;
    reason_of_booking: string;
    invoice_created: string;
    bus_type_allocated: string;
    operator_name: string;
    ticket_number: string;
    pnr_number: string;
    operator_contact: string;
    boarding_point_taxivaxi: string;
    pickup_datetime_taxivaxi: string;
    approver1_name: string;
    approver2_name: string;
    approver2_contact: number;
    approver1_contact: number;
    is_assign: number;
    is_invoice: number;
    auth_reject_reason: string;
    rating: string;
    taxivaxi_accept_time: string;
    feedback_comment: string;
    spoc_cancel_reason: string;
    comment_taxivaxi: string;
    employee_cancel_date: string;
    employee_cancel_reason: string;
    comment_client: string;
    taxivaxi_comment: string;
    time_range: string;
    date_of_journey: string;
    boarding_point: string;
    journey_id: string;
}
interface Invoice {
    total: string;
    ticket: string;
    invoice_status_str: string;
}
interface TravelPolicy {
    bus_budget: string;
    bus_eligibilty: string;
    people_name: string;
}
const ActiveUnassignedBusDetails: React.FC = () => {
    useAuth();
    const location = useLocation();
    const { index, id } = location.state || {};
    var paramsId = useParams();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    // const [companyData, setCompanyData] = useState<Company[]>([]);
    const navigate = useNavigate();
    const [Company, setCompany] = useState<Company[]>([]);
    const [Ticket, setTicket] = useState('');
    const [Data, setData] = useState<PackageData>();
    const [InvoiceData, setInvoiceData] = useState<Invoice[]>([]);
    const access_token = localStorage.getItem('approver1_access_token');
    const [loading, setLoading] = useState(true); // State to track loading
    const [loading2, setLoading2] = useState(false);
    const [loading3, setLoading3] = useState(false);
    const has_assessment_codes = localStorage.getItem('approver1_has_assessment_codes') == '1';
    const [modal1, setModal1] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [policydata, setPolicyData] = useState<TravelPolicy[]>([]);
    const [bookingIds, setBookingIds] = useState<number[]>([]);
    const [currentBookingIndex, setCurrentBookingIndex] = useState(index);
    const [fetchBookingId, setFetchBookingId] = useState<number | null>(null);
    const { bookingId } = location.state || {};
    const user_type = localStorage.getItem('userRole');
    const [Apierror, setApierror] = useState('');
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
    // console.log(bookingId);
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true); // Set loading state to true while fetching data

                // Determine the booking_id to use: prefer bookingId, else fall back to rowData.id
                const booking_id: any = paramsId.id;

                // Proceed with API call only if access_token and booking_id are available
                if (access_token && booking_id && user_type) {
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('user_type', user_type);
                    formData.append('booking_id', booking_id);

                    const response = await fetch(`${API_BASE_URL}/bus/viewBusBookingTaxivaxi`, {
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
                    if (responseData.success == '0') {
                        const error = responseData.error;
                        setApierror(error);
                        console.log(error);
                    }
                    const data = responseData.response.BookingDetail;
                    const reference = data.reference_no;
                    setreferenceno(reference);

                    const bookings = responseData.response.BookingDetail.People;
                    const Invoice = responseData.response.BookingDetail.InvoiceDetail;

                    // Update states with response data
                    setData(data);
                    setPassengerData(bookings);
                    setInvoiceData(Invoice);

                    const Company = data.InvoiceDetail || [];
                    const Billslip = Company.ticket;

                    setCompany(Company);
                    setTicket(Billslip);

                    // Optionally set other details like status if needed
                    const status = data.invoice_status;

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
    const formatDateTime = (dateTimeStr: string) => {
        // Split the dateTimeStr into two parts using "::"
        const parts = dateTimeStr.split('::');

        if (parts.length < 2) {
            return ''; // If the string format is incorrect, return an empty string
        }

        // Helper function to format date in 'DD MMM YYYY'
        const formatDate = (dateStr: string) => {
            const [year, month, day] = dateStr.split('-');
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            return `${parseInt(day)} ${months[parseInt(month) - 1]} ${year}`; // Return formatted date as 'DD MMM YYYY'
        };

        // Helper function to format time
        const formatTime = (timeStr: string) => {
            const [hour, minute] = timeStr.split(':');
            let formattedHour = parseInt(hour);
            let period = 'am';

            // Convert to 12-hour format
            if (formattedHour >= 12) {
                period = 'pm';
                if (formattedHour > 12) {
                    formattedHour -= 12;
                }
            } else if (formattedHour === 0) {
                formattedHour = 12;
            }

            return `${formattedHour}:${minute} ${period}`;
        };

        // Function to format each date-time part
        const formatDateTimePart = (part: string) => {
            const [datePart, timePart] = part.trim().split(' ');
            const formattedDate = formatDate(datePart); // Format date
            const formattedTime = formatTime(timePart); // Format time with AM/PM
            return `${formattedDate} |  ${formattedTime}`; // Combine formatted date and time
        };

        // Format both date-time parts
        const formattedStart = formatDateTimePart(parts[0]);
        const formattedEnd = formatDateTimePart(parts[1]);

        return (
            <span>
                {formattedEnd} <br />
                To <br />
                {formattedStart}
            </span>
        ); // Join the two formatted parts with "To", and place the earlier date first
    };

    const Approve = async () => {
        try {
            if (access_token) {
                const id: any = paramsId.id;

                const formData = new URLSearchParams();
                const send_sms = '1';
                const send_email = '1';
                formData.append('access_token', access_token);
                formData.append('booking_id', id);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    // text: 'Are You Sure You Want To Approve Bus Booking',
                    html: `<span style="color: green;">Are you sure you want to approve this bus booking?</span><br/><span style="color:blue;">Booking ID: ${referenceno}</span>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setLoading2(true);
                    const response = await fetch(`${API_BASE_URL}/bus/acceptAuthoneBusBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const data = await response.json();
                    setLoading2(false);
                    if (response.ok && data.success === '1') {
                        window.location.reload();

                        // navigate('/Spoc/Bus');
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            setLoading2(false);
            // console.error('Error fetching additional data:', error);
        }
    };
    const Reject = async () => {
        if (!InputValues.Comment.trim()) {
            Swal.fire({
                // title: 'Error',
                title: 'Rejection reason is required',
                confirmButtonColor: '#d33',
                // icon: 'error',
                customClass: 'sweet-alerts',
            });
            return; // Exit if the comment is empty
        }
        try {
            if (access_token) {
                const id: any = paramsId.id;

                const formData = new URLSearchParams();
                const send_sms = '1';
                const send_email = '1';
                formData.append('access_token', access_token);
                formData.append('booking_id', id);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('reason_cancel', InputValues.Comment);
                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Reject Booking',
                    html: `<span style="color: red;">Are you sure you want to reject this bus booking?</span><br/><strong>Booking ID: ${referenceno}</strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setLoading3(true);
                    const response = await fetch(
                        `${API_BASE_URL}/bus/rejectAuthoneBusBooking 
`,
                        {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        }
                    );

                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const data = await response.json();
                    setLoading3(false);
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Rejected',
                            html: `<span style="color: red;">The booking has been successfully rejected</span><br/><strong>Booking ID: ${referenceno}</strong>`,
                            iconHtml: '<i class="fa fa-check" style="font-size: 2rem; color: red;"></i>', // Custom check icon in red
                            customClass: {
                                popup: 'sweet-alerts',
                                icon: 'no-circle', // Custom class for further styling
                            },
                            didOpen: () => {
                                // This will target the icon container (not the icon itself) if necessary
                                const iconElement = document.querySelector('.swal2-icon.no-circle') as HTMLElement;
                                if (iconElement) {
                                    iconElement.style.borderColor = 'red'; // Set the border color of the icon
                                }
                            },
                        }).then((result) => {
                            if (result.isConfirmed) {
                                window.location.reload(); // Reload the page after the user clicks "OK"
                            }
                        });
                        // window.location.reload();

                        // navigate('/Spoc/Bus');
                    } else {
                        const message = data.error;
                        // setloading3(false);
                        // Handle error or display error message
                        Swal.fire({
                            title: 'Something Went Wrong',
                            text: message,
                            icon: 'error',
                            customClass: 'sweet-alerts',
                        });
                    }
                }
            }
        } catch (error) {
            setLoading3(false);
            // console.error('Error fetching additional data:', error);
        }
    };

    const renderNavigationButtons = () => {
        const data = bookingIds.length - 1;

        const journeyDate = Data?.date_of_journey ? new Date(Data.date_of_journey) : new Date(); // Fallback to current date if undefined
        const currentDate = new Date();

        // console.log(rowData.date_of_journey);
        // Check if the journey date is greater than or equal to the current date
        const isJourneyDateValid = journeyDate >= currentDate;
        return (
            isJourneyDateValid && (
                <div className="flex justify-center gap-2">
                    {Data && (
                        <>
                            {Data.booking_status == 'Pending for Approval' && Data.journey_id == '0' && (
                                <>
                                    <button type="submit" className="btn btn-outline-success" onClick={Approve}>
                                        Approve
                                    </button>
                                    <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
                                        Reject
                                    </button>
                                </>
                            )}
                            {Data.booking_status == 'Approved' && Data.status_auth_taxivaxi == '0' && Data.journey_id == '0' && (
                                <>
                                    <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
                                        Reject
                                    </button>
                                </>
                            )}
                            {/* {Data.booking_status == 'Rejected By Approver' && rowData.status_auth_taxivaxi == '0' &&(
                    <>
                       <button type='submit' className='btn btn-outline-success' onClick={Approve}>
                             Approve
                        </button>
                     </>
                    )} */}
                        </>
                    )}
                </div>
            )
        );
    };
    const [InputValues, setInputValues] = useState<InputState>({
        Comment: '',
    });
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues: any) => ({ ...prevValues, [field]: value }));
    };

    const handleClear = () => {
        setModal1(false);
        setModal3(false);
        setInputValues({
            Comment: '',
        });
    };
    const getStatusClass = (status: any) => {
        switch (status) {
            case 'Approved':
            case 'Assigned':
            case 'Invoice Created':
                return 'text-green-500'; // green color class
            case 'Active':
            case 'Accepted By Vendor':
                return 'text-blue-500'; // blue color class
            case 'Pending for Approval':
            case 'Approved':
            case 'Pending for Approval':
                return 'text-orange-500'; // orange color class
            case 'Rejected By Approver':
            case 'Rejected By Vendor':
            case 'Cancelled':
            case 'Cancelled By SPOC':
            case 'Invoice Cancelled':
            case 'Cancelled By Employee':
            case 'Rejected | Approver':
                return 'text-red-500'; // red color class
            default:
                return 'text-black'; // default color
        }
    };
    const Apierrorpage = () => {
        navigate(`/Approver_1/Bus`);
    };
    const [copied, setcopied] = useState(false);
    const copyToClipboard = () => {
        const employeeNames = passengerData.map((passengerData) => `${passengerData.people_name}(${passengerData.people_cid})`).join(', ');

        let details = `Booking ID :${Data?.reference_no}
        Booking Status : ${Data?.booking_status}
        Pickup City: ${Data?.pickup_city}
        Drop City:${Data?.drop_city}
        Boarding Point: ${Data?.boarding_point}
        Pickup Date | Time: ${formatDate(Data?.date_of_journey || '')}
        Employee Details:  ${employeeNames}`;
        if (Data?.booking_status === 'Assigned') {
            details += `
        Bus Type: ${Data?.bus_type_allocated}
        Ticket Number : ${Data?.ticket_number}
        PNR Number: ${Data?.pnr_number}
        Operator Number:${Data?.operator_contact}

        `;
        }

        if (navigator.clipboard) {
            navigator.clipboard.writeText(details.trim());
            setcopied(true);
            setTimeout(() => {
                setcopied(false);
            }, 2000);
        } else {
            // Fallback method for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = details.trim();
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            setcopied(true);
            setTimeout(() => {
                setcopied(false);
            }, 2000);
            // alert("📋 Booking details copied!");
        }
    };
    useEffect(() => {
        const TravelPolicy = async () => {
            try {
                const formData = new URLSearchParams();
                const id: any = paramsId.id;
                formData.append('booking_id', id);

                const response = await fetch(`${API_BASE_URL}/policies/getBusAllBudgetPolicyByBooking`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                const Data = responseData.response.Policies;
                setPolicyData(Data);
                //   console.log(Data);
            } catch { }
        };
        if (paramsId) {
            TravelPolicy();
        }
    }, [paramsId]);

    return (
        <div className="panel">
            {(loading2 || loading3) && (
                <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className="theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                    <p className="text-md theme-text font-semibold">{loading2 ? 'Approving your booking, please wait...' : 'Rejecting your booking, please wait...'}</p>
                </div>
            )}

            {(Apierror == 'You are not authorized to view or manage this booking.' || Apierror == 'No Result Found') && (
                <div className="p-2">
                    <div>
                        <img src="/assets/images/Access Denied-05.png" alt="File not available" className="w-full h-full" />
                    </div>

                    <div className="flex justify-center">
                        <button className="btn btn-success button_color justify-center" onClick={() => Apierrorpage()}>
                            {' '}
                            GO BACK
                        </button>
                    </div>
                </div>
            )}
            <div className="mb-1">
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
                                            <div className="text-sm font-bold">Reason</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                <IconX />
                                            </button>
                                        </div>

                                        <div className="p-5">
                                            <div className="flex sm:flex-row flex-col">
                                                <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                    Rejection Reason
                                                </label>
                                                <textarea
                                                    id="horizontalAssessmentCode"
                                                    // type="text"
                                                    placeholder="Enter Rejection Reason"
                                                    value={InputValues.Comment}
                                                    onChange={(e) => handleInputChange('Comment', e.target.value)}
                                                    className="textarea"
                                                    required
                                                />
                                            </div>

                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger test2" onClick={() => handleClear()}>
                                                    Close
                                                </button>
                                                <button type="submit" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={() => Reject()}>
                                                    Submit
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

            {Data && (
                <>
                    {renderNavigationButtons()}
                    <div className=" align-right">
                        <div className="ml-6">
                            <button onClick={copyToClipboard} className="btn button_color test2  btn-success">
                                Copy To Clipboard
                            </button>
                            <div className="pl-7">{copied && <span className="text-green-500 text-xs">Copied !</span>}</div>
                        </div>
                    </div>
                    <div>
                        {loading ? ( // Display loader if loading state is true
                            <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                                <div className="theme loader mb-4">
                                    <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                                </div>
                            </div>
                        ) : (
                            <div className=" ">
                                {Data.booking_status == 'Approved' && (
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                )}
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
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {passengerData.map((passenger, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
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
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            {policydata.length > 0 ? (
                                                                <table className="w-full table-auto table-striped">
                                                                    {policydata.map((policy, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_budget || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_eligibilty}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </table>
                                                            ) : (
                                                                <table>
                                                                    <tbody>
                                                                        <tr>
                                                                            <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                                <center>Not covered under any travel policy</center>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Assigned' && Data.is_invoice == 0 && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div>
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
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                ? 'NA'
                                                                                : formatDate(Data.auth_accept_time)}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Ticket</td>
                                                                        {InvoiceData.map((invoice, index) => (
                                                                            <td className="mb-5 mr-5 table-cell title">
                                                                                {invoice.ticket ? (
                                                                                    <a href={invoice.ticket} target="blank" style={{ color: 'blue' }}>
                                                                                        {' '}
                                                                                        Click To Open
                                                                                    </a>
                                                                                ) : (
                                                                                    <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                                )}
                                                                            </td>
                                                                        ))}
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.bus_type_priority_1}
                                                                            <br />
                                                                            {Data.bus_type_priority_2}
                                                                            <br />
                                                                            {Data.bus_type_priority_3}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {(() => {
                                                                                const type = Data.created_type;

                                                                                if (!type || type === 'NA' || type === '') {
                                                                                    return 'NA';
                                                                                }

                                                                                const lowerType = type.toLowerCase();

                                                                                if (lowerType === 'taxivaxi') {
                                                                                    return 'Cotrav (offline)';
                                                                                } else if (lowerType === 'employee') {
                                                                                    return 'Employee (online)';
                                                                                } else if (lowerType === 'spoc') {
                                                                                    return 'Spoc (online)';
                                                                                } else {
                                                                                    return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                    {has_assessment_codes ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                    {Admin_id == '13' ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                        </div>

                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED BUS DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className=" w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assign Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_assign_time)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Bus Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.bus_type_allocated}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Operator Name</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.operator_name}</td>
                                                                    </tr>
                                                                    {/* <tr>
                                                    <td className="mb-5 mr-5 table-cell">Seat Number</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.seat_number}</td>
                                                </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Ticket Number</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.ticket_number}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">PRN Number</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.pnr_number}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Operator Contact</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.operator_contact}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Boarding Point</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.boarding_point_taxivaxi}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Boarding Date </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime_taxivaxi)}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-5 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {InvoiceData.map((invoice, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Ticket Price</td>
                                                                                <td className="mb-5 mr-5 table-cell">{invoice.total}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Status</td>
                                                                                <td className="mb-5 mr-5 table-cell ">{invoice.invoice_status_str}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div> */}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            {policydata.length > 0 ? (
                                                                <table className="w-full table-auto table-striped">
                                                                    {policydata.map((policy, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_budget || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_eligibilty}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </table>
                                                            ) : (
                                                                <table>
                                                                    <tbody>
                                                                        <tr>
                                                                            <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                                <center>Not covered under any travel policy</center>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {passengerData.map((passenger, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Seat Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.seat_no}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className=" w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.comment_taxivaxi || 'NA'}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Cancelled By SPOC' && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell title text-red-500">{Data.spoc_cancel_reason || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.last_reject_date)}</td>
                                                                </tr>
                                                                {/* <tr>
                                             <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                             <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                         </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_bus}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="overflow-x-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            {policydata.length > 0 ? (
                                                                <table className="w-full table-auto table-striped">
                                                                    {policydata.map((policy, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_budget || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_eligibilty}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </table>
                                                            ) : (
                                                                <table>
                                                                    <tbody>
                                                                        <tr>
                                                                            <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                                <center>Not covered under any travel policy</center>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Cancelled By Employee' && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell title text-red-500">{Data.employee_cancel_reason || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.employee_cancel_date)}</td>
                                                                </tr>
                                                                {/* <tr>
                                             <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                             <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                         </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_bus}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="overflow-x-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            {policydata.length > 0 ? (
                                                                <table className="w-full table-auto table-striped">
                                                                    {policydata.map((policy, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_budget || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_eligibilty}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </table>
                                                            ) : (
                                                                <table>
                                                                    <tbody>
                                                                        <tr>
                                                                            <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                                <center>Not covered under any travel policy</center>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Accepted By Vendor' && (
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            {policydata.length > 0 ? (
                                                                <table className="w-full table-auto table-striped">
                                                                    {policydata.map((policy, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_budget || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_eligibilty}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </table>
                                                            ) : (
                                                                <table>
                                                                    <tbody>
                                                                        <tr>
                                                                            <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                                <center>Not covered under any travel policy</center>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Rejected By Vendor' && (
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' ? 'NA' : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell title text-red-500">{Data.taxivaxi_comment}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_reject_time)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                )}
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
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {passengerData.map((passenger, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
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
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            {policydata.length > 0 ? (
                                                                <table className="w-full table-auto table-striped">
                                                                    {policydata.map((policy, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_budget || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_eligibilty}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </table>
                                                            ) : (
                                                                <table>
                                                                    <tbody>
                                                                        <tr>
                                                                            <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                                <center>Not covered under any travel policy</center>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Invoice Cancelled' && (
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Ticket</td>
                                                                    {InvoiceData.map((invoice, index) => (
                                                                        <td className="mb-5 mr-5 table-cell title">
                                                                            {invoice.ticket ? (
                                                                                <a href={invoice.ticket} target="blank" style={{ color: 'blue' }}>
                                                                                    {' '}
                                                                                    Click To Open
                                                                                </a>
                                                                            ) : (
                                                                                <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                            )}
                                                                        </td>
                                                                    ))}
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                )}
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
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {passengerData.map((passenger, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            {policydata.length > 0 ? (
                                                                <table className="w-full table-auto table-striped">
                                                                    {policydata.map((policy, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_budget || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_eligibilty}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </table>
                                                            ) : (
                                                                <table>
                                                                    <tbody>
                                                                        <tr>
                                                                            <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                                <center>Not covered under any travel policy</center>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            {/* <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-5 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {InvoiceData.map((invoice, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Ticket Price</td>
                                                                                <td className="mb-5 mr-5 table-cell">{invoice.total}</td>
                                                                            </tr>
                                                                        

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Ticket</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {Data.ticket ? (
                                                                                        <a href={Data.ticket} target="blank" style={{ color: 'blue' }}>
                                                                                            {' '}
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Status</td>
                                                                                <td className="mb-5 mr-5 table-cell">{invoice.invoice_status_str}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div> */}
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className=" w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.comment_taxivaxi || 'NA'}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Rejected By Approver' && (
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                {/* <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {rowData.auth_accept_time === '0000-00-00 00:00:00' ? 'NA' : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell title text-red-500">{Data.auth_reject_reason}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.auth_reject_time)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                )}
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
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {passengerData.map((passenger, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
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
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            {policydata.length > 0 ? (
                                                                <table className="w-full table-auto table-striped">
                                                                    {policydata.map((policy, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_budget || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_eligibilty}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </table>
                                                            ) : (
                                                                <table>
                                                                    <tbody>
                                                                        <tr>
                                                                            <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                                <center>Not covered under any travel policy</center>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Pending for Approval' && Data.is_invoice == 0 && (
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                ? 'NA'
                                                                                : Data.assessment_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                )}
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
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {passengerData.map((passenger, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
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
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            {policydata.length > 0 ? (
                                                                <table className="w-full table-auto table-striped">
                                                                    {policydata.map((policy, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_budget || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_eligibilty}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </table>
                                                            ) : (
                                                                <table>
                                                                    <tbody>
                                                                        <tr>
                                                                            <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                                <center>Not covered under any travel policy</center>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {Data.is_invoice == 1 && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div>
                                            <div className="grid lg:grid-rows-1">
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                            <div className="  overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                    ? 'NA'
                                                                                    : formatDate(Data.auth_accept_time)}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                            <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Ticket</td>
                                                                            {InvoiceData.map((invoice, index) => (
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {invoice.ticket ? (
                                                                                        <a href={invoice.ticket} target="blank" style={{ color: 'blue' }}>
                                                                                            {' '}
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            ))}
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Bus Prority Requested</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.bus_type_priority_1} <br />
                                                                                {Data.bus_type_priority_2}
                                                                                <br />
                                                                                {Data.bus_type_priority_3}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {(() => {
                                                                                    const type = Data.created_type;

                                                                                    if (!type || type === 'NA' || type === '') {
                                                                                        return 'NA';
                                                                                    }

                                                                                    const lowerType = type.toLowerCase();

                                                                                    if (lowerType === 'taxivaxi') {
                                                                                        return 'Cotrav (offline)';
                                                                                    } else if (lowerType === 'employee') {
                                                                                        return 'Employee (online)';
                                                                                    } else if (lowerType === 'spoc') {
                                                                                        return 'Spoc (online)';
                                                                                    } else {
                                                                                        return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                    }
                                                                                })()}
                                                                            </td>
                                                                        </tr>
                                                                        {has_assessment_codes ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                        ? 'NA'
                                                                                        : Data.assessment_code}
                                                                                </td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                        ? 'NA'
                                                                                        : Data.assessment_code}
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        {Admin_id == '13' ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                            </tr>
                                                                        )}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className=" overflow-x-auto theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                {/* <div className="whitespace-nowrap table-bordered table-striped"> */}
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                                {/* </div> */}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                        </div>
                                        <div className=" lg:grid-rows-3">
                                            {/* <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-5 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {Company.map((CompanyData, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                                            </tr>
                                                                        

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Ticket</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {CompanyData.ticket ? (
                                                                                        <a href={CompanyData.ticket} target="blank" style={{ color: 'blue' }}>
                                                                                            {' '}
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Status</td>
                                                                                <td className="mb-5 mr-5 table-cell">{CompanyData.invoice_status_str}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div> */}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED BUS DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className=" w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assign Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_assign_time)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Bus Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.bus_type_allocated}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Operator Name</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.operator_name}</td>
                                                                    </tr>
                                                                    {/* <tr>
                                                    <td className="mb-5 mr-5 table-cell">Seat Number</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.seat_number}</td>
                                                </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Ticket Number</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.ticket_number}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">PNR Number</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.pnr_number}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Operator Contact</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.operator_contact}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Boarding Point</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.boarding_point_taxivaxi}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Boarding Date </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime_taxivaxi)}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            {policydata.length > 0 ? (
                                                                <table className="w-full table-auto table-striped">
                                                                    {policydata.map((policy, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_budget || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{policy.bus_eligibilty}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </table>
                                                            ) : (
                                                                <table>
                                                                    <tbody>
                                                                        <tr>
                                                                            <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                                <center>Not covered under any travel policy</center>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className=" lg:grid-rows-2">
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Seat Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.seat_no}</td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className=" w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.comment_taxivaxi || 'NA'}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default ActiveUnassignedBusDetails;
