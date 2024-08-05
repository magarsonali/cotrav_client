import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { API_BASE_URL } from '../../API';
import moment from 'moment';
import useAuth from '../../UseAuth';
interface Passenger {
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;
    seat_no: string;
    // Add other properties if needed
}
interface PackageData {
    invoice_status_str: string;
    assign_time: string;
    booking_status: string;
    user_email: string;
}


interface Company {
    invoice_status_str: string;
    total: string;
    bus_mgmt_fee: string;
    taxivaxi_tax_charge: string;
    sub_total: string;
    ticket: string;
}
const ActveUnassignBustDetail : React.FC = () => {
    useAuth();
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const [Company, setCompany] = useState<Company[]>([]);
    const access_token = localStorage.getItem('access_token');
    const has_assessment_codes = localStorage.getItem('has_assessment_codes') == '1';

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

                    const response = await fetch(`${API_BASE_URL}/bus/viewBusBookingTaxivaxi`, {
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
                    const Company = responseData.response.BookingDetail.InvoiceDetail;
                    setCompany(Company);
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
    const formatDateTime = (dateTimeStr: string) => {
        // Split the date and time parts
        const parts = dateTimeStr.split('::');

        if (parts.length < 2) {
            return 'Invalid date range'; // Handle case where format is incorrect
        }

        // Process each part
        const formattedParts = parts.map((part) => {
            // Parse the date-time string using moment
            const dateTime = moment(part.trim(), 'YYYY-MM-DD HH:mm');

            // Format the date-time
            return dateTime.format('DD MMM YYYY | HH:mm');
        });

        // Ensure the parts are in the correct order (start date first)
        return formattedParts.reverse().join(' To ');
    };

    // Render details using rowData...
    return (
        <div className="panel">
            {Data && (
                <div className="flex flex-wrap justify-center ">
                    {Data.booking_status == 'Assigned' && (
                        <div className="grid grid-cols-3">
                            <div>
                                <div className=" md:py-6 md:px-8  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time </td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time </td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                        </tr>
                                                        {/* <tr>
                                        <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                        <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                    </tr> */}
                                                        <tr>
                                                            <td className="mb-5 mr-5">Bus Priority Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.bus_type_priority_1}
                                                                <br />
                                                                {rowData.bus_type_priority_2}
                                                                <br />
                                                                {rowData.bus_type_priority_3}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Pickup City</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.pickup_city}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Drop City</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.drop_city}</td>
                                                        </tr>
                                                        {passengerData.map((passenger, index) => (
                                                            <React.Fragment key={index}>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Passenger Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                            </React.Fragment>
                                                        ))}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Pickup Time Range</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDateTime(rowData.time_range)}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.date_of_journey)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.status_company}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Preferred Bus</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.preferred_bus}</td>
                                                        </tr>
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason For Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_of_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="  md:py-2 md:px-8 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="overflow-x-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                                        </tr>
                                                        {Data && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Spoc Email:</td>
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
                            <div>
                                <div className="  md:py-6 md:px-8 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED BUS DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        {passengerData.map((passenger, index) => (
                                                            <React.Fragment key={index}>
                                                                <tr>
                                                                    <td className="mb-5 mr-5">Passenger Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                </tr>
                                                            </React.Fragment>
                                                        ))}
                                                        {Data && (
                                                            <tr>
                                                                <td className="mb-5 mr-5">Assign Date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.assign_time}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5">Bus Type</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.bus_type_allocated}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Operator Name</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.operator_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Seat Number</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.seat_number}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Ticket Number</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.ticket_number}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">PRN Number</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.pnr_number}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Operator Contact</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.operator_contact}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Boarding Point </td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.boarding_point_taxivaxi}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Boarding Date |Time </td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.pickup_datetime_taxivaxi)}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="md:py-2 md:px-8  ">
                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                    <table className="w-full table-auto table-striped">
                                                <tbody>
                                                {Company.map((CompanyData, index) => (
                                                        <React.Fragment key={index}>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Invoice Date</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.invoice_created)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Ticket Price</td>
                                                        <td className="mb-5 mr-5 table-cell">{CompanyData.total}</td>
                                                    </tr>
{/*                                                     
                                                    <tr>
                                                        <td className="mb-5 mr-5">Management Fee</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.bus_mgmt_fee}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">GST</td>
                                                        <td className="mb-5 mr-5 table-cell">{CompanyData.taxivaxi_tax_charge}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Sub Total</td>
                                                        <td className="mb-5 mr-5 table-cell">{CompanyData.sub_total}</td>
                                                    </tr>
                                                    
                                                    <tr>
                                                        <td className="mb-5 mr-5">Ticket</td>
                                                        <td className="mb-5 mr-5 table-cell">
                                                            <a href={CompanyData.ticket} target="blank">
                                                                {' '}
                                                                Click To Open
                                                            </a>
                                                        </td>
                                                    </tr> */}
                                                    <tr>
                                                        <td className="mb-5 mr-5">Invoice Status</td>
                                                        <td className="mb-5 mr-5 table-cell">{CompanyData.invoice_status_str}</td>
                                                    </tr>
                                                    </React.Fragment>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                                <div className="  md:py-6 md:px-8  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Company Comment</td>
                                                            <td className="mb-5 mr-5  table-cell">{rowData.comment_client}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxi_model_name}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className=" md:py-6 md:px-8  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        {passengerData.map((passenger, index) => (
                                                            <React.Fragment key={index}>
                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                    Passenger {index + 1}
                                                                </td>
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
                    {Data.booking_status == 'Pending Approval' && (
                        <div className="grid grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                <tbody>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_datetime)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                    </tr>
                                                    {/* <tr>
                                             <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                             <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                         </tr> */}
                                                    <tr>
                                                        <td className="mb-5 mr-5">Bus Priority Requested</td>
                                                        <td className="mb-5 mr-5 table-cell">
                                                            {rowData.bus_type_priority_1}
                                                            <br />
                                                            {rowData.bus_type_priority_2}
                                                            <br />
                                                            {rowData.bus_type_priority_3}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.pickup_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Drop City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.drop_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Bus</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.preferred_bus}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Boarding Point</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.boarding_point}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Time Range</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDateTime(rowData.time_range)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.date_of_journey)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.status_company}</td>
                                                    </tr>
                                                    {has_assessment_codes && (
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                                        </tr>
                                                    )}
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reason_of_booking}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="overflow-x-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                                        </tr>
                                                        {Data && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Spoc Email:</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                            </tr>
                                                        )}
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
                                                            <td className="mb-5 mr-5 table-cell">Company Comment</td>
                                                            <td className="mb-5 mr-5  table-cell">{rowData.comment_client}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxi_model_name}</td>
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
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        {passengerData.map((passenger, index) => (
                                                            <React.Fragment key={index}>
                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                    Passenger {index + 1}
                                                                </td>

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
                    {Data.booking_status == 'Approved' && (
                        <div className="grid grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                <tbody>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_datetime)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                    </tr>
                                                    {/* <tr>
                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                            <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                        </tr> */}
                                                    <tr>
                                                        <td className="mb-5 mr-5">Bus Priority Requested</td>
                                                        <td className="mb-5 mr-5 table-cell">
                                                            {rowData.bus_type_priority_1}
                                                            <br />
                                                            {rowData.bus_type_priority_2}
                                                            <br />
                                                            {rowData.bus_type_priority_3}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.pickup_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Drop City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.drop_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Bus</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.preferred_bus}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Boarding Point</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.boarding_point}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Time Range</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDateTime(rowData.time_range)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.date_of_journey)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.status_company}</td>
                                                    </tr>
                                                    {has_assessment_codes && (
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                                        </tr>
                                                    )}
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reason_of_booking}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="overflow-x-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                                        </tr>
                                                        {Data && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Spoc Email:</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                            </tr>
                                                        )}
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
                                                            <td className="mb-5 mr-5 table-cell">Company Comment</td>
                                                            <td className="mb-5 mr-5  table-cell">{rowData.comment_client}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxi_model_name}</td>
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
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        {passengerData.map((passenger, index) => (
                                                            <React.Fragment key={index}>
                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                    Passenger {index + 1}
                                                                </td>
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
                    {Data.booking_status == 'Accepted By TaxiVaxi' && (
                        <div className="grid grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                <tbody>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_datetime)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                    </tr>
                                                    {/* <tr>
                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                            <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                        </tr> */}
                                                    <tr>
                                                        <td className="mb-5 mr-5">Bus Priority Requested</td>
                                                        <td className="mb-5 mr-5 table-cell">
                                                            {rowData.bus_type_priority_1}
                                                            <br />
                                                            {rowData.bus_type_priority_2}
                                                            <br />
                                                            {rowData.bus_type_priority_3}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.pickup_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Drop City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.drop_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Bus</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.preferred_bus}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Boarding Point</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.boarding_point}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Time Range</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDateTime(rowData.time_range)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.date_of_journey)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.status_company}</td>
                                                    </tr>
                                                    {has_assessment_codes && (
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                                        </tr>
                                                    )}
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reason_of_booking}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="overflow-x-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                                        </tr>
                                                        {Data && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Spoc Email:</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                            </tr>
                                                        )}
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
                                                            <td className="mb-5 mr-5 table-cell">Company Comment</td>
                                                            <td className="mb-5 mr-5  table-cell">{rowData.comment_client}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxi_model_name}</td>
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
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        {passengerData.map((passenger, index) => (
                                                            <React.Fragment key={index}>
                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                    Passenger {index + 1}
                                                                </td>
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
                    {Data.booking_status == 'Invoice Cancelled' && (
                        <div className="grid grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                <tbody>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_datetime)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                    </tr>
                                                    {/* <tr>
                                             <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                             <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                         </tr> */}
                                                    <tr>
                                                        <td className="mb-5 mr-5">Bus Priority Requested</td>
                                                        <td className="mb-5 mr-5 table-cell">
                                                            {rowData.bus_type_priority_1}
                                                            <br />
                                                            {rowData.bus_type_priority_2}
                                                            <br />
                                                            {rowData.bus_type_priority_3}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.pickup_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Drop City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.drop_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Bus</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.preferred_bus}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Boarding Point</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.boarding_point}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Time Range</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDateTime(rowData.time_range)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.date_of_journey)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.booking_status}</td>
                                                    </tr>
                                                    {has_assessment_codes && (
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                                        </tr>
                                                    )}
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reason_of_booking}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="overflow-x-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                                        </tr>
                                                        {Data && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Spoc Email:</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="md:py-6 md:px-8  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        {Company.map((CompanyData, index) => (
                                                            <React.Fragment key={index}>
                                                                <tr>
                                                                    <td className="mb-5 mr-5">Invoice Date</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(rowData.invoice_created)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5">Ticket Price</td>
                                                                    <td className="mb-5 mr-5 table-cell">{CompanyData.total}</td>
                                                                </tr>

                                                                {/* <tr>
                                                        <td className="mb-5 mr-5">Management Fee</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.bus_mgmt_fee}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">GST</td>
                                                        <td className="mb-5 mr-5 table-cell">{CompanyData.taxivaxi_tax_charge}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Sub Total</td>
                                                        <td className="mb-5 mr-5 table-cell">{CompanyData.sub_total}</td>
                                                    </tr> */}

                                                                {/* <tr>
                                                        <td className="mb-5 mr-5">Ticket</td>
                                                        <td className="mb-5 mr-5 table-cell">
                                                            <a href={CompanyData.ticket} target="blank">
                                                                {' '}
                                                                Click To Open
                                                            </a>
                                                        </td>
                                                    </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5">Invoice Status</td>
                                                                    <td className="mb-5 mr-5 table-cell">{CompanyData.invoice_status_str}</td>
                                                                </tr>
                                                            </React.Fragment>
                                                        ))}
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
                                                            <td className="mb-5 mr-5 table-cell">Company Comment</td>
                                                            <td className="mb-5 mr-5  table-cell">{rowData.comment_client}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxi_model_name}</td>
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
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        {passengerData.map((passenger, index) => (
                                                            <React.Fragment key={index}>
                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                    Passenger {index + 1}
                                                                </td>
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
                    {Data.booking_status == 'Rejected By TaxiVaxi' && (
                        <div className="grid grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                <tbody>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_datetime)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                    </tr>
                                                    {/* <tr>
                                             <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                             <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                         </tr> */}
                                                    <tr>
                                                        <td className="mb-5 mr-5">Bus Priority Requested</td>
                                                        <td className="mb-5 mr-5 table-cell">
                                                            {rowData.bus_type_priority_1}
                                                            <br />
                                                            {rowData.bus_type_priority_2}
                                                            <br />
                                                            {rowData.bus_type_priority_3}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.pickup_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Drop City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.drop_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Bus</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.preferred_bus}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Boarding Point</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.boarding_point}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Time Range</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDateTime(rowData.time_range)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.date_of_journey)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.status_company}</td>
                                                    </tr>
                                                    {has_assessment_codes && (
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                                        </tr>
                                                    )}
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reason_of_booking}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="overflow-x-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                                        </tr>
                                                        {Data && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Spoc Email:</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                            </tr>
                                                        )}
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
                                                            <td className="mb-5 mr-5 table-cell">Company Comment</td>
                                                            <td className="mb-5 mr-5  table-cell">{rowData.comment_client}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxi_model_name}</td>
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
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        {passengerData.map((passenger, index) => (
                                                            <React.Fragment key={index}>
                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                    Passenger {index + 1}
                                                                </td>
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
                    {Data.booking_status == 'Rejected By Approver' && (
                        <div className="grid grid-cols-3">
                            <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                    <div className="py-7 px-6 cards-top-border">
                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                            <table className="w-full table-auto table-striped">
                                                <tbody>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_datetime)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                                    </tr>
                                                    {/* <tr>
                                             <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                             <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                         </tr> */}
                                                    <tr>
                                                        <td className="mb-5 mr-5">Bus Priority Requested</td>
                                                        <td className="mb-5 mr-5 table-cell">
                                                            {rowData.bus_type_priority_1}
                                                            <br />
                                                            {rowData.bus_type_priority_2}
                                                            <br />
                                                            {rowData.bus_type_priority_3}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.pickup_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Drop City</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.drop_city}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Bus</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.preferred_bus}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Preferred Boarding Point</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.boarding_point}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Time Range</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDateTime(rowData.time_range)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.date_of_journey)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.status_company}</td>
                                                    </tr>
                                                    {has_assessment_codes && (
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                                        </tr>
                                                    )}
                                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.reason_of_booking}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="overflow-x-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Name </td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Spoc Mobile Number:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                                        </tr>
                                                        {Data && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Spoc Email:</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                            </tr>
                                                        )}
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
                                                            <td className="mb-5 mr-5 table-cell">Company Comment</td>
                                                            <td className="mb-5 mr-5  table-cell">{rowData.comment_client}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxi_model_name}</td>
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
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        {passengerData.map((passenger, index) => (
                                                            <React.Fragment key={index}>
                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                    Passenger {index + 1}
                                                                </td>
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
            )}
        </div>
    );
};

export default ActveUnassignBustDetail;
