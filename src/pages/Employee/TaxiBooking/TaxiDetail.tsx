
import React from 'react';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../API';
interface Passenger{
        people_cid: string;
        people_name: string;
        people_email: string;
        people_contact: string;
        id_proof_type: string;
        id_proof_no: string;
        // Add other properties if needed
    
}

interface PackageData{
    user_email:string;
    city:string;
    booking_type:string;
    booking_status:string;
    taxi_model_name_o:string;
    assessment_city:string;

 
}

const ArchivedTaxiDetail = () => {
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData]=useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const access_token = sessionStorage.getItem("access_token");
    //console.log(rowData);
    useEffect(() => {
        const fetchData = async () => {
            try {
                if(access_token){
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8';
               
                const booking_id = rowData.booking_id;
                // console.log(booking_id);
                console.log(booking_id);
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', booking_id);

                const response = await fetch(`${API_BASE_URL}/viewBookingTaxiVaxi`, {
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
                const data=responseData.response.BookingDetail;
                console.log(data);
                const bookings = responseData.response.BookingDetail.People;
                console.log(bookings);
                // console.log('Passenger Data:', bookings); // Add this line to debug
                //  console.log(data);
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
        <div className="py-4 px-6" >
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">TRIP DETAILS</h5>
                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                                <tbody>
                                <tr>
                                        <td className="mb-5 mr-5">Tour Type: </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Pickup Location: </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Pickup Date-Time:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.pickup_datetime}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Destination Location: </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Status: </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.status_tv}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <div className="py-4 px-6" >
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                            {Data&&(
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5">Booking ID:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Booking Date:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.pickup_datetime}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Assessment Code:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Assessment City:</td>
                                        <td className="mb-5 mr-5 table-cell">{Data.assessment_city}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Booking Reason</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.booking_reason}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Packade Name</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.booking_reason}</td>
                                    </tr>
                                </tbody>
                                )}
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <div className="py-4 px-6" >
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5">Spoc Name </td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.spoc_details.spoc_name}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Spoc Mobile Number:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.spoc_details.spoc_contact_no}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Spoc Email:</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.spoc_details.spoc_contact_email}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <div className="py-4 px-6" >
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                        {passengerData.map((passenger, index) => (
                                        <React.Fragment key={index}>
                                <tbody>
                                    <tr>
                                        <td className="mb-5 mr-5">Employee Name:</td>
                                        <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Employee Contact Email:</td>
                                        <td className="mb-5 mr-5 table-cell ">{passenger.people_email}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5">Employee Contact No:</td>
                                        <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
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
    </div>
    );
};

export default ArchivedTaxiDetail;