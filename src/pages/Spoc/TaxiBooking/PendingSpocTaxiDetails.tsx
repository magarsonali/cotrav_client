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
    hour_rate: string;
    base_rate: string;
    start_km: string;
    end_km: string;
    extra_kms: string;
    kms_done: string;
    pickup_time: string;
    drop_time: string;
    hours_done: string;
    extra_hours: string;
    pickup_date: string;
    drop_date: string;
    extra_kms_charge: string;
    driver: string;
    extras: string;
    tax: string;
    total: string;
    taxi_mgmt_fee: string;
    taxivaxi_tax_charge: string;
    sub_total: string;
    taxi_model_name_o: string;
    user_email: string;
    city:string;
}

const Detail = () => {
    const location = useLocation();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const access_token = localStorage.getItem('access_token');
    const [isuueType, setIssueType] = useState([]);
    const [rating, setRating] = useState(null);
    const [Comment, setComment] = useState('');
    
   
    const issues = (e: any) => {
        setIssueType(e);
        // console.log(e);
    };
    const handleRatingChange = (e: any) => {
        setRating(e);
        // console.log(e);
    };
const handlecomment=(e:any) =>{
    setComment(e);
}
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

                    const response = await fetch(`${API_BASE_URL}/taxis/viewBookingTaxivaxi`, {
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
                    // console.log(data);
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
        <div className="panel ">
            <div>
                <div className="flex item-center justify-center ">
                    <div>
                        <button type="submit" className="btn btn-success mr-2">
                            APPROVE
                        </button>
                    </div>
                    <div>
                        <button type="submit" className="btn btn-danger">
                            REJECT
                        </button>
                    </div>
                </div>
                <div className="flex  item-center center mb-5  pl ">
                    <div className="  grid  lg:grid-cols-2 ">
                        {Data && (
                            <div className=" grid-rows-8">
                                <div className="md:py-6 md:px-8  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Invoice Date</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.invoice_created)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Start Km</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.start_km}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">End Km</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.end_km}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Total Km</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.kms_done}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Extra Km</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.extra_kms}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5">Pickup Time</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {Data.pickup_date}|{Data.pickup_time}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Drop Time</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {Data.drop_time}|{Data.drop_time}
                                                            </td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5">Hours Done</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.hours_done}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Extra Hours</td>
                                                            <td className="mb-5 mr-5">{Data.extra_hours}</td>
                                                        </tr>
                                                        {/* <tr>
                                                        <td className="mb-5 mr-5">Base Rate</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Extra Km Charge</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.extra_kms_charge}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Driver Charge</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.driver}</td>
                                                    </tr> */}
                                                        {/* <tr>
                                                        <td className="mb-5 mr-5">Others(Parking, Toll, etc)</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.extras}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Reimbursement Tax</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.tax}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Reimbursement Of Expense</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Management Fee</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_mgmt_fee}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">GST</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Invoice Amount</td>
                                                        <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Approval / Booking Email</td>
                                                        <td className="mb-5 mr-5 table-cell">No Email Attatchment</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Duty Slip</td>
                                                        <td className="mb-5 mr-5 table-cell">
                                                            <a href={rowData.duty_slip} target="blank">
                                                                {' '}
                                                                Click To Open
                                                            </a>
                                                        </td>
                                                    </tr> */}
                                                        <tr>
                                                            <td className="mb-5 mr-5">Invoice Status</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.invoice_status === 1 ? 'Unbilled' : rowData.invoice_status}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* <div className="grid grid-rows-7"> */}
                                <div className="md:py-6 md:px-8  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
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
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.approved_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Usage Type</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Taxi Type</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxi_type_name}</td>
                                                        </tr>
                                                        {Data && (
                                                        <tr>
                                                            <td className="mb-5 mr-5">Package</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                        </tr>
                                                        )}
                                                          {Data && (
                                                        <tr>
                                                            <td className="mb-5 mr-5">City</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                        </tr>
                                                        )}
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
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.pickup_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Booking Status</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Assessment Code</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Reason For Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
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
                                                        <tr>
                                                            <td className="mb-5 mr-5">Spoc Email</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                               
                                {/* <div className="grid grid-rows-7"> */}
                               
                                {/* </div> */}
                                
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
                                <div className="md:py-6 md:px-8  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED VEHICLE DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Assign Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.assign_date}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Model Type</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name_o}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Registration Number</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxi_reg_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Driver Name</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.driver_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Driver Mobile </td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.driver_contact}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="md:py-6 md:px-8  ">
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
                                                            <td className="mb-5 mr-5">TaxiVaxi Reply</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_comment}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="md:py-6 md:px-8  ">
                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5">Company Comment</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.feedback_comment}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5">TaxiVaxi Reply</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.approval_comment}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="md:py-6 md:px-8  ">
                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                <div className="py-7 px-6 cards-top-border">
                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">FEEDBACK</h5>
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
                                    
                                        <div className="md:py-6 md:px-8  ">
                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                <div className="py-7 px-6 cards-top-border">
                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">FEEDBACK</h5>
                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                        <table className="w-full table-auto table-striped">
                                            <tbody>
                                                <tr>
                                                    <td className="mb-5 mr-5">Rating</td>
                                                    <td className="mb-5 mr-5">
                                                        <input type="radio" className="form-radio outline-primary peer w-3 h-3" value="1"  onChange={(e)=>handleRatingChange(e.target.value)} />
                                                        <input type="radio" className="form-radio outline-primary peer w-3 h-3" value="2"   onChange={(e)=>handleRatingChange(e.target.value)} />
                                                        <input type="radio" className="form-radio outline-primary peer w-3 h-3" value="3"   onChange={(e)=>handleRatingChange(e.target.value)} />
                                                        <input type="radio" className="form-radio outline-primary peer w-3 h-3" value="4"   onChange={(e)=>handleRatingChange(e.target.value)} />
                                                        <input type="radio" className="form-radio outline-primary peer w-3 h-3" value="5"   onChange={(e)=>handleRatingChange(e.target.value)} />
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Issue Type</td>
                                                    <td className="mb-5 mr-5">
                                                        <select id="ctnSelect1" className="form-select text-white-dark" onChange={(e) => issues(e.target.value)} required>
                                                            <option>--Select One--</option>
                                                            <option value="Reporting Time">Reporting Time</option>
                                                            <option value="Cab Quanlity">Cab Quanlity</option>
                                                            <option value="Driver Quality">Driver Quality</option>
                                                            <option value="Travel Experience">Travel Experience</option>
                                                            <option value="Duty Slip Properly Filled">Duty Slip Properly Filled</option>
                                                            <option value="Others">Others</option>
                                                        </select>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="mb-5 mr-5">Comment</td>
                                                    <td className="mb-5 mr-5">
                                                        <textarea id="horizontalPassword" placeholder='Comment' className="from-textarea" onChange={(e)=>handlecomment(e.target.value)}/>
                                                    </td>
                                                </tr>
                                                <div className="button-center">
                                                <div className='ltr:ml-auto rtl:mr-auto'>
                                                    <button type="button" className="btn btn-primary mt-2">
                                                        Submit Feedback
                                                    </button>
                                                    </div>
                                                    
                                                </div>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                            </div>
                        )}
                        {/* <div className="grid grid-rows-1"> */}
                        <div className="mb-5 mr-5 flex width-adjustments  newWidthAdj Height-adjustments" style={{ flexBasis: '30%' }}>
                            <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <iframe className="w-full h-full" src={rowData.duty_slip}></iframe>
                            </div>
                        </div>
                    </div>
                    {/* </div> */}
                </div>
            </div>
        </div>
    );
};

export default Detail;
