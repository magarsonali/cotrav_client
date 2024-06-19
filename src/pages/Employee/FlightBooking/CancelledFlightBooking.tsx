
import React from 'react';
import { useLocation } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';

import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';


const CancelledFlightDetail = () => {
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
           
                <div className="mb-5 mr-5 flex" style={{ flexBasis: '23%' }}>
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
                                            <td className="mb-5 mr-5">From City</td>
                                            <td className="mb-5 mr-5">{rowData.from_city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Departure Date</td>
                                            <td className="mb-5 mr-5">{rowData.departure_date}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Trip type</td>
                                            <td className="mb-5 mr-5">{rowData.trip_type}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">To city</td>
                                            <td className="mb-5 mr-5">{rowData.to_city}</td>
                                        </tr>   
                                        <tr>
                                            <td className="mb-5 mr-5">Flight type</td>
                                            <td className="mb-5 mr-5">{rowData.flight_type}</td>
                                        </tr>                                    
                                        <tr>
                                            <td className="mb-5 mr-5">Booking Date:</td>
                                            <td className="mb-5 mr-5">{rowData.booking_datetime}</td>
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
                <div className="mb-5 mr-5 flex" style={{ flexBasis: '23%' }}>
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
                <div className="mb-5 mr-5 flex" style={{ flexBasis: '23%' }}>
                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                        <div className="py-7 px-6">

                        <h5 className="text-[#3b3f5c] test3 mb-4 dark:text-white-light">Flight Details</h5>
                            <div className="datatables">
                            <table>
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5">From City:</td>
                                            <td className="mb-5 mr-5">{rowData.from_city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">To City:</td>
                                            <td className="mb-5 mr-5">{rowData.to_city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Flight No:</td>
                                            <td className="mb-5 mr-5">{rowData.flight_number}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">PNR No:</td>
                                            <td className="mb-5 mr-5">{rowData.pnr_number}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Flight Name:</td>
                                            <td className="mb-5 mr-5">{rowData.flight_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Deaprture At:</td>
                                            <td className="mb-5 mr-5">{rowData.departure_datetime_taxivaxi}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Arrival At:</td>
                                            <td className="mb-5 mr-5">{rowData.return_datetime_taxivaxi}</td>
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

export default CancelledFlightDetail;