import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { API_BASE_URL } from '../../API';
import useAuth from '../../UseAuth';
import IconLoader from '../../../components/Icon/IconLoader';
interface Passenger {
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;
    id:string;
    // Add other properties if needed
}

interface PackageData {
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    hour_rate: string;
    base_rate: string;
    user_email:string;
    total:string;
    tax_on_room: string;
    taxivaxi_charge:string;
    sub_total:string;
    invoice_status_str:string;
    taxivaxi_tax_charge:string;
    voucher: string;
    trip_type:string;

}

const PendingSpocApprovalFlightDetail : React.FC = () => {
    useAuth();
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [returnFlight, setReturnFlight] = useState<any[]>([]); // Define state for return flight
    const [Flight, setFlight] = useState<any[]>([]); // Define state for return flight
    // const [companyData, setCompanyData] = useState<Company[]>([]);
    const [loading, setLoading] = useState(true); // State to track loading
    const [Data, setData] = useState<PackageData>();
    const access_token = localStorage.getItem('approver2_access_token');
    const has_assessment_codes=localStorage.getItem('approver2_has_assessment_codes')=='1';
    const [Ticket, setTicket] = useState<any[]>([]); 
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true); // Set loading state to true while fetching data
                if (access_token) {
                    const booking_id = rowData.id;
    
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('booking_id', booking_id);
    
                    const response = await fetch(`${API_BASE_URL}/flights/viewFlightBooking`, {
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
                    const return_flight = data.ReturnFlights; // Assuming this comes from API response
                    setReturnFlight(return_flight); 
                    const flights = data.Flights;
                    setFlight(flights);
                    const passenger = flights[0].passenger_data;
                    const bookings = responseData.response.BookingDetail.People;
    
                    setData(data);
                    setPassengerData(bookings);
                    setTicket(passenger);  // Ensure Ticket is set to an array, not a string
                    setLoading(false); // Set loading state to false after fetching data
                }
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false); // Set loading state to false in case of error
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
    const getStatusClass = (status:any) => {
        switch (status) {
          case 'Approved':
          case 'Assigned':
            case'Invoice Created':
            return 'text-green-500'; // green color class
          case 'Active':
            case 'Accepted By TaxiVaxi':
                
            return 'text-blue-500'; // blue color class
          case 'Pending Approval':
          case 'Approved':
            case 'Pending for Approval':
            return 'text-orange-500'; // orange color class
          case 'Rejected By Approver':
            case 'Rejected By TaxiVaxi':
                case 'Cancelled':
            case'Cancelled By SPOC':
            case 'Rejected | Approver':
            return 'text-red-500'; // red color class
          default:
            return 'text-black'; // default color
        }
      };
    return (
        <div className="panel">
               {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
        <div className="flex flex-wrap justify-center ">
            {Data && (
            <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
               <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                  <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none " >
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
                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time	</td>
                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_datetime)}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time	</td>
                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.usage_type}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">From</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.from_city}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">To</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.to_city}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Flight Type</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.flight_type}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Trip Type</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.trip_type}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Seat Type	</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.seat_type}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Preferred Flight</td>
                                        <td className="mb-5 mr-5 table-cell">{rowData.preferred_flight}</td>
                                    </tr>
                                    <tr>
                                        <td className="mb-5 mr-5 table-cell">Departure Date</td>
                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.departure_date)}</td>
                                    </tr>
                                    <tr>
                                                        <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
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
  
                <div className=" grid-rows-3">
                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                  <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none " >
                      <div className="py-7 px-6 cards-top-border">
  
                          <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                          <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                          <table className=" w-full table-auto table-striped">
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Name </td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell"> Email</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Contact</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                  <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none " >
                      <div className="py-7 px-6 cards-top-border">
  
                          <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED FLIGHT DETAILS</h5>
                          <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                          <table className=" w-full table-auto table-striped">
                                        <tbody>
                                        {Data && (
                                                    <tbody>
                                                        {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Assign Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_assign_time)}</td>
                                                        </tr> */}
                                                        <tr>
                                                            <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                Onward Jounery Details
                                                            </td>
                                                        </tr>
                                                        {Flight && Flight.length > 0 ? (
                                                            Flight.map((flight: any, index: number) => (
                                                                <React.Fragment key={index}>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">From City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{flight.from_city || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">To City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{flight.to_city || 'NA'}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Arrives Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{flight.arrival_datetime ? formatDate(flight.arrival_datetime) : 'N/A'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Departure Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{flight.departure_datetime ? formatDate(flight.departure_datetime) : 'N/A'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Flight Name</td>
                                                                        <td className="mb-5 mr-5 table-cell">{flight.flight_name || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Flight Number</td>
                                                                        <td className="mb-5 mr-5 table-cell">{flight.flight_no || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">PNR Number</td>
                                                                        <td className="mb-5 mr-5 table-cell">{flight.pnr_no || ''}</td>
                                                                    </tr>
                                                                </React.Fragment>
                                                            ))
                                                        ) : (
                                                            <tr>
                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                    No Journey Details Available
                                                                </td>
                                                            </tr>
                                                        )}
                                                        {Data.trip_type === 'Round Trip' && (
                                                            <>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                        Return Journey Details
                                                                    </td>
                                                                </tr>
                                                                {returnFlight && returnFlight.length > 0 ? (
                                                                    returnFlight.map((flight: any, index: number) => (
                                                                        <React.Fragment key={index}>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">From City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{flight.from_city || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">To City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{flight.to_city || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Arrives Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{flight.arrival_datetime ? formatDate(flight.arrival_datetime) : 'N/A'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Departure Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{flight.departure_datetime ? formatDate(flight.departure_datetime) : 'N/A'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Flight Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{flight.flight_name || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Flight Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{flight.flight_no || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">PNR Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{flight.pnr_no || ''}</td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))
                                                                ) : (
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
                                                                            No Return Journey Details Available
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                            </>
                                                        )}
                                                    </tbody>
                                                )}
                                            
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                  <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none " >
                      <div className="py-7 px-6 cards-top-border">
  
                          <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                          <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                          <table className="w-full table-auto table-striped">
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Company Comment</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.comment_client}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_comment}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
  
                <div className="grid-rows-2">
                <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                  <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none " >
                      <div className="py-7 px-6 cards-top-border">
  
                          <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                          <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                        {passenger.id_proof_type} | {passenger.id_proof_no}
                    </td>
                </tr>

                {/* Find the matching ticket for this passenger */}
                {Ticket.filter(ticket => ticket.people_id === passenger.id).map((ticket:any, ticketIndex:any) => (
                    <tr key={ticketIndex}>
                        <td className="mb-5 mr-5 table-cell">Ticket Number</td>
                        <td className="mb-5 mr-5 table-cell">{ticket.ticket_no}</td>
                    </tr>
                ))}
            </React.Fragment>
        ))}
    </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="py-4 px-6  md:py-6 md:px-8 lg:py-8 lg:px-10 ">
                  <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none " >
                      <div className="py-5 px-6 cards-top-border">
  
                          <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                          <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                          <table className="w-full table-auto table-striped">
                                        <tbody>
                                        
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Invoice Date | Time</td>
                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.created)}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Ticket Price</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                            </tr>
                                            {/* <tr>
                                                <td className="mb-5 mr-5 table-cell">Management Fees</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_charge}</td>
                                            </tr> */}
                                           
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Voucher</td>
                                                <td className="mb-5 mr-5 table-cell"><a href={Data.voucher} target='blank' style={{color:'blue'}}> Click To Open</a></td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5 table-cell">Invoice Status</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                            </tr>
                                                    
                                           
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

export default PendingSpocApprovalFlightDetail;
