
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
    room_type_2_name:string;
    room_type_name:string;
    user_email:string;
    
}

const ActveUnassignHotelDetail = () => {
   
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const access_token = localStorage.getItem('access_token');
    const has_assessment_codes = localStorage.getItem('has_assessment_codes') == '1';
    const [Data, setData] = useState<PackageData>();

    useEffect(() => {
        const fetchData = async () => {
            try {
                if(access_token){
                // const access_token = 'a4496eeb1f66e79ed660a0bf021b078b';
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
                console.log(responseData);
                const data = responseData.response.BookingDetail;
                const bookings = responseData.response.BookingDetail.People;
                console.log('Passenger Data:', bookings); // Add this line to debug
                setData(data);
                setPassengerData(bookings);

                // if (Array.isArray(bookings)) {
                //     setPassengerData(bookings[0]?.People || []);
                // } else {
                //     console.error('Error: Response data is not an array');
                // }
            } 
        }catch (error) {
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
            <div className='grid lg:grid-cols-3'>
            <div className="md:py-6 md:px-8  ">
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
                                            <td className="mb-5 mr-5">Booking Date | Time	:</td>
                                            <td className="mb-5 mr-5  table-cell5">{formatDate(rowData.booking_date)}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Approval Date | Time	</td>
                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                        </tr>
                                        {Data && (
                                        <tr>
                                            <td className="mb-5 mr-5">Room Type Requested</td>
                                            <td className="mb-5 mr-5 table-cell">{Data.room_type_name}|{Data.room_type_2_name}</td>
                                        </tr>
                                        )}
                                        <tr>
                                            <td className="mb-5 mr-5">Location</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Nearby Location</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.nearby_location}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Check-IN Date | Time</td>
                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.arrival_datetime)}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Check-Out Date | Time</td>
                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.dep_datetime)}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">No. Of Days</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.days}</td>
                                        </tr>
                                        
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Status</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                        </tr>
                                        {has_assessment_codes&& (
                                        <tr>
                                            <td className="mb-5 mr-5">Assessment Code:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                        </tr>
                                        )}
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Reason</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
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
                                                            <td className="mb-5 mr-5">Employee Id</td>
                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Name</td>
                                                            <td className="mb-5 mr-5">{passenger.people_name}</td>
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
                                                                {passenger.id_proof_type}|{passenger.id_proof_no}
                                                            </td>
                                                        </tr>
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5">Seat Number</td>
                                                            <td className="mb-5 mr-5 table-cell">{passenger.seat_no}</td>
                                                        </tr> */}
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
                                {Data && (
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5">Spoc Name </td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Spoc Mobile Number</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Spoc Email</td>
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
            </div>
        </div>
    );
};

export default ActveUnassignHotelDetail 
    