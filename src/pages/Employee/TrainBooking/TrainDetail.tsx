
import React from 'react';
import { useLocation } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';

import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';

interface Passenger{
    people_name:string;
    people_email:string;
    people_contact:string;
   }
   interface  PackageData{
   assessment_city:string;
   }
   
   const ArchivedTrainDetail = () => {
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
                  
                   const booking_id = rowData.booking_id;
                   // console.log(booking_id);
                   
                   const formData = new URLSearchParams();
                   formData.append('access_token', access_token);
                   formData.append('booking_id', booking_id);
   
                   const response = await fetch('d92d735b71b8e23a2a94605efee6c07c', 
                   {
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
                                            <td className="mb-5 mr-5">Pickup Location: </td>
                                            <td className="mb-5 mr-5">{rowData.from_city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Pickup Date-Time:</td>
                                            <td className="mb-5 mr-5">{rowData.pickup_datetime_taxivaxi}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Destination Location: </td>
                                            <td className="mb-5 mr-5">{rowData.to_city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Status: </td>
                                            <td className="mb-5 mr-5">{rowData.status_tv}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                <div className="py-4 px-6" >
                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                <table className="w-full table-auto table-striped">
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking ID:</td>
                                            <td className="mb-5 mr-5">{rowData.reference_no}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Date:</td>
                                            <td className="mb-5 mr-5">{rowData.booking_datetime}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Boarding Point Requested:</td>
                                            <td className="mb-5 mr-5">{rowData.coach_type_priority_1}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Preferred trains:</td>
                                            <td className="mb-5 mr-5">{rowData.preferred_trains}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Coatch Type requested:</td>
                                            <td className="mb-5 mr-5">{rowData.coach_type_allocated}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Assessment Code:</td>
                                            <td className="mb-5 mr-5">{rowData.assessment_code}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Assessment City:</td>
                                            <td className="mb-5 mr-5">{rowData.assessment_city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Reason</td>
                                            <td className="mb-5 mr-5">{rowData.reason_of_booking}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
                <div>
                <div className="py-4 px-6" >
                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                <table className="w-full table-auto table-striped">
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
                                            <td className="mb-5 mr-5">{rowData.user_email}</td>
                                        </tr>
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

export default ArchivedTrainDetail;