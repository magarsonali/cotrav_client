
import React from 'react';
import { useLocation } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';

import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';
import IconLoader from '../../../components/Icon/IconLoader';

interface Passenger{
    people_name: string;
    people_email: string;
    people_contact: string;

}
interface PackageData{
    boarding_point: string;
    is_invoice: string;
    taxivaxi_tax_charge:string;
    created: string;
    pnr_number: string;
    ticket_number: string;
    operator_contact: string;
    pickup_datetime_taxivaxi: string;
    boarding_point_taxivaxi: string;
    time_range: string;
    bus_type_priority_3: string;
    bus_type_priority_2:string;
    bus_type_priority_1: string;
    reason_of_booking: string;
    auth_accept_time: string;
    operator_name: string;
    bus_type_allocated: string;
    taxivaxi_assign_time: string;
    approved_date: string;
    city: string;
    reason_booking: string;
    status: string;

}
interface Invoice{
    invoice_status_str: string;
    total:string;
    
}
const ArchivedBusDetail = () => {
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData]=useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const [Package, setPackage] = useState('');
    const [InvoiceData , setInvoiceData] = useState<Invoice[]>([]);

    const [loading, setLoading] = useState(true); // State to track loading
    const has_assessment_codes = sessionStorage.getItem('has_assesssment_codes')=='1';
    const access_token = sessionStorage.getItem("access_token");
    //console.log(rowData);
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                if(access_token){
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8';
               
                const booking_id = rowData.booking_id;
                // console.log(booking_id);
                console.log(booking_id);
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', booking_id);

                const response = await fetch(`https://demo.taxivaxi.com/api/bus/viewBusBookingTaxivaxi`, {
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
                // console.log(data);
                const bookings = responseData.response.BookingDetail.People;
                const Invoice = responseData.response.BookingDetail.InvoiceDetail;
                setData(data);
                setInvoiceData(Invoice);
                setPassengerData(bookings);

                // if (Array.isArray(bookings)) {
                //     setPassengerData(bookings[0]?.People || []);
                // } else {
                //     console.error('Error: Response data is not an array');
                // }
            } 
            setLoading(false);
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
      
        // Check if the date is invalid
        if (isNaN(date.getTime())) {
          return 'Invalid date';
        }
      
        // Format date part
        const dateOptions: Intl.DateTimeFormatOptions = {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        };
        const formattedDate = date.toLocaleDateString('en-GB', dateOptions);
      
        // Format time part
        const timeOptions: Intl.DateTimeFormatOptions = {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true, // Use 12-hour format with AM/PM
        };
        const formattedTime = date.toLocaleTimeString('en-GB', timeOptions);
      
        // Combine date and time with a separator
        return `${formattedDate} - ${formattedTime}`;
      };
      
      
      const formatDateTime = (dateTimeStr:string) => {
        // Split the date and time parts
        const parts = dateTimeStr.split('::');
    
        if (parts.length < 2) {
            return ''; // Handle case where format is incorrect
        }
    
        // Process each part
        const formattedParts = parts.map(part => {
            // Split the part into date and time
            const [datePart, timePart] = part.trim().split(' ');
    
            // Parse the date
            const date = new Date(datePart);
    
            // Format the date
            const formattedDate = date.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });
    
            // Return formatted date and time
            return `${formattedDate} ${timePart}` ;
        });
    
        // Join the formatted parts with the original delimiter
        return formattedParts.join(' To ');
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
          case 'Pending':
            case 'Initiated':
            return 'text-orange-500'; // orange color class
          case 'Rejected By Approver':
            case 'Rejected By TaxiVaxi':
                case 'Cancelled':
                    case 'Rejected':
            case'Cancelled By SPOC':
            return 'text-red-500'; // red color class
        //   default:
        //     return 'text-black'; // default color
        }
      };
    // Render details using rowData...
    return (

        <div className="panel">
             {Data &&(
                <div>
                       {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                <div>
            {Data &&(
        <div className="flex flex-wrap justify-center "> 
            
                {Data.status === 'Assigned' &&(
                    <div className='grid md:grid-cols-3 lg:grid-cols-3'>
        <div>
            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                     <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                         <div className="py-7 px-6 cards-top-border">
                             <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                             <div className="overflow-x-auto  table-bordered table-striped">
                                 <table className="w-full table-auto table-striped">
                                     {Data &&(
                                         <tbody>
                                             <tr>
                                                 <td className="mb-5 mr-5">Booking ID</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                             </tr>
                                             {/* <tr>
                                                 <td className="mb-5 mr-5">Booking Reason</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.booking_type}</td>
                                             </tr> */}
                                             <tr>
                                                 <td className="mb-5 mr-5">Booking Date | Time</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.booking_date}</td>
                                             </tr>
                                             <tr>
                                                 <td className="mb-5 mr-5">Approval Date | Time</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.auth_accept_time}</td>
                                             </tr>
                                             <tr>
                                                <td className="mb-5 mr-5">Bus Priority Requested</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.bus_type_priority_1}<br/>{Data.bus_type_priority_2}<br/>{Data.bus_type_priority_3}</td>
                                            </tr>
                                             <tr>
                                                 <td className="mb-5 mr-5">Usage Type</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                             </tr>
                                             <tr>
                                                 <td className="mb-5 mr-5">Pickup Location</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                             </tr>
                                             <tr>
                                                 <td className="mb-5 mr-5">Drop Location</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                             </tr>
                                             <tr>
                                                <td className="mb-5 mr-5">Preferred Boarding Point</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.boarding_point_taxivaxi}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Pickup Time Range</td>
                                                <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Pickup Date | Time</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.pickup_datetime_taxivaxi}</td>
                                            </tr>
                                            <tr>
                                                        <td className="mb-5 mr-5">Booking Status</td>
                                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                    </tr>
                                            {has_assessment_codes && (
                                            <tr>
                                                <td className="mb-5 mr-5">Assessment Code</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                            </tr>
                                            )}
                                            <tr>
                                                <td className="mb-5 mr-5">Reason Of Booking</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                            </tr>
                                         </tbody>
                                     )}
                                 </table>
                             </div>
                         </div>
                     </div>
                 </div>
                 {Data.is_invoice=== '1' &&(
                 <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 " >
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
                 )}
                 </div>
                 <div>
                 <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                            <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                <div className="py-7 px-6 cards-top-border">
                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED BUS DETAILS</h5>
                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                        <table className=" w-full table-auto table-striped">
                                            <tbody>
                                                <tr>
                                                    <td className="mb-5 mr-5">Assign Date | Time</td>
                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_assign_time)}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Bus Type</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.bus_type_allocated}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Operator Name</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.operator_name}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Seat Number</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.seat_number}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Ticket Number</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.ticket_number}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">PRN Number</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.pnr_number}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Operator Contact</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.operator_contact}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Boarding Point</td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point_taxivaxi}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Boarding Date </td>
                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_datetime_taxivaxi}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {Data.is_invoice=== '1' &&(
                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                            <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                <div className="py-5 px-6 cards-top-border">
                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                        <table className="w-full table-auto table-striped">
                                        {InvoiceData.map((invoice, index) => (
                                                    <React.Fragment key={index}>
                                            <tbody>
                                                <tr>
                                                    <td className="mb-5 mr-5">Invoice Date | Time</td>
                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Ticket Price</td>
                                                    <td className="mb-5 mr-5 table-cell">{invoice.total}</td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">GST</td>
                                                    <td className="mb-5 mr-5">{Data.taxivaxi_tax_charge}</td>
                                                </tr>

                                                <tr>
                                                    <td className="mb-5 mr-5">Ticket</td>
                                                    <td className="mb-5 mr-5 table-cell">{rowData.ticket ? (
                                                                  <a href={rowData.ticket} target="blank" style={{color:'blue'}}>
                                                                  {' '}
                                                                  Click To Open
                                                              </a>
                                                                ) : (
                                                                    <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                )}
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
                        )}
                        {Data.is_invoice==='0' &&(
                         <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 " >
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
                        )}
                    </div>
              
            <div>
            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 " >
                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                    <div className="py-7 px-6 cards-top-border">
                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                            <table className="w-full table-auto table-striped">
                        {passengerData.map((passenger, index) => (
                                        <React.Fragment key={index}>
                                <tbody>
                                <tr><td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{textAlign:'center'}}>Passenger {index + 1}</td></tr>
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
                )}
                {rowData.status === 'Rejected' &&(
                  <div className='grid md:grid-cols-3 lg:grid-cols-3'>
                  <div>
                      <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                               <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                   <div className="py-7 px-6 cards-top-border">
                                       <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                       <div className="overflow-x-auto  table-bordered table-striped">
                                           <table className="w-full table-auto table-striped">
                                               {Data &&(
                                                   <tbody>
                                                       <tr>
                                                           <td className="mb-5 mr-5">Booking ID</td>
                                                           <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                       </tr>
                                                       {/* <tr>
                                                           <td className="mb-5 mr-5">Booking Reason</td>
                                                           <td className="mb-5 mr-5 table-cell">{rowData.booking_type}</td>
                                                       </tr> */}
                                                       <tr>
                                                           <td className="mb-5 mr-5">Booking Date | Time</td>
                                                           <td className="mb-5 mr-5 table-cell">{rowData.booking_date}</td>
                                                       </tr>
                                                       <tr>
                                                           <td className="mb-5 mr-5">Approval Date | Time</td>
                                                           <td className="mb-5 mr-5 table-cell">{Data.auth_accept_time}</td>
                                                       </tr>
                                                       <tr>
                                                          <td className="mb-5 mr-5">Bus Priority Requested</td>
                                                          <td className="mb-5 mr-5 table-cell">{Data.bus_type_priority_1}<br/>{Data.bus_type_priority_2}<br/>{Data.bus_type_priority_3}</td>
                                                      </tr>
                                                       <tr>
                                                           <td className="mb-5 mr-5">Usage Type</td>
                                                           <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                                       </tr>
                                                       <tr>
                                                           <td className="mb-5 mr-5">Pickup Location</td>
                                                           <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                       </tr>
                                                       <tr>
                                                           <td className="mb-5 mr-5">Drop Location</td>
                                                           <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                                       </tr>
                                                       <tr>
                                                          <td className="mb-5 mr-5">Preferred Boarding Point</td>
                                                          <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                      </tr>
                                                      <tr>
                                                          <td className="mb-5 mr-5">Pickup Time Range</td>
                                                          <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                      </tr>
                                                      <tr>
                                                          <td className="mb-5 mr-5">Pickup Date | Time</td>
                                                          <td className="mb-5 mr-5 table-cell">{Data.pickup_datetime_taxivaxi}</td>
                                                      </tr>
                                                      <tr>
                                                                  <td className="mb-5 mr-5">Booking Status</td>
                                                                  <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                              </tr>
                                                      {has_assessment_codes && (
                                                      <tr>
                                                          <td className="mb-5 mr-5">Assessment Code</td>
                                                          <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                                      </tr>
                                                      )}
                                                      <tr>
                                                          <td className="mb-5 mr-5">Reason Of Booking</td>
                                                          <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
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
                         
                                  
                                   <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 " >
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
                              </div>
                        
                      <div>
                      <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 " >
                          <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                              <div className="py-7 px-6 cards-top-border">
                                  <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                  <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                      <table className="w-full table-auto table-striped">
                                  {passengerData.map((passenger, index) => (
                                                  <React.Fragment key={index}>
                                          <tbody>
                                          <tr><td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{textAlign:'center'}}>Passenger {index + 1}</td></tr>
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
                )}
                {Data.status === 'Pending' &&(
                     <div className='grid md:grid-cols-3 lg:grid-cols-3'>
                     <div>
                         <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5  ">
                                  <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                      <div className="py-7 px-6 cards-top-border">
                                          <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                          <div className="overflow-x-auto  table-bordered table-striped">
                                              <table className="w-full table-auto table-striped">
                                                  {Data &&(
                                                      <tbody>
                                                          <tr>
                                                              <td className="mb-5 mr-5">Booking ID</td>
                                                              <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                          </tr>
                                                          {/* <tr>
                                                              <td className="mb-5 mr-5">Booking Reason</td>
                                                              <td className="mb-5 mr-5 table-cell">{rowData.booking_type}</td>
                                                          </tr> */}
                                                          <tr>
                                                              <td className="mb-5 mr-5">Booking Date | Time</td>
                                                              <td className="mb-5 mr-5 table-cell">{rowData.booking_date}</td>
                                                          </tr>
                                                          <tr>
                                                              <td className="mb-5 mr-5">Approval Date | Time</td>
                                                              <td className="mb-5 mr-5 table-cell">{Data.auth_accept_time}</td>
                                                          </tr>
                                                          <tr>
                                                             <td className="mb-5 mr-5">Bus Priority Requested</td>
                                                             <td className="mb-5 mr-5 table-cell">{Data.bus_type_priority_1}<br/>{Data.bus_type_priority_2}<br/>{Data.bus_type_priority_3}</td>
                                                         </tr>
                                                          <tr>
                                                              <td className="mb-5 mr-5">Usage Type</td>
                                                              <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                                          </tr>
                                                          <tr>
                                                              <td className="mb-5 mr-5">Pickup Location</td>
                                                              <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                          </tr>
                                                          <tr>
                                                              <td className="mb-5 mr-5">Drop Location</td>
                                                              <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                                          </tr>
                                                          <tr>
                                                             <td className="mb-5 mr-5">Preferred Boarding Point</td>
                                                             <td className="mb-5 mr-5 table-cell">{Data.boarding_point}</td>
                                                         </tr>
                                                         <tr>
                                                             <td className="mb-5 mr-5">Pickup Time Range</td>
                                                             <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                         </tr>
                                                         <tr>
                                                             <td className="mb-5 mr-5">Pickup Date | Time</td>
                                                             <td className="mb-5 mr-5 table-cell">{Data.pickup_datetime_taxivaxi}</td>
                                                         </tr>
                                                         <tr>
                                                                     <td className="mb-5 mr-5">Booking Status</td>
                                                                     <td className={`mb-5 mr-5 table-cell ${getStatusClass(rowData.status)}`}>{rowData.status}</td>
                                                                 </tr>
                                                         {has_assessment_codes && (
                                                         <tr>
                                                             <td className="mb-5 mr-5">Assessment Code</td>
                                                             <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                                         </tr>
                                                         )}
                                                         <tr>
                                                             <td className="mb-5 mr-5">Reason Of Booking</td>
                                                             <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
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
                            
                                     
                                      <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 " >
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
                                 </div>
                           
                         <div>
                         <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 " >
                             <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                 <div className="py-7 px-6 cards-top-border">
                                     <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                     <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                         <table className="w-full table-auto table-striped">
                                     {passengerData.map((passenger, index) => (
                                                     <React.Fragment key={index}>
                                             <tbody>
                                             <tr><td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{textAlign:'center'}}>Passenger {index + 1}</td></tr>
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
                )}
            </div>
     
            )}
            </div>
            )}
            </div>
            )}
        </div>
    );
};

export default ArchivedBusDetail;