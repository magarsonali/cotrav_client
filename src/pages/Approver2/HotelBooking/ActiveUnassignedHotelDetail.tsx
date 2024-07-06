import React from 'react';
import { useLocation } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';

import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';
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
    booking_status: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    hour_rate: string;
    base_rate: string;
    user_email: string;
    
}

const ActiveUnassignedHotelDetail = () => {
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    // const [companyData, setCompanyData] = useState<Company[]>([]);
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
                    console.log(data);
                    const bookings = responseData.response.BookingDetail.People;
                    const Invoice = responseData.response.BookingDetail.InvoiceDetail;
                    // console.log(Invoice);
                    setData(data);
                    setPassengerData(bookings);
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
    return (
        <div className="panel">
            <div className="flex flex-wrap justify-center ">
                <div className='grid lg:grid-cols-3'>
            <div className="py-4 px-6 ">
                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                            <div className="whitespace-nowrap table-bordered table-striped">
                                <table className="table-striped">
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking ID</td>
                                            <td className="mb-5 mr-5">{rowData.reference_no}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Date | Time</td>
                                            <td className="mb-5 mr-5">{formatDate(rowData.booking_date)}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Approval Date | Time</td>
                                            <td className="mb-5 mr-5">{formatDate(rowData.auth_accept_time)}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Room Type Requested</td>
                                            <td className="mb-5 mr-5">{rowData.room_type_name}<br/>{rowData.room_type_2_name}</td>
                                            
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Location</td>
                                            <td className="mb-5 mr-5">{rowData.city}</td>
                                        </tr>

                                        
                                        <tr>
                                            <td className="mb-5 mr-5">Preferred Hotel Point</td>
                                            <td className="mb-5 mr-5">{rowData.preferred_hotel}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Check In-date | Time</td>
                                            <td className="mb-5 mr-5">{formatDate(rowData.arrival_datetime)}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Check Out-date | Time</td>
                                            <td className="mb-5 mr-5">{formatDate(rowData.dep_datetime)}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">No. of Nights</td>
                                            <td className="mb-5 mr-5">{rowData.days}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Status</td>
                                            <td className="mb-5 mr-5">{rowData.status}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Assessment Code:</td>
                                            <td className="mb-5 mr-5">{rowData.ass_code}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Reason</td>
                                            <td className="mb-5 mr-5">{rowData.reason_booking}</td>
                                        </tr>
                                    </tbody>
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
                            <div className="whitespace-nowrap table-bordered table-striped">
                                <table className="table-striped">
                                    {passengerData.map((passenger, index) => (
                                        <React.Fragment key={index}>
                                            <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5">Employee Id</td>
                                                <td className="mb-5 mr-5">{passenger.people_cid}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Name</td>
                                                <td className="mb-5 mr-5">{passenger.people_name}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Email</td>
                                                <td className="mb-5 mr-5">{passenger.people_email}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Contact Number</td>
                                                <td className="mb-5 mr-5">{passenger.people_contact}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Govt. ID Type | Number</td>
                                                <td className="mb-5 mr-5">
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
                            <div className="whitespace-nowrap table-bordered table-striped">
                                <table className="table-striped">
                                    {Data &&(
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5">Spoc Name </td>
                                            <td className="mb-5 mr-5">{rowData.user_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Spoc Mobile Number:</td>
                                            <td className="mb-5 mr-5">{rowData.user_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Spoc Email:</td>
                                            <td className="mb-5 mr-5">{Data.user_email}</td>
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

export default ActiveUnassignedHotelDetail;
