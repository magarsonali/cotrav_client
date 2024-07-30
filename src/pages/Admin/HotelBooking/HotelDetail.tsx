import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { API_BASE_URL } from '../../API';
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

const ActiveUnassignHotelDetail = () => {
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const access_token = localStorage.getItem('access_token');
    const has_assessmebt_codes = localStorage.getItem('has_assessment_codes')=='1';

    useEffect(() => {
        const fetchData = async () => {
            try {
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
                    const bookings = responseData.response.BookingDetail.People;
                    // console.log('Passenger Data:', bookings); // Add this line to debug
                    setData(data);
                    setPassengerData(bookings);

                    // if (Array.isArray(bookings)) {
                    //     setPassengerData(bookings[0]?.People || []);
                    // } else {
                    //     console.error('Error: Response data is not an array');
                    // }
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        if (rowData) {
            fetchData();
        }
    }, [rowData]);
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        };
        const formattedDate = date.toLocaleDateString('en-GB', options).replace(',', '');
        return formattedDate;
    };
    // Render details using rowData...
    return (
        <div className="panel">
          
        <div className="flex flex-wrap justify-center ">
            {rowData.status == 'Approved' &&(
        <div className='grid lg:grid-cols-3'>
        <div className="py-4 px-6 ">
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                    </tr>
                                    {has_assessmebt_codes && (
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
            <div className="py-4 px-6 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
            <div className="py-4 px-6 ">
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
        <div className='grid lg:grid-cols-3'>
        <div className="py-4 px-6 ">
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                    </tr>
                                    {has_assessmebt_codes && (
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
            <div className="py-4 px-6 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
            <div className="py-4 px-6 ">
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
        <div className='grid lg:grid-cols-3'>
        <div className="py-4 px-6 ">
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                    </tr>
                                    {has_assessmebt_codes && (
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
            <div className="py-4 px-6 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
            <div className="py-4 px-6 ">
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
        <div className='grid lg:grid-cols-3'>
        <div className="py-4 px-6 ">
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                    </tr>
                                    {has_assessmebt_codes && (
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
            <div className="py-4 px-6 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
            <div className="py-4 px-6 ">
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
        <div className='grid lg:grid-cols-3'>
        <div className="py-4 px-6 ">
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                    </tr>
                                    {has_assessmebt_codes && (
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
            <div className="py-4 px-6 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
            <div className="py-4 px-6 ">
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
        <div className='grid lg:grid-cols-3'>
        <div className="py-4 px-6 ">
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                    </tr>
                                    {has_assessmebt_codes && (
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
            <div className="py-5 px-6 ">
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
            <div className="py-4 px-6 ">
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
            <div className="py-4 px-6 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
        <div className='grid lg:grid-cols-3'>
            <div>
        <div className="py-4 px-6 ">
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                    </tr>
                                    {has_assessmebt_codes && (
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
            <div>
            <div className="py-5 px-6 ">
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
                            <div className="md:py-6 md:px-8 ">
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
            <div className="py-4 px-6 ">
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
            <div className="py-4 px-6 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
        <div className='grid lg:grid-cols-3'>
        <div className="py-4 px-6 ">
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
                                        <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                    </tr>
                                    {has_assessmebt_codes && (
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
            <div className="py-4 px-6 ">
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className=" w-full table-auto table-striped">
                                {passengerData.map((passenger, index) => (
                                    <React.Fragment key={index}>
                                        <tbody>
                                        <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
            <div className="py-4 px-6 ">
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
                         
                     <div className="grid  lg:grid-cols-3">
                         <div>
                        <div className="md:py-6 md:px-8  ">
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
                                                     <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                                 </tr>
                                                 {has_assessmebt_codes && (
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
                         <div className="md:py-6 md:px-8  ">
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
                         <div className="md:py-6 md:px-8  ">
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
                         <div className="md:py-6 md:px-8 ">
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
                             <div className="md:py-6 md:px-8  ">
                     <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                         <div className="py-7 px-6 cards-top-border">
                             <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                             <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                 <table className="w-full table-auto table-striped">
                                                 <tbody>
                                                     {passengerData.map((passenger, index) => (
                                                         <React.Fragment key={index}>
                                                             <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
                         
                     <div className="grid  lg:grid-cols-3">
                         <div>
                        <div className="md:py-6 md:px-8  ">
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
                                                     <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                                 </tr>
                                                 {has_assessmebt_codes && (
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
                         <div className="md:py-6 md:px-8  ">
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
                         <div className="md:py-6 md:px-8  ">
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
                         <div className="md:py-6 md:px-8 ">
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
                             <div className="md:py-6 md:px-8  ">
                     <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                         <div className="py-7 px-6 cards-top-border">
                             <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                             <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                 <table className="w-full table-auto table-striped">
                                                 <tbody>
                                                     {passengerData.map((passenger, index) => (
                                                         <React.Fragment key={index}>
                                                             <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
       
    </div>
    );
};

export default ActiveUnassignHotelDetail;
