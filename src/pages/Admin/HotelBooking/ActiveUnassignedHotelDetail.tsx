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
                <div className="grid  lg:grid-cols-3">
                    <div className="md:py-6 md:px-8 ">
                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                    <table className="w-full table-auto table-striped">
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5">Booking ID:</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Travel Request/BTA Code</td>
                                                <td className="mb-5 mr-5 table-cell"></td>
                                            </tr>
                                            <tr>
                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                            <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Checkout Acknowledge Email</td>
                                            <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                        </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Booking Date | Time :</td>
                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Approval Date | Time </td>
                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                            </tr>
                                           
                                            {/* <tr>
                                                <td className="mb-5 mr-5">Room Type Requested</td>
                                                <td className="mb-5 mr-5 table-cell">
                                                    {rowData.room_type}|{rowData.room_type_2}
                                                </td>
                                            </tr> */}
                                            <tr>
                                                <td className="mb-5 mr-5">Location</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Preferred Hotel</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.preferred_hotel}</td>
                                            </tr>
                                            {/* <tr>
                                                <td className="mb-5 mr-5">Nearby Location</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.nearby_location}</td>
                                            </tr> */}
                                            <tr>
                                                <td className="mb-5 mr-5">Check-IN Date | Time</td>
                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Check-Out Date | Time</td>
                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                            </tr>
                                            {/* <tr>
                                                <td className="mb-5 mr-5">No. Of Days</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                            </tr> */}

                                            <tr>
                                                <td className="mb-5 mr-5">Booking Status</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Assessment Code:</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Reason for Booking</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Checkout Email Status</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.send_checkout_mail}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="md:py-6 md:px-8  ">
                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                <div className="py-7 px-6 cards-top-border">
                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                        <table className="w-full table-auto table-striped">
                                            <tbody>
                                                {passengerData.map((passenger, index) => (
                                                    <React.Fragment key={index}>
                                                         <tr>
                                                                <th className="mb-5 mr-5 center table-background h-8 test" colSpan={2}>
                                                                    Passenger {index + 1}
                                                                </th>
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

                    <div>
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
                                                <tr>
                                                    <td className="mb-5 mr-5">Spoc Mobile Number</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                                </tr>
                                                {Data && (
                                                    <tr>
                                                        <td className="mb-5 mr-5">Spoc Email:</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActiveUnassignHotelDetail;
