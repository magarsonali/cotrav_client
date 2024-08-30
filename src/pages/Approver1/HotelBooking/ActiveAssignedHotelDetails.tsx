import React from 'react';
import { useLocation } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { API_BASE_URL } from '../../API';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';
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
    room_type_2_name:string;
}

const ActiveAssignedHotelDetail = () => {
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
    // Render details using rowData...
    return (
        <div className="panel">
            <div className="flex flex-wrap justify-center ">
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
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Booking Reason</td>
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
            </div>
        </div>
    );
};

export default ActiveAssignedHotelDetail;
