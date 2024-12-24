import React, { Fragment } from 'react';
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
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';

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
    user_cancel_date: string;
    user_id: boolean;
    feedback_detail: string;
    issue_types: string;
    spoc_cancel_reason: string;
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
    cancel_reason: string;
    rejected_date: string;
    Feedback_Details: FeedbackDetails[];
}
type FeedbackType = {
    id: string;
    type: string;
};
type FeedbackDetails = {
    id: string;
    booking_id: string;
    user_id: string;
    rating: string;
    issue_type: string;
    issue_detail: string;
    comment: string;
    created: string;
    modified: string;
    issue_types: string;
    // feedback_detail: string;
    feedback_comment: string;
    feedback_detail: string;
    user_name: string;
    average_rating: string;
};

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
    const emp_id = localStorage.getItem('employee_emp_id');
    // const [employee_id, setemployee_id] = useState('');
    const [reference, setReference] = useState('');
    const [booking_ids, setbooking_id] = useState('');
    const [feedbackTypes, setFeedbackTypes] = useState<FeedbackType[]>([]);
    const [feedbackDetails, setFeedbackDetails] = useState<FeedbackDetails[]>([]);
    const [selectedFeedback, setSelectedFeedback] = useState<string | null>(null);
    const [selectedFeedbackDetails, setSelectedFeedbackDetails] = useState<string | null>(null);
    const [isuueType, setIssueType] = useState<string>('--Select One--');
    const [modal1, setModal1] = useState(false);
    const [rating, setRating] = useState(0); // Track selected rating
    const [Comment, setComment] = useState('');
    const [userFeedback, setuserfeedback] = useState<FeedbackDetails[]>([]);
    console.log(emp_id);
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
                    const ref = data.reference_no;
                    setReference(ref);
                    setbooking_id(data.id);
                    // console.log(data);
                    const data2 = data.Feedback_type; // Feedback types array
                    setFeedbackTypes(data2);
                    // console.log(data2)
                    const userfeedback = responseData.response.BookingDetail.Feedback_details;
                    setuserfeedback(userfeedback);
                    // console.log(userFeedback)
                    const Packages = data.tour_type_name;
                    setPackage(Packages);
                    const bookings = responseData.response.BookingDetail.People;
                    const Invoice = responseData.response.BookingDetail.InvoiceDetail;
                    // console.log(Invoice);
                    // const employeeID = data.People[0].id;
                    // setemployee_id(employeeID);
                    // console.log(employeeID);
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

    //FEEDBACK

    const handlesubmit = async () => {
        try {
            if (!access_token || !emp_id) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Missing Details',
                    text: 'Access token or user ID is missing. Please try again.',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            // Check if rating is not provided
            if (!rating) {
                Swal.fire({
                    title: 'Incomplete Feedback',
                    text: 'Please provide a rating before submitting.',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            // If the rating is less than 5, validate issueType
            if (rating < 5 && (!selectedFeedback || selectedFeedback === '--Select One--')) {
                Swal.fire({
                    title: 'Incomplete Feedback',
                    text: 'Please select the issue type before submitting',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            // Validate comment
            if (!Comment) {
                Swal.fire({
                    title: 'Incomplete Feedback',
                    text: 'Please provide a comment before submitting.',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            const booking_id = booking_ids;
            //    console.log(booking_id);
            const user_type = 'employee';

            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('booking_id', booking_id);
            formData.append('user_type', user_type);
            formData.append('user_id', emp_id);
            formData.append('issue_detail', selectedFeedbackDetails?.toString() ?? 'null');
            formData.append('issue_type', selectedFeedback?.toString() ?? '');

            formData.append('rating', rating.toString());
            formData.append('comment', Comment.toString());

            //    console.log(formData.toString());

            const confirmation = await Swal.fire({
                title: 'Submit Feedback?',
                text: 'Do you want to proceed with submitting the feedback form? Once submitted, changes cannot be made.',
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
            console.log(responseData);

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
            } else {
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
            console.error('Error submitting feedback:', error);
        }
    };
    useEffect(() => {
        const timer = setTimeout(() => {
            if (selectedFeedback && access_token) {
                const sendFeedbackToAPI = async () => {
                    try {
                        const formData = new URLSearchParams();
                        formData.append('access_token', access_token);
                        formData.append('type_id', selectedFeedback);

                        const response = await fetch(`${API_BASE_URL}/getFeedbackDetails`, {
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
                        const feedback = responseData.result;
                        setFeedbackDetails(feedback);
                        console.log(feedbackDetails);
                        // console.log('Feedback submitted successfully:', responseData);
                    } catch (error) {
                        console.error('Error submitting feedback:', error);
                    }
                };

                sendFeedbackToAPI();
            }
        }, 500); // Delay by 500ms

        return () => clearTimeout(timer); // Cleanup the timer
    }, [selectedFeedback]);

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

    const handleClear = async () => {
        setModal1(false);
    };

    return (
        <div>
            {Data && (
                <>
                    <div className="mb-5">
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
                                    <div className="flex min-h-screen items-start justify-center px-4" style={{ width: '30%', margin: 'auto' }}>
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
                                                    <div className="text-sm font-bold">Feedback Form</div>
                                                    <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                        <IconX />
                                                    </button>
                                                </div>

                                                <div className="p-5 space-y-5 ">
                                                    {/* Rating */}

                                                    <div>
                                                        <table className="table-auto w-full">
                                                            <tbody className="table_border">
                                                                <tr>
                                                                    <td className="text-sm">Rating</td>
                                                                    <td className="text-xs">
                                                                        {userFeedback.every((feedback) => feedback.user_id !== emp_id) || userFeedback.length === 0 ? (
                                                                            <div className="flex gap-4">
                                                                                {[1, 2, 3, 4, 5].map((starValue) => (
                                                                                    <FaStar
                                                                                        key={starValue}
                                                                                        size={23}
                                                                                        className="cursor-pointer"
                                                                                        color={starValue <= rating ? '#FFD700' : '#C0C0C0'}
                                                                                        onClick={() => handleRatingChange(starValue)}
                                                                                    />
                                                                                ))}
                                                                            </div>
                                                                        ) : (
                                                                            userFeedback
                                                                                .filter((feedback: any) => feedback.user_id === emp_id)
                                                                                .map((feedback: any) => (
                                                                                    <div key={feedback.user_id} className="flex gap-3">
                                                                                        {[1, 2, 3, 4, 5].map((starValue) => (
                                                                                            <FaStar key={starValue} size={23} color={starValue <= feedback.rating ? '#FFD700' : '#C0C0C0'} />
                                                                                        ))}
                                                                                    </div>
                                                                                ))
                                                                        )}
                                                                    </td>
                                                                </tr>

                                                                {rating < 5 && Data.rating !== '5' && (
                                                                    <tr>
                                                                        <td className="text-sm">Issue Type</td>
                                                                        <td className="text-xs">
                                                                            {userFeedback.every((feedback) => feedback.user_id !== emp_id) || userFeedback.length === 0 ? (
                                                                                <select id="ctnSelect1" className="form-select text-white-dark" onChange={(e) => setSelectedFeedback(e.target.value)}>
                                                                                    <option value="">--Select One--</option>
                                                                                    {feedbackTypes.map((feedback, index) => (
                                                                                        <option key={index} value={feedback.id}>
                                                                                            {feedback.type}
                                                                                        </option>
                                                                                    ))}
                                                                                </select>
                                                                            ) : (
                                                                                userFeedback
                                                                                    .filter((feedback: any) => feedback.user_id === emp_id)
                                                                                    .map((feedback: any) => (
                                                                                        <div key={feedback.user_id} className="text-xs">
                                                                                            {feedback.issue_types || 'NA'}
                                                                                        </div>
                                                                                    ))
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {rating < 5 && Data.rating !== '5' && (
                                                                    <tr>
                                                                        <td className="text-sm">selected Reason</td>
                                                                        <td className="text-xs">
                                                                            {userFeedback.every((feedback) => feedback.user_id !== emp_id) || userFeedback.length === 0 ? (
                                                                                <select
                                                                                    id="ctnSelect2"
                                                                                    className="form-select text-white-dark"
                                                                                    onChange={(e) => setSelectedFeedbackDetails(e.target.value)}
                                                                                >
                                                                                    <option value="">--Select One--</option>
                                                                                    {feedbackDetails.map((detail, index) => (
                                                                                        <option key={index} value={detail.id}>
                                                                                            {detail.feedback_detail}
                                                                                        </option>
                                                                                    ))}
                                                                                </select>
                                                                            ) : (
                                                                                userFeedback
                                                                                    .filter((feedback: any) => feedback.user_id === emp_id)
                                                                                    .map((feedback: any) => (
                                                                                        <div key={feedback.user_id} className="text-xs">
                                                                                            {feedback.feedback_detail || 'NA'}
                                                                                        </div>
                                                                                    ))
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="text-sm">Remark</td>
                                                                    <td className="text-xs">
                                                                        {userFeedback.every((feedback) => feedback.user_id !== emp_id) || userFeedback.length === 0 ? (
                                                                            <textarea
                                                                                id="comment"
                                                                                placeholder="Enter your remark"
                                                                                className="textarea"
                                                                                onChange={(e) => handlecomment(e.target.value)}
                                                                            />
                                                                        ) : (
                                                                            userFeedback
                                                                                .filter((feedback: any) => feedback.user_id === emp_id)
                                                                                .map((feedback: any) => (
                                                                                    <div key={feedback.user_id} className="text-xs">
                                                                                        {feedback.comment}
                                                                                    </div>
                                                                                ))
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>

                                                        {userFeedback.every((feedback) => feedback.user_id !== emp_id) && (
                                                            <div className="mt-8 flex items-center justify-end">
                                                                <button type="button" className="btn btn-danger" onClick={() => handleClear()}>
                                                                    Close
                                                                </button>
                                                                <button type="submit" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={handlesubmit}>
                                                                    Submit
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                    {/* ))}  */}
                                                </div>

                                                {/* Submit and Close Buttons */}
                                            </Dialog.Panel>
                                        </Transition.Child>
                                    </div>
                                </div>
                            </Dialog>
                        </Transition>
                    </div>
                    <div className="flex">
                        {loading ? ( // Display loader if loading state is true
                            <div className="loader custom-loader item-center justify-center">
                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                            </div>
                        ) : (
                            <div>
                                {Data.pickup_datetime && Data.booking_status == 'Assigned' && new Date() > new Date(Data.pickup_datetime.toString()) && (
                                    <div>
                                        <div className="flex md:items-center md:flex-row flex-col">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* Check if rating is null or not, and display feedback button if necessary */}
                                                {userFeedback.every((feedback) => feedback.user_id !== emp_id) || userFeedback.length === 0 ? (
                                                    <button className="btn button_color btn-success test2" onClick={() => setModal1(true)}>
                                                        Share Your Feedback
                                                    </button>
                                                ) : (
                                                    <div className="flex" onClick={() => setModal1(true)}>
                                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2 text-xs">
                                                            User Rating
                                                        </label>
                                                        {[1, 2, 3, 4, 5].map((starValue) => (
                                                            <FaStar
                                                                key={starValue}
                                                                size={15}
                                                                color={
                                                                    starValue <= Number(userFeedback.filter((feedback: any) => feedback.user_id === emp_id).map((feedback: any) => feedback.rating)[0])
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
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location || 'NA'}</td>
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
                                                                                                    {passenger.id_proof_type || 'NA'} | {passenger.id_proof_no || 'NA'}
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
                                                                                {Data.booking_status=='Cancelled By SPOC'&& (
                                                                    <><tr>
                                                                    <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.spoc_cancel_reason}</td>
                                                                </tr><tr>
                                                                        <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.user_cancel_date)}</td>
                                                                    </tr></>
                                                                    )}
                                                                                {Data.booking_status == 'Rejected By Approver' && (
                                                                                    <>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.cancel_reason}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.rejected_date)}</td>
                                                                                        </tr>
                                                                                    </>
                                                                                )}
                                                                                {Data.booking_status == 'Rejected By Cotrav' && (
                                                                                    <><tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.cancel_reason}</td>
                                                                                </tr><tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.rejected_date)}</td>
                                                                                    </tr></>
                                                                                )}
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
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location || 'NA'}</td>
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
                                                                                                    {passenger.id_proof_type || 'NA'} | {passenger.id_proof_no || 'NA'}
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
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location || 'NA'}</td>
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
                                                                                                    {passenger.id_proof_type || 'NA'} | {passenger.id_proof_no || 'NA'}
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
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location || 'NA'}</td>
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
                                                                                                    {passenger.id_proof_type || 'NA'} | {passenger.id_proof_no || 'NA'}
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
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location || 'NA'}</td>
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
                                                                                                    {passenger.id_proof_type || 'NA'} | {passenger.id_proof_no || 'NA'}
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
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default ActiveUnassignedTaxiDetail;
