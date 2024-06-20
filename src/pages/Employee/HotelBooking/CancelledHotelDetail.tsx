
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
    // Render details using rowData...
    return (

        <div className="panel">
            <div className="flex flex-wrap justify-center ">
           
                <div className="mb-5 mr-5 flex" style={{ flexBasis: '45%' }}>
                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                        <div className="py-7 px-6">

                            <h5 className="text-[#3b3f5c] test3 mb-4 dark:text-white-light">Basic Details</h5>
                            <div className="datatables">
                            <table>
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking ID:</td>
                                            <td className="mb-5 mr-5">{rowData.reference_no}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">City:</td>
                                            <td className="mb-5 mr-5">{rowData.city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">NearBy Location:</td>
                                            <td className="mb-5 mr-5">{rowData.nearby_location}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Check-In date:</td>
                                            <td className="mb-5 mr-5">{rowData.arrival_datetime}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Check-Out Date:</td>
                                            <td className="mb-5 mr-5">{rowData.dep_datetime}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Room Type:</td>
                                            <td className="mb-5 mr-5">{rowData.room_type}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Room Occupancy:</td>
                                            <td className="mb-5 mr-5">{rowData.room_occupancy}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Date:</td>
                                            <td className="mb-5 mr-5">{rowData.booking_date}</td>
                                        </tr>
                                       
                                        <tr>
                                            <td className="mb-5 mr-5">Assessment City:</td>
                                            <td className="mb-5 mr-5">{rowData.assessment_city}</td>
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
                <div className="mb-5 mr-5 flex" style={{ flexBasis: '45%' }}>
                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                        <div className="py-7 px-6">

                            <h5 className="text-[#3b3f5c] test3 mb-4 dark:text-white-light">Spoc Details</h5>
                            <div className="datatables">
                            <table>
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
    );
};

export default CancelledHotelDetail;