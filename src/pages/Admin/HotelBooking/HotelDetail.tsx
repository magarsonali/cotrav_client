import React, { Fragment, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../API';
import useAuth from '../../UseAuth';
import Swal from 'sweetalert2';

import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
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
    voucher: string | undefined;
    sub_total: string;
    taxivaxi_tax_charge: string;
    taxivaxi_charge:string;
    tax_on_room: string;
    total: string;
    room_type_2_name: string;
    status: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    bus_mgmt_fee: string;
    invoice_status_str: string;
    assign_time: string;
    booking_status: string;
    user_email: string;
}
interface InputState{
    Comment:string;
}
const ActiveUnassignHotelDetail : React.FC = () => {
    useAuth();
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [invoice_id, setinvoice] = useState('');
    const [status , setStatus]= useState('');
    const navigate= useNavigate();
    const [loading, setLoading] = useState(true); // State to track loading
    const [modal1, setModal1] = useState(false);
    const [Data, setData] = useState<PackageData>();
    const access_token = sessionStorage.getItem('admin_access_token');
    const has_assessment_codes = sessionStorage.getItem('has_assessment_codes')=='1';
   
    const [InputValues, setInputValues] = useState<InputState>({
     Comment:'',
    });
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
                    const  status = data.invoice_status;
                    const  id = data.invoice_id;
                    setStatus(status);
                    setinvoice(id);
                    // console.log(data);
                    const bookings = responseData.response.BookingDetail.People;
                   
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
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    const Approve = async () => {
        try {
            if(access_token){
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('invoice_id', invoice_id);

            // console.log('Form Data:', formData.toString());
            const confirmation = await Swal.fire({
                title: 'Approve Booking',
                text: 'Are You Sure You Want To Approve This Hotel Booking',
                // icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#008000',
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
    }catch (error) {
            // console.error('Error fetching additional data:', error);
        }
    };
    const Reject = async () => {
        try {
            if(access_token){
            const formData = new URLSearchParams();
            const rejected_by ='Admin';
            formData.append('access_token', access_token);
            formData.append('invoice_id', invoice_id);
            formData.append('rejected_by', rejected_by);
            formData.append('comment', InputValues.Comment);

            // console.log('Form Data:', formData.toString());
            const confirmation = await Swal.fire({
                title: 'Reject Booking',
                text: 'Are You Sure You Want To Reject This Hotel Booking',
                // icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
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
                const message = data.response.Message;
                window.location.reload();

                // navigate('/Admin/Hotel', { state: { message } });
            } else {
                const message2 = data.error;
                alert(message2);
                //  navigate('/Spoc/Hotel', { state: { message2 } });
            }

        } 
    }
    }catch (error) {
            // console.error('Error fetching additional data:', error);
        }
    };
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
    
        if (isNaN(date.getTime())) {
            return "Invalid date"; // Handle invalid date strings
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
    const getStatusClass = (status:any) => {
        switch (status) {
          case 'Approved':
          case 'Assigned':
          case 'Assigned and Invoice Created':
            return 'text-green-500'; // green color class
          case 'Active':
            case 'Accepted By TaxiVaxi':
            return 'text-blue-500'; // blue color class
          case 'Pending for Approval':
          case 'Approved':
            return 'text-orange-500'; // orange color class
          case 'Rejected By Approver':
            case 'Rejected By TaxiVaxi':
                case 'Cancelled':
            
            case'Cancelled By SPOC':
            return 'text-red-500'; // red color class
          default:
            return 'text-black'; // default color
        }
      };
    // Render details using rowData...
    return (
        <div className="panel">
            {status==='2'&& (
             <div className='flex justify-center gap-2'>
                    <button type='submit' className='btn btn-outline-success'onClick={Approve}>Approver</button>
                    <button type='submit' className='btn btn-outline-danger' onClick={() => setModal1(true)}>Reject</button>
                </div>
            )}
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
                                            <div className="text-lg font-bold">Comment</div>
                                            <button type="button" className="text-white-dark hover:text-dark" onClick={() => setModal1(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5">
                                        <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                       Enter Your Comment
                                                    </label>
                                        <input
                                                        id="horizontalAssessmentCode"
                                                        type="type"
                                                        placeholder='Comment'
                                                        value={InputValues.Comment}
                                                        onChange={(e) => handleInputChange('Comment', e.target.value)}
                                                        className="form-input"
                                                        required
                                                    />
                                        
                                        </div>
                                        <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-danger test2" onClick={() => setModal1(false)}>
                                                        Close
                                                    </button>
                                                    <button type="submit" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={Reject}>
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
            {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
        <div className="flex flex-wrap justify-center ">
            {rowData.status == 'Approved' &&(
       <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
        <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.booking_email ? (
                                            rowData.booking_email
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.checkout_acknowledge_mail ? (
                                            rowData.checkout_acknowledge_mail
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}</td>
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{Data.room_type_2_name}</td>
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
                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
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
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <tr>
                                              <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">Passenger {index + 1}</td>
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
            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                    </tr>
                                    <tr> 
                                        <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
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
            </div>
            </div>
            )}
             {rowData.status == 'Pending for Approval' &&(
       <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
        <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.booking_email ? (
                                            rowData.booking_email
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.checkout_acknowledge_mail ? (
                                            rowData.checkout_acknowledge_mail
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}</td>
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{Data.room_type_2_name}</td>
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
                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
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
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <tr>
                                              <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">Passenger {index + 1}</td>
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
            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                    </tr>
                                    <tr> 
                                        <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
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
            </div>
            </div>
            )}
              {rowData.status == 'Accepted By TaxiVaxi' &&(
       <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
        <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.booking_email ? (
                                            rowData.booking_email
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.checkout_acknowledge_mail ? (
                                            rowData.checkout_acknowledge_mail
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}</td>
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{Data.room_type_2_name}</td>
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
                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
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
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <tr>
                                              <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">Passenger {index + 1}</td>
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
            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                    </tr>
                                    <tr> 
                                        <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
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
            </div>
            </div>
            )}
             {rowData.status == 'Cancelled By SPOC' &&(
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
        <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.booking_email ? (
                                            rowData.booking_email
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.checkout_acknowledge_mail ? (
                                            rowData.checkout_acknowledge_mail
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}</td>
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{Data.room_type_2_name}</td>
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
                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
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
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <tr>
                                              <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">Passenger {index + 1}</td>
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
            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                    </tr>
                                    <tr> 
                                        <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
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
            </div>
            </div>
            )}
             {rowData.status == 'Rejected By Approver' &&(
       <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
        <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.booking_email ? (
                                            rowData.booking_email
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.checkout_acknowledge_mail ? (
                                            rowData.checkout_acknowledge_mail
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}</td>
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{Data.room_type_2_name}</td>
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
                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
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
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <tr>
                                              <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">Passenger {index + 1}</td>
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
            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                    </tr>
                                    <tr> 
                                        <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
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
            </div>
            </div>
            )}
             {rowData.status == 'Assigned' &&(
       <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
        <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.booking_email ? (
                                            rowData.booking_email
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.checkout_acknowledge_mail ? (
                                            rowData.checkout_acknowledge_mail
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}</td>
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{Data.room_type_2_name}</td>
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
                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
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
                                                        <td className="mb-5 mr-5 table-cell">{rowData.voucher_number }</td>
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
                            {Data &&(
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                    </tr>
                                    <tr> 
                                        <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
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
                                              <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">Passenger {index + 1}</td>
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
            {rowData.status == 'Assigned and Invoice Created' &&(
       <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
            <div>
        <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.booking_email ? (
                                            rowData.booking_email
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.checkout_acknowledge_mail ? (
                                            rowData.checkout_acknowledge_mail
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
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
                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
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
            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                                            <tbody>
                                                <tr>
                                                    <td className="mb-5 mr-5">Company Comment</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.comment_client}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Cotrav Reply</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.comment_taxivaxi}</td>
                                                </tr>
                                            </tbody>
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
                                                        <td className="mb-5 mr-5 table-cell">{rowData.voucher_number }</td>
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
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                                {Data &&(
                                            <tbody>
                                            
                                                <tr>
                                                    <td className="mb-5 mr-5">Invoice Date | Time</td>
                                                    <td className="mb-5 mr-5 table-cell">{formatDate(rowData.created)}</td>
                                                </tr>
                                                {/* <tr>
                                                    <td className="mb-5 mr-5">Room Price</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Tax (On Room Price)</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.tax_on_room}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Management Fees</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_charge}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">GST</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Sub Total</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                </tr> */}
                                                <tr>
                                                    <td className="mb-5 mr-5">Vouchar</td>
                                                    <td className="mb-5 mr-5 table-cell"><a href={Data.voucher} target="blank" style={{ color: 'blue' }}>
                                                                {' '}
                                                                Click To Open
                                                            </a>
                                                        </td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Invoice Status</td>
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
                            {Data &&(
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                    </tr>
                                    <tr> 
                                        <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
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
                                              <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">Passenger {index + 1}</td>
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
            
             {rowData.status == 'Rejected By TaxiVaxi' &&(
       <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
        <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.booking_email ? (
                                            rowData.booking_email
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.checkout_acknowledge_mail ? (
                                            rowData.checkout_acknowledge_mail
                                        ) : (
                                            <span style={{ color: 'red' }}>Email not attached</span>
                                        )}</td>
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{Data.room_type_2_name}</td>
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
                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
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
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <tr>
                                              <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">Passenger {index + 1}</td>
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
            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data &&(
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                    </tr>
                                    <tr> 
                                        <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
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
            </div>
            </div>
            )}
            {rowData.invoice_status_str== "Unbilled" &&(
                 <div className="panel">
                 <div className="flex flex-wrap justify-center ">
                     {Data && ( 
                         
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
                         <div>
                         <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                     <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                         <div className="py-7 px-6 cards-top-border">
                             <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                             <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                 <table className="w-full table-auto table-striped">
                                             <tbody>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Booking ID</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.booking_email ? (
                                                         rowData.booking_email
                                                     ) : (
                                                         <span style={{ color: 'red' }}>Email not attached</span>
                                                     )}
                                                     </td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.checkout_acknowledge_mail ? (
                                                         rowData.checkout_acknowledge_mail
                                                     ) : (
                                                         <span style={{ color: 'red' }}>Email not attached</span>
                                                     )}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Booking Date | Time</td>
                                                     <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Approval Date | Time</td>
                                                     <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Room Type Requested</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{rowData.room_type_2_name}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Location</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                 </tr>
                                                 
                                                 <tr>
                                                     <td className="mb-5 mr-5">Preferred Hotel</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Check-IN Date | Time</td>
                                                     <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Check-OUT Date | Time</td>
                                                     <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                 </tr>
     
                                                 <tr>
                                                     <td className="mb-5 mr-5">Booking Status</td>
                                                     <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                 </tr>
                                                 {has_assessment_codes && (
                                         <tr>
                                             <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                             <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                         </tr>
                                         )}
                                                 <tr>
                                                     <td className="mb-5 mr-5">Reason for Booking</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Checkout Email Status</td>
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
                                                         <td className="mb-5 mr-5">Assign Date | Time</td>
                                                         <td className="mb-5 mr-5 table-cell">{formatDate(rowData.taxivaxi_assign_time)}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Room Type</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.assigned_room_type}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Hotel Name</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.assigned_hotel}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Hotel Address</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.assigned_hotel_address}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Hotel Contact</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.hotel_contact}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Voucher Number</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.voucher_number}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Room Occupancy</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.room_occupancy}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Payment Status</td>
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
                                                         <td className="mb-5 mr-5">Spoc Name </td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                     </tr>
                                                     {Data && (
                                                 
                                                 <tr>
                                                     <td className="mb-5 mr-5">Spoc Email:</td>
                                                     <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                 </tr>
                                                 )}
                                                     <tr>
                                                         <td className="mb-5 mr-5">Spoc Contact Number</td>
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
                                                         <td className="mb-5 mr-5">Company Comment</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.comment_client}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Cotrav Reply</td>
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
                                                         <td className="mb-5 mr-5">Invoice Date | Time</td>
                                                         <td className="mb-5 mr-5 table-cell">{formatDate(rowData.created)}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Room Price</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Tax (On Room Price)</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.tax_on_room}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Management Fees</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_charge}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">GST</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Sub Total</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Vouchar</td>
                                                         <td className="mb-5 mr-5 table-cell"><a href={Data.voucher} target="blank" style={{ color: 'blue' }}>
                                                                     {' '}
                                                                     Click To Open
                                                                 </a>
                                                             </td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Invoice Status</td>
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
                                              <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">Passenger {index + 1}</td>
                                              </tr>
                                                             <tr>
                                                                 <td className="mb-5 mr-5">Employee Id</td>
                                                                 <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                             </tr>
                                                             <tr>
                                                                 <td className="mb-5 mr-5">Name</td>
                                                                 <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                             </tr>
                                                             <tr>
                                                                 <td className="mb-5 mr-5">Email</td>
                                                                 <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                             </tr>
                                                             <tr>
                                                                 <td className="mb-5 mr-5">Contact Number</td>
                                                                 <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                             </tr>
                                                             <tr>
                                                                 <td className="mb-5 mr-5">Govt. ID Type | Number</td>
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
            )}
            {rowData.invoice_status_str=='' &&(
                 <div className="panel">
                 <div className="flex flex-wrap justify-center ">
                     {Data && ( 
                         
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
                         <div>
                         <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                     <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                         <div className="py-7 px-6 cards-top-border">
                             <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                             <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                 <table className="w-full table-auto table-striped">
                                             <tbody>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Booking ID</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5 table-cell">Travel Request/BTA Code</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.tr_no}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.booking_email ? (
                                                         rowData.booking_email
                                                     ) : (
                                                         <span style={{ color: 'red' }}>Email not attached</span>
                                                     )}
                                                     </td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5 table-cell">CheckOut Acknowledge Email</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.checkout_acknowledge_mail ? (
                                                         rowData.checkout_acknowledge_mail
                                                     ) : (
                                                         <span style={{ color: 'red' }}>Email not attached</span>
                                                     )}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Booking Date | Time</td>
                                                     <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Approval Date | Time</td>
                                                     <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Room Type Requested</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.room_type_name}<br/>{rowData.room_type_2_name}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Location</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                                 </tr>
                                                 
                                                 <tr>
                                                     <td className="mb-5 mr-5">Preferred Hotel</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Check-IN Date | Time</td>
                                                     <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Check-OUT Date | Time</td>
                                                     <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                                 </tr>
     
                                                 <tr>
                                                     <td className="mb-5 mr-5">Booking Status</td>
                                                     <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{rowData.status}</td>
                                                 </tr>
                                                 {has_assessment_codes && (
                                         <tr>
                                             <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                             <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                         </tr>
                                         )}
                                                 <tr>
                                                     <td className="mb-5 mr-5">Reason for Booking</td>
                                                     <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                 </tr>
                                                 <tr>
                                                     <td className="mb-5 mr-5">Checkout Email Status</td>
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
                                                         <td className="mb-5 mr-5">Assign Date | Time</td>
                                                         <td className="mb-5 mr-5 table-cell">{formatDate(rowData.taxivaxi_assign_time)}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Room Type</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.assigned_room_type}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Hotel Name</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.assigned_hotel}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Hotel Address</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.assigned_hotel_address}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Hotel Contact</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.hotel_contact}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Voucher Number</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.voucher_number}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Room Occupancy</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.room_occupancy}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Payment Status</td>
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
                                                         <td className="mb-5 mr-5">Spoc Name </td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                     </tr>
                                                     {Data && (
                                                 
                                                 <tr>
                                                     <td className="mb-5 mr-5">Spoc Email:</td>
                                                     <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                 </tr>
                                                 )}
                                                     <tr>
                                                         <td className="mb-5 mr-5">Spoc Contact Number</td>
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
                                                         <td className="mb-5 mr-5">Company Comment</td>
                                                         <td className="mb-5 mr-5 table-cell">{rowData.comment_client}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Cotrav Reply</td>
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
                                                         <td className="mb-5 mr-5">Invoice Date | Time</td>
                                                         <td className="mb-5 mr-5 table-cell">{formatDate(rowData.created)}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Room Price</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Tax (On Room Price)</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.tax_on_room}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Management Fees</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_charge}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">GST</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Sub Total</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Vouchar</td>
                                                         <td className="mb-5 mr-5 table-cell"><a href={Data.voucher} target="blank" style={{ color: 'blue' }}>
                                                                     {' '}
                                                                     Click To Open
                                                                 </a>
                                                             </td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5">Invoice Status</td>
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
                                              <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">Passenger {index + 1}</td>
                                              </tr>
                                                             <tr>
                                                                 <td className="mb-5 mr-5">Employee Id</td>
                                                                 <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                             </tr>
                                                             <tr>
                                                                 <td className="mb-5 mr-5">Name</td>
                                                                 <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                             </tr>
                                                             <tr>
                                                                 <td className="mb-5 mr-5">Email</td>
                                                                 <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                             </tr>
                                                             <tr>
                                                                 <td className="mb-5 mr-5">Contact Number</td>
                                                                 <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                             </tr>
                                                             <tr>
                                                                 <td className="mb-5 mr-5">Govt. ID Type | Number</td>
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
            )}
        </div>
            )}
    </div>
    );
};

export default ActiveUnassignHotelDetail;
