
import React from 'react';
import { useLocation } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';

import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';


const CancelledHotelDetail = () => {
    const location = useLocation();
    const rowData = location.state?.rowData;
    console.log(rowData);
    if (!rowData) {
        // Handle the case where rowData is undefined or null
        return <div>No data available</div>;
    }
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

        <div className="panel">
            <div className="flex flex-wrap justify-center ">
            
            <div className=" py-5 px-6">
                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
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
                                            <td className="mb-5 mr-5">Booking Date | Time	:</td>
                                            <td className="mb-5 mr-5">{rowData.booking_date}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Approval Date | Time	</td>
                                            <td className="mb-5 mr-5">{rowData.auth_accept_time}</td>
                                        </tr>
                                        
                                        <tr>
                                            <td className="mb-5 mr-5">Room Type Requested	</td>
                                            <td className="mb-5 mr-5">{rowData.pickup_city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Location</td>
                                            <td className="mb-5 mr-5">{rowData.city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Preferred Hotel</td>
                                            <td className="mb-5 mr-5">{rowData.assigned_hotel}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Check-IN Date | Time</td>
                                            <td className="mb-5 mr-5">{rowData.arrival_datetime}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Check-Out Date | Time</td>
                                            <td className="mb-5 mr-5">{rowData.dep_datetime}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">No. Of Nights</td>
                                            <td className="mb-5 mr-5">{rowData.pickup_datetime_taxivaxi}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Status</td>
                                            <td className="mb-5 mr-5">{rowData.status_company}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Assessment Code:</td>
                                            <td className="mb-5 mr-5">{rowData.assessment_code}</td>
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
                <div>
                <div className=" py-5 px-6">
                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                            <div className="whitespace-nowrap table-bordered table-striped">
                                <table className="table-striped">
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
                <div className=" py-5 px-6">
                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                            <div className="whitespace-nowrap table-bordered table-striped">
                                <table className="table-striped">
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5">Employee Id:</td>
                                            <td className="mb-5 mr-5">{rowData.People[0].people_cid}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Name:</td>
                                            <td className="mb-5 mr-5">{rowData.People[0].people_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Email:</td>
                                            <td className="mb-5 mr-5">{rowData.People[0].people_email}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Contact Number:</td>
                                            <td className="mb-5 mr-5">{rowData.People[0].people_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Govt. ID Type | Number	:</td>
                                            <td className="mb-5 mr-5">{rowData.People[0].id_proof_type}|{rowData.People[0].id_proof_no}</td>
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
    );
};

export default CancelledHotelDetail;