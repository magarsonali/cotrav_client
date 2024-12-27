import React, { Fragment, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { API_BASE_URL } from '../../API';
import useAuth from '../../UseAuth';
import Swal from 'sweetalert2';

import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
import IconLoader from '../../../components/Icon/IconLoader';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FaStar } from 'react-icons/fa';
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
    taxivaxi_reject_time: string;
    auth_reject_time: string;
    spoc_cancel_date: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    hour_rate: string;
    base_rate: string;
    user_email: string;
    total: string;
    tax_on_room: string;
    taxivaxi_charge: string;
    sub_total: string;
    taxivaxi_tax_charge: string;
    voucher: string;
    invoice_status_str: string;
    reference_no: string;
    booking_date: string;
    auth_accept_time: string;
    room_type_name: string;
    room_type_2_name: string;
    city: string;
    nearby_location: string;
    arrival_datetime: string;
    dep_datetime: string;
    days: string;
    status: string;
    ass_code: string;
    reason_booking: string;
    user_name: string;
    user_contact: string;
    taxivaxi_assign_time: string;
    assigned_room_type: string;
    assigned_hotel: string;
    assigned_hotel_address: string;
    hotel_contact: string;
    voucher_number: string;
    room_occupancy: string;
    taxivaxi_comment: string;
    comment_client: string;
    created: string;
    tr_no: string;
    booking_email: string;
    checkout_acknowledge_mail: string;
    preferred_hotel: string;
    comment_taxivaxi: string;
    request_payment_status: number;
    is_prepaid_booking: number;
    balance_remaining: number;
    auth_reject_reason:string;
    paid_by_taxivaxi: number;
    Feedback_Details: FeedbackDetails[];
}
type FeedbackDetails = {
    id: string;
    booking_id: string;
    user_id: string;
    user_type:string;
    rating: string;
    issue_type: string;
    issue_detail: string;
    comment: string;
    created: string;
    modified: string;
    issue_types: string;
    // feedback_detail: string;
    feedback_comment: string;
    feedback_detail: string
    user_name: string;
    average_rating: string;
}
interface InputState {
    Comment: string;
}
const ActiveUnassignHotelDetail: React.FC = () => {
    useAuth();
    const location = useLocation();
    const { index, id } = location.state || {};
    // console.log(index);
    var paramsId = useParams();
    const [rowData, setRowData] = useState(location.state?.rowData);
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [invoice_id, setinvoice] = useState('');
    const [status, setStatus] = useState('');
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true); // State to track loading
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [reference, setReference] = useState('');
    const [Data, setData] = useState<PackageData>();
    const [userFeedback,setuserfeedback]=useState<FeedbackDetails[]>([])
    const access_token = localStorage.getItem('admin_access_token');
    const has_assessment_codes = localStorage.getItem('admin_has_assessment_codes') == '1';

    const [InputValues, setInputValues] = useState<InputState>({
        Comment: '',
    });
    const [currentBookingIndex, setCurrentBookingIndex] = useState(index);
    const [fetchBookingId, setFetchBookingId] = useState<number | null>(null); // Change to single number
    const [bookingIds, setBookingIds] = useState<number[]>([]); // Explicitly specify type here
    const [Ticket, setTicket] = useState('');
    // const bookingIds = id;
    // console.log(bookingIds);
    useEffect(() => {
        // Fetch data from API
        pendingData();
    }, []);

    const pendingData = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/hotels/getAllAdminHotelBookings`, {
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
                const data = responseData.response;
                const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');
                // console.log(pendingBookings);
                // setBookingIds(pendingBookings);
                if (Array.isArray(pendingBookings)) {
                    const bookingIds = pendingBookings.map((booking: any) => booking.id);
                    setBookingIds(bookingIds); // Update state here
                    // console.log(bookingIds); // Logs the array of booking IDs
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    // console.log(bookingIds);

    const handleNextBooking = () => {
        if (currentBookingIndex < bookingIds.length - 1) {
            const nextIndex = currentBookingIndex + 1;
            setCurrentBookingIndex(nextIndex);
            console.log(currentBookingIndex);
            setFetchBookingId(bookingIds[nextIndex]);
            navigate(`/Admin/Hotel/view/${bookingIds[nextIndex]}`, { state: { rowData } });
        }
    };
    // console.log('bookingid',fetchBookingId);

    const handlePreviousBooking = () => {
        if (currentBookingIndex > 0) {
            const prevIndex = currentBookingIndex - 1;
            setCurrentBookingIndex(prevIndex);
            // console.log(currentBookingIndex);
            setFetchBookingId(bookingIds[prevIndex]);
            navigate(`/Admin/Hotel/view/${bookingIds[prevIndex]}`, { state: { rowData } });
        }
    };
    const renderNavigationButtons = () => {
        const data2 = bookingIds.length-1;
        const data = data2;
        console.log(data);
        const isLastBooking = currentBookingIndex === data;
        // console.log(currentBookingIndex);
        const isFirstBooking = currentBookingIndex == 0;
        // console.log(bookingIds.length);

        return (
            <div className="flex justify-center gap-2">
                {!isFirstBooking && (
                    <div style={{ alignContent: 'center' }} onClick={handlePreviousBooking}>
                        <FontAwesomeIcon icon={faArrowLeft} />
                    </div>
                )}

<button type="submit" className="btn btn-outline-success"  onClick={() => Approve({ reference_no: reference, invoice_id })}>
                    Approve
                </button>
                <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
                    Reject
                </button>

                {!isLastBooking && (
                    <div style={{ alignContent: 'center' }} onClick={handleNextBooking}>
                        <FontAwesomeIcon icon={faArrowRight} />
                    </div>
                )}
            </div>
        );
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true); // Set loading state to true while fetching data
                if (access_token) {
                    const booking_id: any = paramsId.id;

                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('booking_id', booking_id);
                    // console.log(formData.toString());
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
                    // console.log(responseData);
                    const data = responseData.response.BookingDetail;
                    // console.log(data);
                    const ref = data.reference_no;
                    // console.log(ref);
                    setReference(ref);
                    const status = data.invoice_status;
                    const id = data.invoice_id;
                    const Billslip = data.ticket;
                    setTicket(Billslip);
                    setStatus(status);
                    setinvoice(id);

                    const bookings = responseData.response.BookingDetail.People;

                    setData(data);
                    const userfeedback=data.Feedback_details;
                    setuserfeedback(userfeedback);
                    setPassengerData(bookings);
                    setLoading(false); // Set loading state to true while fetching data
                }
            } catch (error) {
                setLoading(false); // Set loading state to true while fetching data
            }
        };

        if (paramsId.id) {
            fetchData();
        }
    }, [paramsId.id]);
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    const Approve = async ({ reference_no, invoice_id }: { reference_no: string; invoice_id: string }) => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoice_id);

                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    // text: 'Are You Sure You Want To Approve This Hotel Booking',
                    html: `<span style="color: green;">Are you sure you want to approve this flight booking?</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/hotels/adminClearHotelInvoice`, {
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
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Accepted',
                            html: `<span style="color: green;">The booking has been successfully accept</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,
                            
                            icon: 'success',
                            customClass: 'sweet-alerts',
                        });
                        // const message = data.response.Message;
                        window.location.reload();

                        // navigate('/Admin/Hotel');
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            // console.error('Error fetching additional data:', error);
        }
    };
    const Reject = async ({ reference_no }: { reference_no: string }) => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                const rejected_by = 'Admin';
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoice_id);
                formData.append('rejected_by', rejected_by);
                formData.append('comment', InputValues.Comment);

                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Reject Booking',
                    html: `<span style="color: red;">Are you sure you want to reject this hotel booking?</span><br/><strong>Booking ID: ${reference_no}</strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/hotels/adminCommentHotelInvoice`, {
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
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Rejected',
                            html: `<span style="color: red;">The booking has been successfully rejected</span><br/><strong>Booking ID: ${reference_no}</strong>`,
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
                        const message = data.response.Message;
                        // window.location.reload();

                        // navigate('/Admin/Hotel', { state: { message } });
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            // console.error('Error fetching additional data:', error);
        }
    };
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
            case 'Assigned and Invoice Created':
                return 'text-green-500'; // green color class
            case 'Active':
            case 'Accepted By Cotrav':
                return 'text-blue-500'; // blue color class
            case 'Pending for Approval':
            case 'Booking Requested':
            case 'Pending for Bucket Approval':
                return 'text-orange-500'; // orange color class
            case 'Rejected By Approver':
            case 'Rejected By Cotrav':
            case 'Cancelled':
            case 'Invoice Cancelled':
            case 'Cancelled By SPOC':
            case 'Booking Cancelled':
                return 'text-red-500'; // red color class
            default:
                return 'text-black'; // default color
        }
    };
    const [isFileAvailable, setIsFileAvailable] = useState(false);

    useEffect(() => {
        //   if (!Ticket) {
        //       setIsFileAvailable(false); // If no duty_slip, mark as not available
        //       // setLoading(false);
        //       return;
        //     }
        // console.log(Ticket)
        // Check if the file is available
        const checkFile = async () => {
            try {
                const response = await fetch(`https://cors-anywhere.herokuapp.com/${Ticket}`, { method: 'HEAD' });
                if (response.ok) {
                    setIsFileAvailable(true); // File exists
                } else {
                    console.error('File not found. Status:', response.status); // Log status if not OK
                    setIsFileAvailable(false); // File does not exist
                }
                // console.log(isFileAvailable);
            } catch (error) {
                setIsFileAvailable(false);
            }
        };

        checkFile();
    }, [Ticket]);
    const handleClear = () => {
        setModal1(false);
        setModal2(false);
        setInputValues({
            //   fromdate: '',
            //   todate: '',
            //   bookingtype: '',
            //   people_id: '',
            //   Assessment_code: '',
            //   Data: '',
            Comment: '',
        });
    };
    const handleNoFeedback = () => {
        Swal.fire({
            // icon: 'info',
            title: 'No Feedback Available',
            text: 'There is no feedback available for this user at the moment.',
            confirmButtonText: 'OK',
            customClass: 'sweet-alerts',
        });
    };
    // Render details using rowData...
    return (
        <div className="panel">
            {status === '2' && renderNavigationButtons()}
            <div className="mb-5">
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(true)}>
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
                                            <div className="flex flex-row items-center w-full gap-4">
                                                <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                    Rejection Reason
                                                </label>
                                                <input
                                                    id="horizontalAssessmentCode"
                                                    type="type"
                                                    placeholder="Enter rejection reason"
                                                    value={InputValues.Comment}
                                                    onChange={(e) => handleInputChange('Comment', e.target.value)}
                                                    className="form-input"
                                                    required
                                                />
                                            </div>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger test2" onClick={() => handleClear()}>
                                                    Close
                                                </button>
                                                <button type="submit" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={() => Reject({ reference_no: reference })}>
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
            <div>
                {Data && (
                    <div className="mb-5">
                        <Transition appear show={modal2} as={Fragment}>
                            <Dialog as="div" open={modal2} onClose={() => setModal2(true)}>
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
                                    <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '100%', margin: 'auto' }}>
                                        <Transition.Child
                                            as={Fragment}
                                            enter="ease-out duration-300"
                                            enterFrom="opacity-0 scale-95"
                                            enterTo="opacity-100 scale-100"
                                            leave="ease-in duration-200"
                                            leaveFrom="opacity-100 scale-100"
                                            leaveTo="opacity-0 scale-95"
                                        >
                                            <Dialog.Panel as="div" className="panel my-8 w-full max-w-2xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                                <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                                    <div className="text-sm font-bold">User Feedback </div>
                                                    <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                        <IconX />
                                                    </button>
                                                </div>
                                                <div className="p-5 space-y-5">
                                                    <div className="overflow-x-auto">
                                                        <table className="table-auto w-full border-collapse border border-gray-300">
                                                            {/* Table Header */}
                                                            <thead>
                                                                <tr className="bg-gray-100">
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">User Type</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">User Name</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">User ID</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Rating</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Issue Type</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Selected Reason</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Remark</th>
                                                                </tr>
                                                            </thead>
                                                            {/* Table Body */}
                                                            <tbody>
                                                                {userFeedback.map((feedback, index) => (
                                                                    <tr key={index} className="hover:bg-gray-50">
                                                                        <td className="border border-gray-300 text-xs px-4 py-2">{feedback.user_type}</td>
                                                                        <td className="border border-gray-300 text-xs px-4 py-2">{feedback.user_name}</td>
                                                                        <td className="border border-gray-300 text-xs px-4 py-2">{feedback.user_id}</td>
                                                                        <td className="border border-gray-300 text-xs px-4 py-2">
                                                                            <div className="flex gap-1 justify-center">
                                                                                {[1, 2, 3, 4, 5].map((starValue) => (
                                                                                    <FaStar
                                                                                        key={starValue}
                                                                                        size={16}
                                                                                        color={starValue <= Number(feedback.rating) ? '#FFD700' : '#C0C0C0'}
                                                                                    />
                                                                                ))}
                                                                            </div>
                                                                        </td>
                                                                        <td className="border border-gray-300 text-xs px-4 py-2">
                                                                            {feedback.rating !== '5' ? feedback.issue_types : 'N/A'}
                                                                        </td>
                                                                        <td className="border border-gray-300 text-xs px-4 py-2">
                                                                            {feedback.rating !== '5' ? feedback.feedback_detail : 'N/A'}
                                                                        </td>
                                                                        <td className="border border-gray-300 text-xs px-4 py-2">{feedback.comment}</td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    {/* Close Button */}

                                                    <div className="mt-8 flex items-center justify-end">
                                                        <button type="button" className="btn btn-danger" onClick={handleClear}>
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
                )}
            </div>
            {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                <div>
                {Data&&(
                <>
                 {Data.arrival_datetime && Data.status && new Date() > new Date(Data.arrival_datetime.toString()) && (
                                <div>
                                    <div className="flex md:items-center md:flex-row flex-col">
                                        <div className="ltr:ml-auto rtl:mr-auto flex gap-2">

                                        {userFeedback.length === 0 ? ( 
                                                <div className="flex" onClick={handleNoFeedback}>
                                              <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2 text-xs">
                                                  User Rating
                                              </label>
                                              {[1, 2, 3, 4, 5].map((starValue) => (
                                                  <FaStar
                                                      key={starValue}
                                                      size={20}
                                                      color={
                                                          starValue <= Number(userFeedback.filter((feedback: any) => feedback.user_id[0]).map((feedback: any) => feedback.average_rating)[0]) // Convert Data.rating to number
                                                              ? '#FFD700'
                                                              : '#C0C0C0'
                                                      }
                                                  />
                                              ))}
                                          </div>

                                            ) : (
                                                <div className="flex" onClick={() => setModal2(true)}>
                                                    <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2 text-xs">
                                                        User Rating
                                                    </label>
                                                    {[1, 2, 3, 4, 5].map((starValue) => (
                                                        <FaStar
                                                            key={starValue}
                                                            size={20}
                                                            color={
                                                                starValue <= Number(userFeedback.filter((feedback: any) => feedback.user_id[0]).map((feedback: any) => feedback.average_rating)[0]) // Convert Data.rating to number
                                                                    ? '#FFD700'
                                                                    : '#C0C0C0'
                                                            }
                                                        />
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                <div className="flex flex-wrap justify-center ">
                    {rowData.status == 'Approved' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                        </tr>

                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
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
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr> */}
                                                      

                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.is_assign == 0
                                                                    ? 'NA'
                                                                    : rowData.checkout_acknowledge_mail
                                                                    ? 'Email Acknowledged'
                                                                    : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                    ? 'Email Sent'
                                                                    : 'Email Not Sent'}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                              {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Pending for Bucket Approval' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                        </tr>

                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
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
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.is_assign == 0
                                                                    ? 'NA'
                                                                    : rowData.checkout_acknowledge_mail
                                                                    ? 'Email Acknowledged'
                                                                    : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                    ? 'Email Sent'
                                                                    : 'Email Not Sent'}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                              {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Pending for Approval' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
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

                                                        
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.is_assign == 0
                                                                    ? 'NA'
                                                                    : rowData.checkout_acknowledge_mail
                                                                    ? 'Email Acknowledged'
                                                                    : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                    ? 'Email Sent'
                                                                    : 'Email Not Sent'}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                 {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Booking Requested' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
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

                                                        
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.is_assign == 0
                                                                    ? 'NA'
                                                                    : rowData.checkout_acknowledge_mail
                                                                    ? 'Email Acknowledged'
                                                                    : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                    ? 'Email Sent'
                                                                    : 'Email Not Sent'}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                 {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Accepted By Cotrav' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        {/* 
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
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
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.is_assign == 0
                                                                    ? 'NA'
                                                                    : rowData.checkout_acknowledge_mail
                                                                    ? 'Email Acknowledged'
                                                                    : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                    ? 'Email Sent'
                                                                    : 'Email Not Sent'}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                
                                                {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Cancelled By SPOC' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.spoc_cancel_reason||'NA'}</td>
                                                        </tr>
                                                        <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.spoc_cancel_date)}</td>
                                                                </tr>
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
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
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.is_assign == 0
                                                                    ? 'NA'
                                                                    : rowData.checkout_acknowledge_mail
                                                                    ? 'Email Acknowledged'
                                                                    : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                    ? 'Email Sent'
                                                                    : 'Email Not Sent'}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                 {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Rejected By Approver' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Rejected Reason</td>
                                                            <td className="mb-5 mr-5">{Data.auth_reject_reason}</td>
                                                        </tr>
                                                        <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.auth_reject_time)}</td>
                                                                </tr>
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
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
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.is_assign == 0
                                                                    ? 'NA'
                                                                    : rowData.checkout_acknowledge_mail
                                                                    ? 'Email Acknowledged'
                                                                    : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                    ? 'Email Sent'
                                                                    : 'Email Not Sent'}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                 {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Assigned' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <p>hI</p>
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        

                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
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
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                 {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data && (
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.tr_no}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                                </td>
                                                            </tr>

                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {rowData.checkout_acknowledge_mail ? (
                                                                        <a
                                                                            href={rowData.checkout_acknowledge_mail}
                                                                            target="_blank"
                                                                            rel="noopener noreferrer"
                                                                            style={{ textDecoration: 'underline', color: 'blue' }}
                                                                        >
                                                                            Click to Open
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                                </td>
                                                            </tr>

                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.auth_accept_time)}</td>
                                                            </tr>
                                                            <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                            {/* <tr>
                                        <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{Data.room_type_2_name}</td>
                                    </tr> */}
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Location</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                            </tr>

                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Preferred Hotel Point</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Check In-date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Check Out-date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                            </tr>
                                                            {/* <tr>
                                                                <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                            </tr> */}
                                                          
                                                            {has_assessment_codes && (
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.ass_code}</td>
                                                                </tr>
                                                            )}
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {rowData.is_assign == 0
                                                                        ? 'NA'
                                                                        : rowData.checkout_acknowledge_mail
                                                                        ? 'Email Acknowledged'
                                                                        : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                        ? 'Email Sent'
                                                                        : 'Email Not Sent'}
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data && (
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Client Comment</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.comment_taxivaxi || 'NA'}</td>
                                                            </tr>
                                                        </tbody>
                                                    )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED HOTEL DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data && (
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell ">Assign Date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_assign_time)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Room Type</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.assigned_room_type}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Hotel Name</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.assigned_hotel}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Hotel Address</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.assigned_hotel_address}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Hotel Contact</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.hotel_contact}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Voucher Number</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.voucher_number}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Room Occupancy</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.room_occupancy}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Payment Status</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {Data.is_prepaid_booking === 1
                                                                        ? 'Payment Completed'
                                                                        : Data.balance_remaining === 0
                                                                        ? 'Payment Completed'
                                                                        : Data.balance_remaining < Data.paid_by_taxivaxi
                                                                        ? 'Partial Payment Done'
                                                                        : new Date(Data.dep_datetime).getTime() > Date.now()
                                                                        ? 'Final check-out date awaited. Payment shall be initiated after that.'
                                                                        : 'Payment Under Process'}
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data && (
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Invoice Date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Room Price</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Tax (On Room Price)</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.tax_on_room}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Management Fees</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_charge}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">GST</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Sub Total</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Vouchar</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {Data.voucher ? (
                                                                        <a href={Data.voucher} target="blank" style={{ color: 'blue' }}>
                                                                            {' '}
                                                                            Click To Open
                                                                        </a>
                                                                    ) : (
                                                                        <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                    )}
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
                            </div>
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data && (
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Spoc Email:</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                            </tr>
                                                        </tbody>
                                                    )}
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                    {rowData.status == 'Booking Cancelled' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_reject_reason}</td>
                                                        </tr>
                                                    
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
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
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr> */}
                                                       
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.is_assign == 0
                                                                    ? 'NA'
                                                                    : rowData.checkout_acknowledge_mail
                                                                    ? 'Email Acknowledged'
                                                                    : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                    ? 'Email Sent'
                                                                    : 'Email Not Sent'}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                 {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Rejected By Cotrav' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_reject_reason}</td>
                                                        </tr>
                                                        <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_reject_time)}</td>
                                                                </tr>
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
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
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr> */}
                                                       
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.is_assign == 0
                                                                    ? 'NA'
                                                                    : rowData.checkout_acknowledge_mail
                                                                    ? 'Email Acknowledged'
                                                                    : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                    ? 'Email Sent'
                                                                    : 'Email Not Sent'}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                 {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                        </div>
                    )}
                    {rowData.status == 'Invoice Cancelled' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                            <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                            {Data.booking_email ? (
                                                                        <a href={Data.booking_email} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'blue' }}>
                                                                           
                                                                            {Data.booking_email}
                                                                        </a>
                                                                    ) : (
                                                                        <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                    )}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.checkout_acknowledge_mail ? (
                                                                    <a
                                                                        href={rowData.checkout_acknowledge_mail}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                    >
                                                                        Click to Open
                                                                    </a>
                                                                ) : (
                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                )}
                                                            </td>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_reject_reason}</td>
                                                        </tr>
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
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
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">No. of Nights</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                                        </tr> */}
                                                       
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason Of Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.is_assign == 0
                                                                    ? 'NA'
                                                                    : rowData.checkout_acknowledge_mail
                                                                    ? 'Email Acknowledged'
                                                                    : rowData.checkout_mail_log && rowData.checkout_mail_log.length > 0
                                                                    ? 'Email Sent'
                                                                    : 'Email Not Sent'}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className=" w-full table-auto table-striped">
                                                    {passengerData.map((passenger, index) => (
                                                        <React.Fragment key={index}>
                                                            <tbody>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                                                        {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no || 'NA'}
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
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                 {Data && 
                                                (<tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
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
                            </div>
                        </div>
                    )}
                    {/* {rowData.invoice_status_str == 'Unbilled' && (
                        <div className="panel">
                            <div className="flex flex-wrap justify-center ">
                                {Data && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {rowData.booking_email ? rowData.booking_email : <span style={{ color: 'red' }}>Email not attached</span>}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {rowData.checkout_acknowledge_mail ? (
                                                                                rowData.checkout_acknowledge_mail
                                                                            ) : (
                                                                                <span style={{ color: 'red' }}>Email not attached</span>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {rowData.room_type_name}
                                                                            <br />
                                                                            {rowData.room_type_2_name}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Location</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Preferred Hotel</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Check-IN Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Check-OUT Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                                    </tr>
                                                                    {has_assessment_codes && (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                            <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                                        </tr>
                                                                    )}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Reason for Booking</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                                        <td className="mb-5 mr-5 table-cell">Email Not Send</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid-rows-3">
                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED HOTEL DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Assign Date | Time</td>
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
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Payment Status</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.request_payment_status}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                                    </tr>
                                                                    {Data && (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell">Spoc Email:</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                        </tr>
                                                                    )}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Spoc Contact Number</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Client Comment</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.comment_client}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_comment}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className=" grid-rows-2">
                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Invoice Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.created)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Room Price</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Tax (On Room Price)</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.tax_on_room}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Management Fees</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_charge}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">GST</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Sub Total</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Vouchar</td>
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
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tr>
                                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )} */}
                    {/* {rowData.invoice_status_str == '' && (
                        <div className="panel">
                            <div className="flex flex-wrap justify-center ">
                                {Data && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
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
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {rowData.booking_email ? rowData.booking_email : <span style={{ color: 'red' }}>Email not attached</span>}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {rowData.checkout_acknowledge_mail ? (
                                                                                rowData.checkout_acknowledge_mail
                                                                            ) : (
                                                                                <span style={{ color: 'red' }}>Email not attached</span>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {rowData.room_type_name}
                                                                            <br />
                                                                            {rowData.room_type_2_name}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Location</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Preferred Hotel</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Check-IN Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Check-OUT Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                                    </tr>
                                                                    {has_assessment_codes && (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                            <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                                        </tr>
                                                                    )}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Reason for Booking</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Checkout Email Status</td>
                                                                        <td className="mb-5 mr-5 table-cell">Email Not Send</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid-rows-3">
                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED HOTEL DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Assign Date | Time</td>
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
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Payment Status</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.request_payment_status}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                                    </tr>
                                                                    {Data && (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell">Spoc Email:</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                        </tr>
                                                                    )}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Spoc Contact Number</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="md:py-6 md:px-8  ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Client Comment</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.comment_client}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_comment}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className=" grid-rows-2">
                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Invoice Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.created)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Room Price</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Tax (On Room Price)</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.tax_on_room}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Management Fees</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_charge}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">GST</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Sub Total</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Vouchar</td>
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
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tr>
                                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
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
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )} */}
                </div>
                </>
                )}
                </div>
            )}
        </div>
    );
};

export default ActiveUnassignHotelDetail;
