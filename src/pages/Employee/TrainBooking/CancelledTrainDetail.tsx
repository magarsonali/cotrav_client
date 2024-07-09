
import React from 'react';
import { useLocation } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';

import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';


const CancelledTrainDetail = () => {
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

export default CancelledTrainDetail;