import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import { API_BASE_URL} from '../../API';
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
  tour_type_name: string;
  city:string;
  booking_status:string;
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
}
interface Invoice{
    invoice_status_str:string;
    ticket: string ;
    total: string;

}

const UnderCorreaction = () => {
  const location = useLocation();
  const rowData = location.state?.rowData;
  const [passengerData, setPassengerData] = useState<Passenger[]>([]);
  const [Data, setData] = useState<PackageData>();
  const [InvoiceData , setInvoiceData] = useState<Invoice[]>([]);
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
                  const unbilledbookings = responseData.response.BookingDetail.People;
                  const Invoice= responseData.response.BookingDetail.InvoiceDetail;
                  setData(data);
                  setInvoiceData(Invoice);
                  setPassengerData(unbilledbookings);

                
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

  return (
    <div className="panel">
    <div className="flex flex-wrap justify-center ">
        {Data && (
            <div className="grid lg:grid-cols-3">
              <div className='grid lg:grid-rows-1'>
                <div className="py-4 px-6">
                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                            <div className="whitespace-nowrap table-bordered table-striped">
                                <table className="table-striped">
                                
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking ID:</td>
                                            <td className="mb-5 mr-5">{rowData.reference_no}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Date | Time :</td>
                                            <td className="mb-5 mr-5">{formatDate(rowData.booking_date)}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Approval Date | Time </td>
                                            <td className="mb-5 mr-5">{formatDate(rowData.approved_date)}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Usage Type</td>
                                            <td className="mb-5 mr-5">{Data.tour_type_name} </td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Package</td>
                                            <td className="mb-5 mr-5">{Data.rate_name} </td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Taxi Type</td>
                                            <td className="mb-5 mr-5">{rowData.taxi_type_name} </td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5"> City</td>
                                            <td className="mb-5 mr-5">{Data.city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Pickup Location</td>
                                            <td className="mb-5 mr-5">{rowData.pickup_location}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Drop Location</td>
                                            <td className="mb-5 mr-5">{rowData.drop_location}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Pickup Date | Time</td>
                                            <td className="mb-5 mr-5">{formatDate(rowData.pickup_datetime)}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Status </td>
                                            <td className="mb-5 mr-5">{Data.booking_status}</td>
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
                </div>
                <div>
                <div className=" lg:grid-rows-3">
                    <div className="py-4 px-6">
                        <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                {/* <div className="whitespace-nowrap table-bordered table-striped"> */}
                                    <table className="table-striped">
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5">Spoc Name </td>
                                                <td className="mb-5 mr-5">{rowData.user_name}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Spoc Contact Email</td>
                                                <td className="mb-5 mr-5">{Data.user_email}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Spoc Contact Number</td>
                                                <td className="mb-5 mr-5">{rowData.user_contact}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                {/* </div> */}
                            </div>
                        </div>
                    </div>
                    <div className="py-4 px-6">
                        <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED TAXI DETAILS</h5>
                                <div className="whitespace-nowrap table-bordered table-striped">
                                    <table className="table-striped">
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5">Assign Date | Time</td>
                                                <td className="mb-5 mr-5">{formatDate(rowData.assign_date)}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Model Type</td>
                                                <td className="mb-5 mr-5">{Data.taxi_model_name_o}</td>
                                            </tr>
                                           
                                            <tr>
                                                <td className="mb-5 mr-5">Registeration Number</td>
                                                <td className="mb-5 mr-5">{rowData.taxi_reg_no}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Driver Name</td>
                                                <td className="mb-5 mr-5">{rowData.driver_name}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Driver Mobile</td>
                                                <td className="mb-5 mr-5">{rowData.driver_contact}</td>
                                            </tr>
                                           
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="py-4 px-6">
                        <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                <div className="whitespace-nowrap table-bordered table-striped">
                                    <table className="table-striped">
                                        <tbody>
                                            <tr>
                                                <td className="mb-5 mr-5">Company Comment</td>
                                                <td className="mb-5 mr-5">{rowData.comment_client}</td>
                                            </tr>
                                            <tr>
                                                <td className="mb-5 mr-5">Cotrav Reply</td>
                                                <td className="mb-5 mr-5">{rowData.comment_taxivaxi}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
                <div className=" lg:grid-rows-2 ">
                    
                    <div className="py-4 px-6">
                        <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-5 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                <div className="whitespace-nowrap table-bordered table-striped">
                                    <table className="table-striped">
                                   
                                        <tbody>
                                        <tr>
                                                        <td className="mb-5 mr-5">Invoice Date</td>
                                                        <td className="mb-5 mr-5">{formatDate(rowData.invoice_created)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Start Km</td>
                                                        <td className="mb-5 mr-5">{Data.start_km}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">End Km</td>
                                                        <td className="mb-5 mr-5">{Data.end_km}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Total Km</td>
                                                        <td className="mb-5 mr-5">{Data.kms_done}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Extra Km</td>
                                                        <td className="mb-5 mr-5">{Data.extra_kms}</td>
                                                    </tr>

                                                    <tr>
                                                        <td className="mb-5 mr-5">Pickup Time</td>
                                                        <td className="mb-5 mr-5">
                                                            {formatDate(Data.pickup_date)}|{formatDate(Data.pickup_time)}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Drop Time</td>
                                                        <td className="mb-5 mr-5">
                                                            {formatDate(Data.drop_time)}|{formatDate(Data.drop_time)}
                                                        </td>
                                                    </tr>

                                                  
                                                    <tr>
                                                        <td className="mb-5 mr-5">Extra Hours</td>
                                                        <td className="mb-5 mr-5">{Data.extra_hours}</td>
                                                    </tr>
    
                                                    <tr>
                                                        <td className="mb-5 mr-5">Invoice Amount</td>
                                                        <td className="mb-5 mr-5">{Data.sub_total}</td>
                                                    </tr>
                                                   
                                                    <tr>
                                                        <td className="mb-5 mr-5">Duty Slip</td>
                                                        <td className="mb-5 mr-5">
                                                            <a href={rowData.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                {' '}
                                                                Click To Open
                                                            </a>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="mb-5 mr-5">Invoice Status</td>
                                                        <td className="mb-5 mr-5">{rowData.invoice_status}</td>
                                                    </tr>
                                        </tbody>
                                       
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="py-4 px-6 gap">
                        <div className=" w-full h-auto bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                            <div className="py-7 px-6 cards-top-border">
                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                <div className="whitespace-nowrap table-bordered table-striped">
                                    <table className="table-striped">
                                        <tbody>
                                            {passengerData.map((passenger, index) => (
                                                <React.Fragment key={index}>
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
</div>
  )
}

export default UnderCorreaction;