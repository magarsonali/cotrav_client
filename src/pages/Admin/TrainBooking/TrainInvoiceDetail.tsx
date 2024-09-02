import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { API_BASE_URL } from '../../API';
import useAuth from '../../UseAuth';
interface Passenger {
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;
    // Add other properties if needed
}
interface Company {
    total_ex_surcharge: string;
    surcharge: string;
    created:string;
    taxivaxi_charge: string;
    taxivaxi_tax_charge: string;
    ticket: string;
    sub_total: string;
    invoice_status_str : string;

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
}

const UnbilledTrainDetail : React.FC = () => {
    useAuth();
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [companyData, setCompanyData] = useState<Company[]>([]);

    const [Data, setData] = useState<PackageData>();
    const access_token = sessionStorage.getItem('access_token');
    const has_assessmebt_codes=sessionStorage.getItem('has_assessment_codes')=='1';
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

                    const response = await fetch(`${API_BASE_URL}/trains/viewTrainBookingTaxivaxi`, {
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
                    // console.log(data);
                    const bookings = responseData.response.BookingDetail.People;
                    // console.log('Passenger Data:', bookings); // Add this line to debug
                    const company = responseData.response.BookingDetail.InvoiceDetail;
                    // console.log(company);
                    setData(data);

                    setPassengerData(bookings);
                    setCompanyData(company);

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
                <div className="grid  lg:grid-cols-3">
                    <div>
                <div className="md:py-6 md:px-8  ">
                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                <table className="w-full table-auto table-striped">
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5">Booking ID</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Booking Date | Time</td>
                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_datetime)}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Approval Date | Time</td>
                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.auth_accept_time)}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Coach Priority Requested</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.coach_type_priority_1}<br/>{rowData.coach_type_priority_2}<br/>{rowData.coach_type_priority_3}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Pickup City</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.from_city}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Drop City</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.to_city}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Preferred Boarding Point</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.boarding_point}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Preferred Trains</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.preferred_trains}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Pickup Date | Time</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.date_of_journey}</td>
                                            </tr>

                                            <tr>
                                                <td className="mb-5 mr-5">Booking Status</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.booking_status}</td>
                                            </tr>
                                            {has_assessmebt_codes &&(
                                                    <tr>
                                                        <td className="mb-5 mr-5">Assessment Code</td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                                    </tr>
                                                    )}
                                            <tr>
                                                <td className="mb-5 mr-5">Reason for Booking</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.reason_of_booking}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:py-2 md:px-8 ">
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
                    <div className=" grid-rows-3">
                    <div className="md:py-6 md:px-8  ">
                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                <table className="w-full table-auto table-striped">
                                            <tbody>
                                            {companyData.map((Company, index) => (
                                                    <React.Fragment key={index}>
                                                <tr>
                                                    <td className="mb-5 mr-5">Invoice Date | Time</td>
                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Company.created)}</td>
                                                </tr>
                                                
                                                        <tr>
                                                            <td className="mb-5 mr-5">Ticket Price</td>
                                                            <td className="mb-5 mr-5 table-cell">{Company.total_ex_surcharge}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Payment Gateway Charge</td>
                                                            <td className="mb-5 mr-5 table-cell">{Company.surcharge}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Management Fee</td>
                                                            <td className="mb-5 mr-5 table-cell">{Company.taxivaxi_charge}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">GST</td>
                                                            <td className="mb-5 mr-5 table-cell">{Company.taxivaxi_tax_charge}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Sub Total</td>
                                                            <td className="mb-5 mr-5 table-cell">{Company.sub_total}</td>
                                                        </tr>
                                                        <tr>
                                                                <td className="mb-5 mr-5">Ticket</td>
                                                                <td className="mb-5 mr-5 table-cell">{Company.ticket ? (
                                                                  <a href={Company.ticket} target="blank" style={{color:'blue'}}>
                                                                  {' '}
                                                                  Click To Open
                                                              </a>
                                                                ) : (
                                                                    <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                )}
                                                                </td>
                                                            </tr>
                                                    
                                                <tr>
                                                    <td className="mb-5 mr-5">Invoice Status</td>
                                                    <td className="mb-5 mr-5 table-cell">{Company.invoice_status_str}</td>
                                                </tr>
                                                </React.Fragment>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    <div className="md:py-2 md:px-8  ">
                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED VEHICLE DETAILS</h5>
                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                <table className="w-full table-auto table-striped">
                                            <tbody>
                                                <tr>
                                                    <td className="mb-5 mr-5">Assign Date | Time</td>
                                                    <td className="mb-5 mr-5 table-cell">{formatDate(rowData.taxivaxi_assign_time)}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Coach Type</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.coach_type_allocated}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Train Name</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.train_name}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Train Number</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.train_number}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Quota Used</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.quota}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">PRN Number</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.pnr_number}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Boarding Time</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.boarding_point}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Boarding Date Time </td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.pickup_datetime_taxivaxi}</td>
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

                    <div className=" grid-rows-2">
                   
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
                                                        <td colSpan={2} className="mb-5 mt-5 nav-color w-5 h-8" style={{ backgroundColor: "#785eff" }}>Passenger {index + 1}</td>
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
            </div>
        </div>
    );
};

export default UnbilledTrainDetail;
