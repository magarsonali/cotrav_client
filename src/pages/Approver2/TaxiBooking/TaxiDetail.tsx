import { right } from '@popperjs/core';
import React, { Fragment, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import useAuth from '../../UseAuth';
import IconLoader from '../../../components/Icon/IconLoader';
import IconShare from '../../../components/Icon/IconShare';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
interface InputState {
    comment: string;
    issue_type: string;
    rating: string;
    Comment: string;
}
interface Passenger {
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;
    desigantion: string;
    quota_name: string;
    taxi_city_names: string;
    // Add other properties if needed
}
interface PackageData {
    days: string;
    user_cancel_date: string;
    spoc_cancel_reason: string;
    tour_type_name: string;
    booking_status: string;
    extra_hours_charge: string;
    duty_slip: string | undefined;
    bill_created: string;
    invoice_status_str: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    hour_rate: string;
    base_rate: string;
    start_km: string;
    end_km: string;
    extra_kms: string;
    kms_done: string;
    pickup_time: string;
    drop_time: string;
    hours_done: string;
    extra_hours: string;
    pickup_date: string;
    drop_date: string;
    extra_kms_charge: string;
    driver: string;
    status_auth_taxivaxi: string;
    booking_email: string;
    extras: string;
    tour_type: string;
    created_type: string;
    taxivaxi_comment: string;
    booking_type: string;
    is_invoice: string | number;
    tax: string;
    total: string;
    employee_cancel_date: string;
    employee_cancel_reason: string;
    taxi_mgmt_fee: string;
    taxivaxi_tax_charge: string;
    sub_total: string;
    taxi_model_name_o: string;
    user_email: string;
    city: string;
    reference_no: string;
    booking_date: string;
    approved_date: string;
    taxi_type_name: string;
    pickup_location: string;
    drop_location: string;
    pickup_datetime: string;
    ass_code: string;
    reason_booking: string;
    invoice_created: string;
    bill_reference_no: string;
    user_name: string;
    user_contact: string;
    assign_date: string;
    taxi_reg_no: string;
    driver_name: string;
    driver_contact: string;
    comment_client: string;
    comment_taxivaxi: string;
    status: string;
    cancel_reason: string;
    rejected_date: string;
}
interface TravelPolicy {
    people_name: string;
    taxi_budget: string;
    taxi_eligibility_tier: string;
    taxi_city_names: string;
}

const Detail: React.FC = () => {
    useAuth();
    const location = useLocation();
    const ParamsId = useParams();
    const navigate = useNavigate();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const [policydata, setPolicyData] = useState<TravelPolicy[]>([]);
    const access_token = localStorage.getItem('approver2_access_token');
    const has_assessment_codes = localStorage.getItem('approver2_has_assessment_codes') == '1';
    const [isuueType, setIssueType] = useState([]);
    const [loading, setloading] = useState(true);
    const [loading2, setloading2] = useState(false);
    const [loading3, setloading3] = useState(false); // State to track loading
    const [rating, setRating] = useState(null);
    const [status, setStatus] = useState('');
    const [Package, setPackage] = useState('');
    const [Comment, setComment] = useState('');
    const user_type = localStorage.getItem('userRole');
    const [PickupDate, setPickupDate] = useState('');
    const [Apierror, setApierror] = useState('');
    const [referenceno, setreferenceno] = useState('');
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
                setloading(true); // Set loading state to true while fetching data

                if (access_token && user_type) {
                    // const access_token = '9183df851e2d7d5ee6fe409d287d70d8';
                    const booking_id: any = ParamsId.id;
                    //console.log(booking_id);
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('booking_id', booking_id);
                    formData.append('user_type', user_type);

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
                    if (responseData.success == '0') {
                        const error = responseData.error;
                        setApierror(error);
                        console.log(error);
                    }
                    // console.log(responseData);
                    const data = responseData.response.BookingDetail;
                    const reference = data.reference_no;
                    setreferenceno(reference);
                    const Pickup = data.pickup_datetime;
                    setPickupDate(Pickup);
                    const packages = data.tour_type_name;
                    setPackage(packages);
                    const bookings = responseData.response.BookingDetail.People;
                    const status = data.invoice_status;
                    setData(data);
                    setStatus(status);
                    setPassengerData(bookings);
                    setloading(false); // Set loading state to true while fetching data
                }
            } catch (error) {
                // console.error('Error fetching data:', error);
                setloading(false); // Set loading state to true while fetching data
            }
        };

        if (ParamsId.id) {
            fetchData();
        }
    }, [ParamsId.id]);
    const handlesubmit = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8';
                const booking_id = rowData.id;
                const user_type = 'spoc';
                //console.log(booking_id);
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', booking_id);
                formData.append('user_type', user_type);
                formData.append('comment', Comment.toString());
                formData.append('issue_type', isuueType.toString());

                const confirmation = await Swal.fire({
                    title: 'Confirm To Submit',
                    text: 'Are you sure you want to submit the feedback form',

                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                });
                // console.log(formData.toString());
                const response = await fetch(`${API_BASE_URL}/taxis/addTaxiFeedbackBooking`, {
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

                if (responseData.success == '1') {
                    // If the API call is successful, display the success message
                    // Display success message
                    Swal.fire({
                        title: 'Booking Added',
                        text: 'The booking has been successfully Added.',
                        icon: 'success',
                    });
                } else {
                    // Handle other response status codes if needed
                    // For example, display an error message
                    Swal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: 'Something went wrong!',
                        padding: '2em',
                        customClass: 'sweet-alerts',
                    });
                }
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
        }
    };
    function formatDate2(date: string | Date): string {
        const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
        return new Date(date).toLocaleDateString('en-GB', options);
    }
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
            case 'Accepted By Vendor':
                return 'text-blue-500'; // blue color class
            case 'Pending Approval':
            case 'Approved':
            case 'Pending for Approval':
                return 'text-orange-500'; // orange color class
            case 'Rejected By Approver':
            case 'Rejected By Vendor':
            case 'Cancelled':
            case 'Cancelled By Employee':
            case 'Cancelled By SPOC':
                return 'text-red-500'; // red color class
            default:
                return 'text-black'; // default color
        }
    };
    const Approve = async () => {
        try {
            if (access_token) {
                const id: any = ParamsId.id;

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
                    html: `<span style="color: green;">Are you sure you want to approve this taxi booking?</span><br/><span style="color:blue;">Booking ID: ${referenceno}</span>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setloading2(true);
                    const response = await fetch(`${API_BASE_URL}/taxis/acceptAuthtwoBooking`, {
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
                    setloading2(false);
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
            setloading2(false);
            // console.error('Error fetching additional data:', error);
        }
    };
    const [modal1, setModal1] = useState(false);
    const [bookingIds, setBookingIds] = useState<number[]>([]);
    const [InputValues, setInputValues] = useState<InputState>({
        Comment: '',
        comment: '',
        issue_type: '',
        rating: '',
    });
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues: any) => ({ ...prevValues, [field]: value }));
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
                const id: any = ParamsId.id;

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
                    html: `<span style="color: red;">Are you sure you want to reject this taxi booking?</span><br/><strong>Booking ID: ${referenceno}</strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setloading3(true);
                    const response = await fetch(
                        `${API_BASE_URL}/taxis/rejectAuthtwoBooking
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
                    setloading3(false);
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
            setloading3(false);
            // console.error('Error fetching additional data:', error);
        }
    };

    const renderNavigationButtons = () => {
        const data = bookingIds.length - 1;

        const journeyDate = new Date(PickupDate);
        const currentDate = new Date();

        // console.log(rowData.date_of_journey);
        // Check if the journey date is greater than or equal to the current date
        const isJourneyDateValid = journeyDate >= currentDate;
        return (
            isJourneyDateValid && (
                <div className="flex justify-center gap-2">
                    {Data && (
                        <>
                            {Data.booking_status == 'Pending for Approval' && (
                                <>
                                    <button type="submit" className="btn btn-outline-success" onClick={Approve}>
                                        Approve
                                    </button>
                                    <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
                                        Reject
                                    </button>
                                </>
                            )}
                            {Data.booking_status == 'Approved' && Data.status_auth_taxivaxi == '0' && (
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
    const handleClear = () => {
        setModal1(false);
        setInputValues({
            Comment: '',
            comment: '',
            issue_type: '',
            rating: '',
        });
    };
    const Apierrorpage = () => {
        navigate(`/Approver_2/Taxi`);
    };
    const [copied, setcopied] = useState(false);
    const copyToClipboard = () => {
        const employeeNames = passengerData.map((passengerData) => `${passengerData.people_name}(${passengerData.people_cid})`).join(', ');

        let details = `Booking ID :${Data?.reference_no}
        Booking Status : ${Data?.booking_status}
        Pickup Location: ${Data?.pickup_location}
        Drop Location:${Data?.drop_location || 'NA'}
        Usage Type : ${Data?.tour_type_name}
        Taxi Type: ${Data?.taxi_type_name}
        Package : ${Data?.rate_name}
        Pickup Date | Time: ${formatDate(Data?.pickup_datetime || '')}
        Employee Details:  ${employeeNames}`;
        if (Data?.booking_status === 'Assigned') {
            details += `
        Model Name: ${Data?.taxi_model_name_o}
        Registration Number : ${Data?.taxi_reg_no}
        Operator Number:${Data?.driver_contact}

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
                const id: any = ParamsId.id;
                formData.append('booking_id', id);

                const response = await fetch(`${API_BASE_URL}/policies/getCabAllBudgetPolicyByBooking`, {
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
        if (ParamsId) {
            TravelPolicy();
        }
    }, [ParamsId]);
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

            {renderNavigationButtons()}

            <div>
                <div className="">
                    {Data && (
                        <div>
                            <div className=" align-right">
                                <div className="ml-6">
                                    <button onClick={copyToClipboard} className="btn button_color test2  btn-success">
                                        Copy To Clipboard
                                    </button>
                                    <div className="pl-7">{copied && <span className="text-green-500 text-xs">Copied !</span>}</div>
                                </div>
                            </div>
                            {Data.status == 'Cancelled By TaxiVaxi' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                {/* <tr>
                                                <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.booking_type}</td>
                                            </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approved_date === '0000-00-00 00:00:00' ||
                                                                            Data.approved_date === 'NA' ||
                                                                            Data.approved_date === null ||
                                                                            Data.approved_date === '1970-01-01 05:30:00'
                                                                            ? 'NA'
                                                                            : formatDate(Data.approved_date)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title  ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.booking_email ? Data.booking_email : <span style={{ color: 'red' }}>Email not attached</span>}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.tour_type_name}</td>
                                                                </tr>
                                                                {Package === 'Outstation' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">No. Of Days</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                    </tr>
                                                                )}

                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Taxi Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                                                    </tr>
                                                                )}
                                                                {Package === 'Local' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Package</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                )}

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_location}</td>
                                                                </tr>
                                                                {/* {Package === 'Outstati&( */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_location}</td>
                                                                </tr>
                                                                {/* )} */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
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
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* // <div className=" grid-rows-2"> */}

                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            {Data && (
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Package Name</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Kms Included </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Hours Included </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Extra Km Rate(Rs) </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Extra Hour Rate(Rs) </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Base Rate(Rs) </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                                                    </tr>
                                                                </tbody>
                                                            )}
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email </td>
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Client Comment </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.comment_client}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Vendor Reply </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_comment}</td>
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
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                {/* <tr>
                                            <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.booking_type}</td>
                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                {Data.booking_status !== 'Rejected By Approver' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Approval Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.approved_date === '0000-00-00 00:00:00' ||
                                                                                Data.approved_date === 'NA' ||
                                                                                Data.approved_date === null ||
                                                                                Data.approved_date === '1970-01-01 05:30:00'
                                                                                ? 'NA'
                                                                                : formatDate(Data.approved_date)}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                {Data.booking_status == 'Cancelled By SPOC' && (
                                                                    <>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Cancellation Reason </td>
                                                                            <td className="mb-5 mr-5 table-cell title text-red-500">{Data.spoc_cancel_reason}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Cancellation Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.user_cancel_date)}</td>
                                                                        </tr>
                                                                    </>
                                                                )}
                                                                {Data.booking_status == 'Cancelled By Employee' && (
                                                                    <>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Cancellation Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell title text-red-500">{Data.employee_cancel_reason}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Cancellation Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.employee_cancel_date)}</td>
                                                                        </tr>
                                                                    </>
                                                                )}
                                                                {Data.booking_status == 'Rejected By Approver' && (
                                                                    <>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Rejection Reason </td>
                                                                            <td className="mb-5 mr-5 table-cell title text-red-500">{Data.cancel_reason}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Rejection Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.rejected_date)}</td>
                                                                        </tr>
                                                                    </>
                                                                )}
                                                                {Data.booking_status == 'Rejected By Vendor' && (
                                                                    <>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Rejection Reason </td>
                                                                            <td className="mb-5 mr-5 table-cell title text-red-500">{Data.cancel_reason}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Rejection Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.rejected_date)}</td>
                                                                        </tr>
                                                                    </>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.tour_type_name}</td>
                                                                </tr>
                                                                {Package === 'Outstation' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">No. Of Days</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                    </tr>
                                                                )}
                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Taxi Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                                                    </tr>
                                                                )}
                                                                {Package === 'Local' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Package</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                )}

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_location}</td>
                                                                </tr>
                                                                {/* {Package === 'Outstation' &&( */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_location}</td>
                                                                </tr>
                                                                {/* )} */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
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
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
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
                                        {Data && (
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email </td>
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
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.taxi_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.taxi_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.taxi_budget || 'NA'}</td>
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
                            {Data.status == 'Cancelled' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                {/* <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                            </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                {/* <tr>
                                                                 <td className="mb-5 mr-5 table-cell title">Approval Date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {rowData.approved_date === '0000-00-00 00:00:00' || rowData.approved_date === null ? 'NA' : formatDate(rowData.approved_date)}
                                                                </td>
                                                            </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                {Data.booking_status == 'Rejected By Approver' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title"> Rejection Reason </td>
                                                                        <td className="mb-5 mr-5 table-cell title text-red-500">{Data.cancel_reason}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.tour_type_name}</td>
                                                                </tr>
                                                                {Package === 'Outstation' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">No. Of Days</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                    </tr>
                                                                )}
                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Taxi Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                                                    </tr>
                                                                )}
                                                                {Package === 'Local' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Package</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                )}

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_location}</td>
                                                                </tr>
                                                                {/* {Package === 'Outstation' &&( */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_location}</td>
                                                                </tr>
                                                                {/* )} */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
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
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* // <div className=" grid-rows-2"> */}

                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email </td>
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
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.taxi_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.taxi_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.taxi_budget || 'NA'}</td>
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
                                        {Data && (
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                {/* <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.approved_date === '0000-00-00 00:00:00' ||
                                                                            Data.approved_date === 'NA' ||
                                                                            Data.approved_date === null ||
                                                                            Data.approved_date === '1970-01-01 05:30:00'
                                                                            ? 'NA'
                                                                            : formatDate(Data.approved_date)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.tour_type_name}</td>
                                                                </tr>
                                                                {Package === 'Outstation' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">No. Of Days</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                    </tr>
                                                                )}
                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Taxi Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                                                    </tr>
                                                                )}
                                                                {Package === 'Local' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Package</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                )}

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_location}</td>
                                                                </tr>
                                                                {/* {Package === 'Outstation' &&( */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_location}</td>
                                                                </tr>
                                                                {/* )} */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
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
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* // <div className=" grid-rows-2"> */}

                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email </td>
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
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.taxi_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.taxi_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.taxi_budget || 'NA'}</td>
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
                                        {Data && (
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Id </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact Number </td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                            {Data.is_invoice == 1 && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className=" lg:grid-rows-2">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {' '}
                                                                        {Data.approved_date === '0000-00-00 00:00:00' ||
                                                                            Data.approved_date === 'NA' ||
                                                                            Data.approved_date === null ||
                                                                            Data.approved_date === '1970-01-01 05:30:00'
                                                                            ? 'NA'
                                                                            : formatDate(Data.approved_date)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Ticket</td>
                                                                    <td className="mb-5 mr-5 table-cell title">
                                                                        {Data.duty_slip ? (
                                                                            <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                {' '}
                                                                                Click To Open
                                                                            </a>
                                                                        ) : (
                                                                            <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                                {Data.booking_status == 'Rejected By Vendor' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title"> Rejection Reason </td>
                                                                        <td className="mb-5 mr-5 table-cell title text-red-500">{Data.cancel_reason}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.tour_type_name} </td>
                                                                </tr>
                                                                {Package === 'Outstation' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">No. Of Days</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                    </tr>
                                                                )}
                                                                {/* <tr>
                                          <td className="mb-5 mr-5 table-cell title">Package</td>
                                         <td className="mb-5 mr-5 table-cell">{Data.rate_name} </td>
                                     </tr> */}
                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Taxi Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                                                    </tr>
                                                                )}
                                                                {Package === 'Local' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Package</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title"> City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_location}</td>
                                                                </tr>
                                                                {/* {Package ==='Outstation' &&( */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_location}</td>
                                                                </tr>
                                                                {/* )} */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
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
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email </td>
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
                                        <div className=" lg:grid-rows-3">
                                            {/* {Data.invoice_status_str == 'Pending SPOC Approval' && (
                                                <div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-5 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Invoice Date </td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Start km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.start_km}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> End km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.end_km}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Total km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.kms_done}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Extra km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_kms}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Hours Done</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.hours_done}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Extra Hours</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_hours}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Pickup Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {formatDate2(Data.pickup_date)} | {Data.pickup_time}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Drop Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {formatDate2(Data.drop_date)} | {Data.drop_time}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Duty Slip</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {Data.duty_slip ? (
                                                                                        <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                            {' '}
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Invoice Status</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )} */}
                                            {/* {Data.invoice_status_str == 'Pending Admin Approval' && (
                                                <div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Invoice Date </td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Start km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.start_km}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> End km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.end_km}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Total km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.kms_done}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Extra km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_kms}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Hours Done</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.hours_done}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Extra Hours</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_hours}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Duty Slip</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {Data.duty_slip ? (
                                                                                        <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                            {' '}
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Invoice Status</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )} */}
                                            {/* <div className="grid grid-rows-7"> */}
                                            {/* {Data.invoice_status_str == 'Cleared for Billing' && (
                                                <>
                                                    {' '}
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Invoice Date </td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Start km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.start_km}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> End km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.end_km}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Total km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.kms_done}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Extra km</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_kms}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Hours Done</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.hours_done}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Amount</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Duty Slip</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {Data.duty_slip ? (
                                                                                        <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                            {' '}
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title"> Invoice Status</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </>
                                            )} */}
                                            {/* {Data.invoice_status_str == 'Comment By Client' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-5 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Invoice Date </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Reimbursement Of Expense</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Management Fee</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxi_mgmt_fee}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">GST</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Invoice Amount</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Approval / Booking Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">No Email Attatchment</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Duty Slip</td>
                                                                            <td className="mb-5 mr-5 table-cell title">
                                                                                {Data.duty_slip ? (
                                                                                    <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                        {' '}
                                                                                        Click To Open
                                                                                    </a>
                                                                                ) : (
                                                                                    <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                                )}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Invoice Status</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            {Data.invoice_status_str == 'Billed' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Invoice Date </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Reimbursement Of Expense</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Management Fee</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxi_mgmt_fee}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">GST</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Invoice Amount</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Approval / Booking Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">No Email Attatchment</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Duty Slip</td>
                                                                            <td className="mb-5 mr-5 table-cell title">
                                                                                {Data.duty_slip ? (
                                                                                    <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                        {' '}
                                                                                        Click To Open
                                                                                    </a>
                                                                                ) : (
                                                                                    <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                                )}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Invoice Status</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Bill Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.bill_reference_no}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Bill Date</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.bill_created)}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )} */}
                                            {/* {Data.invoice_status_str == 'Paid' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Invoice Date </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Reimbursement Of Expense</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Management Fee</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxi_mgmt_fee}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">GST</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Invoice Amount</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Approval / Booking Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">No Email Attatchment</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Duty Slip</td>
                                                                            <td className="mb-5 mr-5 table-cell title">
                                                                                {Data.duty_slip ? (
                                                                                    <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                        {' '}
                                                                                        Click To Open
                                                                                    </a>
                                                                                ) : (
                                                                                    <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                                )}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title"> Invoice Status</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Bill Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.bill_reference_no}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Bill Date</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.bill_created)}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )} */}

                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED TAXI DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assign Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.assign_date)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Model Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name_o}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Registeration Number</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_reg_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Driver Name</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.driver_name}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Driver Mobile</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.driver_contact}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                        <td className="mb-5 mr-5 table-cell title">Vendor Reply </td>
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
                                    <div className=" lg:grid-rows-1 ">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full h-auto bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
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
                                                                            <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Email </td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Contact Number </td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {passenger.quota_name || 'NA'} ({passenger.taxi_city_names || 'NA'})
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

                            {Data.status == 'Assigned' && Data.is_invoice == 0 && (
                                <div>
                                    {Data && (
                                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                            <div>
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                            <div className="overflow-x-auto  table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                        </tr>
                                                                        {/* <tr>
                                                 <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.booking_type}</td>
                                             </tr> */}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Approval Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.approved_date === '0000-00-00 00:00:00' ||
                                                                                    Data.approved_date === 'NA' ||
                                                                                    Data.approved_date === null ||
                                                                                    Data.approved_date === '1970-01-01 05:30:00'
                                                                                    ? 'NA'
                                                                                    : formatDate(Data.approved_date)}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                            <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.tour_type_name}</td>
                                                                        </tr>
                                                                        {(Package === 'Local' || Package === 'Outstation') && (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Taxi Type</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                                                            </tr>
                                                                        )}
                                                                        {Package === 'Local' && (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Package</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                            </tr>
                                                                        )}

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">City</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Pickup Location</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.pickup_location}</td>
                                                                        </tr>
                                                                        {/* {Package === 'Outstation' &&( */}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Drop Location</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.drop_location}</td>
                                                                        </tr>
                                                                        {/* )} */}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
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
                                                                                    {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                                </td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        {Admin_id == '13' ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED VEHICLE DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assign Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.assign_date)}</td>
                                                                        </tr>
                                                                        {Data && (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Model Type</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name_o}</td>
                                                                            </tr>
                                                                        )}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Registration Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxi_reg_no}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Driver Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.driver_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Driver Mobile </td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.driver_contact}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            {Data && (
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Contact </td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Email </td>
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
                                                {Data && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                                        <td className="mb-5 mr-5 table-cell title">Employee Id </td>
                                                                                        <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                                        <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Email </td>
                                                                                        <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Contact Number </td>
                                                                                        <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {passenger.quota_name || 'NA'} ({passenger.taxi_city_names || 'NA'})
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
            </div>
        </div>
    );
};

export default Detail;
