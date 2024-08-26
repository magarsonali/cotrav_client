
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
    is_invoice: string;
    night_rate:string;
    driver: string;
    extras: string;
    tax: string;
    total: string;
    approved_date: string;
    extra_kms_charge: string;
    drop_time: string;
    drop_date: string;
    pickup_time: string;
    pickup_date: string;
    kms_done: string;
    base_rate:string;
    hour_rate: string;
    km_rate: string;
    hours:string;
    kms: string;
    reason_booking: string;
    taxi_type_name: string;
    tv_accept_reject_date: string;
    status:string;
    rate_name:string;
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
    const [Package, setPackage] = useState('');
    const has_assessment_codes = sessionStorage.getItem('has_assesssment_codes')=='1';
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

                const response = await fetch(`https://demo.taxivaxi.com/api/employee/viewBookingTaxiVaxi`, {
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
                 console.log(passengerData);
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
    // const formatDate = (dateString: string) => {
    //     const date = new Date(dateString);
    //     const options: Intl.DateTimeFormatOptions = {
    //       day: '2-digit',
    //       month: 'short',
    //       year: 'numeric',
    //       hour: '2-digit',
    //       minute: '2-digit',
    //       hour12: true,
    //     };
    //     const formattedDate = date.toLocaleDateString('en-GB', options).replace(',', '');
    //     return formattedDate;
    // };
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        };
        return date.toLocaleDateString('en-GB', options);
      };
      const formatTime = (timeOrDateString: string) => {
        // Check if the input is only time (e.g., "14:30") or a full date string
        const isTimeOnly = timeOrDateString.includes(':') && !timeOrDateString.includes('T');
      
        if (isTimeOnly) {
          // If it's only time, manually format it
          const [hours, minutes] = timeOrDateString.split(':').map(Number);
          const ampm = hours >= 12 ? 'PM' : 'AM';
          const formattedHours = hours % 12 || 12;
      
          return `${formattedHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${ampm}`;
        } else {
          // If it's a full date string, format using Intl.DateTimeFormat
          const date = new Date(timeOrDateString);
          const options: Intl.DateTimeFormatOptions = {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          };
          return date.toLocaleTimeString('en-GB', options);
        }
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
        <div className="flex flex-wrap justify-center "> 
            
                {Data.status === 'Assigned' &&(
                    <div className='grid grid-cols-3'>
        <div>
            <div className="  md:py-6 md:px-8  ">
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
                                                 <td className="mb-5 mr-5 table-cell">{formatDate(Data.approved_date)} | {formatTime(Data.approved_date)}</td>
                                             </tr>
                                             <tr>
                                                 <td className="mb-5 mr-5">Usage Type</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                             </tr>
                                             <tr>
                                                 <td className="mb-5 mr-5">Taxi Type</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                             </tr>
                                             {Package==='Local' &&  (
                                            <tr>
                                                <td className="mb-5 mr-5">Package</td>
                                                <td className="mb-5 mr-5">{Data.rate_name}</td>
                                            </tr>
                                            )}
     
                                             <tr>
                                                 <td className="mb-5 mr-5">City</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.city}</td>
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
                                                 <td className="mb-5 mr-5">Pickup Date | Time</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.pickup_datetime}</td>
                                             </tr>
                                             <tr>
                                                <td className="mb-5 mr-5">Booking Status</td>
                                                <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                            </tr>
                                             {has_assessment_codes && (
                                             <tr>
                                                 <td className="mb-5 mr-5">Assessment Code</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                             </tr>
                                             )}
                                             <tr>
                                                 <td className="mb-5 mr-5"> Reason For Booking</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                             </tr>
                                         </tbody>
                                     )}
                                 </table>
                             </div>
                         </div>
                     </div>
                 </div>
                 <div className="md:py-6 md:px-8" >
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
                 <div className=" md:py-6 md:px-8 ">
                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                    <table className="w-full table-auto table-striped">
                                        {Data &&(
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5">Package Name</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Kms Included</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Hours Included</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Extra Km Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Extra Hour Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Night Rate</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.night_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Base Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                            </tr>
                                        </tbody>
                                        )}
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    {Data.is_invoice=== '1' &&(
                    <div className="md:py-6 md:px-8">
                            <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                <div className="py-5 px-6 cards-top-border">
                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                        <table className="w-full table-auto table-striped">
                                            {Data &&(
                                                <tbody>
                                                    
                                                    <tr>
                                                        <td className="mb-5 mr-5">Total Km</td>
                                                        <td className="mb-5 mr-5">{Data.kms_done}</td>
                                                    </tr>
                                                  
                                                    <tr>
                                                        <td className="mb-5 mr-5">Pickup Time</td>
                                                        <td className="mb-5 mr-5">
                                                            {formatDate(Data.pickup_date)}  | {formatTime(Data.pickup_time)}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Drop Time</td>
                                                        <td className="mb-5 mr-5">
                                                            {formatDate(Data.drop_date)}  |  {formatTime(Data.drop_time)}
                                                        </td>
                                                    </tr>
    
                                                    <tr>
                                                        <td className="mb-5 mr-5">Base Rate</td>
                                                        <td className="mb-5 mr-5">{Data.base_rate}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Extra Km Charge</td>
                                                        <td className="mb-5 mr-5">{Data.extra_kms_charge}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Driver Charge</td>
                                                        <td className="mb-5 mr-5">{Data.driver}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Others(Parking, Toll, etc)</td>
                                                        <td className="mb-5 mr-5">{Data.extras}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Reimbursement Tax</td>
                                                        <td className="mb-5 mr-5">{Data.tax}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Total Amount</td>
                                                        <td className="mb-5 mr-5">{Data.total}</td>
                                                    </tr>
                                                    
                                                </tbody>
                                            )}
                                            </table>
                                        </div>
                                    </div>
                                </div>
                          </div> 
                    )}
         
            </div>
            <div>
            <div className="md:py-6 md:px-8" >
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
                )}
                {rowData.status === 'Rejected' &&(
                    <div className='grid grid-cols-3'>
        <div>
            <div className="  md:py-6 md:px-8  ">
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
                                                 <td className="mb-5 mr-5 table-cell">{formatDate(Data.approved_date)} | {formatTime(Data.approved_date)}</td>
                                             </tr>
                                             <tr>
                                                 <td className="mb-5 mr-5">Usage Type</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                             </tr>
                                             <tr>
                                                 <td className="mb-5 mr-5">Taxi Type</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                             </tr>
                                             {Package==='Local' &&  (
                                            <tr>
                                                <td className="mb-5 mr-5">Package</td>
                                                <td className="mb-5 mr-5">{Data.rate_name}</td>
                                            </tr>
                                            )}
     
                                             <tr>
                                                 <td className="mb-5 mr-5">City</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.city}</td>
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
                                                 <td className="mb-5 mr-5">Pickup Date | Time</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.pickup_datetime}</td>
                                             </tr>
                                             <tr>
                                                <td className="mb-5 mr-5">Booking Status</td>
                                                <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                            </tr>
                                             {has_assessment_codes && (
                                             <tr>
                                                 <td className="mb-5 mr-5">Assessment Code</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                             </tr>
                                             )}
                                             <tr>
                                                 <td className="mb-5 mr-5"> Reason For Booking</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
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
                 <div className="md:py-6 md:px-8" >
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
            <div className="md:py-6 md:px-8" >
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
                )}
                {Data.status === 'Initiated' &&(
                    <div className='grid grid-cols-3'>
        <div>
            <div className="  md:py-6 md:px-8  ">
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
                                                 <td className="mb-5 mr-5 table-cell">{formatDate(Data.approved_date)} | {formatTime(Data.approved_date)}</td>
                                             </tr>
                                             <tr>
                                                 <td className="mb-5 mr-5">Usage Type</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                             </tr>
                                             <tr>
                                                 <td className="mb-5 mr-5">Taxi Type</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name}</td>
                                             </tr>
                                             {Package==='Local' &&  (
                                            <tr>
                                                <td className="mb-5 mr-5">Package</td>
                                                <td className="mb-5 mr-5">{Data.rate_name}</td>
                                            </tr>
                                            )}
     
                                             <tr>
                                                 <td className="mb-5 mr-5">City</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.city}</td>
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
                                                 <td className="mb-5 mr-5">Pickup Date | Time</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.pickup_datetime}</td>
                                             </tr>
                                             <tr>
                                                <td className="mb-5 mr-5">Booking Status</td>
                                                <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                            </tr>
                                             {has_assessment_codes && (
                                             <tr>
                                                 <td className="mb-5 mr-5">Assessment Code</td>
                                                 <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                             </tr>
                                             )}
                                             <tr>
                                                 <td className="mb-5 mr-5"> Reason For Booking</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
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
                 <div className=" md:py-6 md:px-8 ">
                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                    <table className="w-full table-auto table-striped">
                                        {Data &&(
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5">Package Name</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Kms Included</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Hours Included</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Extra Km Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Extra Hour Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Night Rate</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.night_rate}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Base Rate(Rs)</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                            </tr>
                                        </tbody>
                                        )}
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                 <div className="md:py-2   md:px-8" >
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
            <div className="md:py-6 md:px-8" >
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
                )}
            </div>
     
            )}
    </div>
    );
};

export default ArchivedTaxiDetail;