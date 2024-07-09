
import React from 'react';
import { useLocation } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';

import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';


const ArchivedBusDetail = () => {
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
                <div className='grid lg:grid-cols-3'>
            <div className="py-4 px-6" >
                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">TRIP DETAILS</h5>
                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                <table className="w-full table-auto table-striped">
                                    <tbody>
                                    <tr>
                                            <td className="mb-5 mr-5 table-cell">Tour Type: </td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Pickup Location: </td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Pickup Date-Time:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.pickup_datetime}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Destination Location: </td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5">Status: </td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.status_tv}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="py-4 px-6" >
                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BASIC DETAILS</h5>
                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                <table className="w-full table-auto table-striped">
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Booking ID:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Booking Date:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.pickup_datetime}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Assessment Code:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.assessment_code}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Assessment City:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.assessment_city}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.booking_reason}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="py-4 px-6" >
                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                <table className="w-full table-auto table-striped">
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Spoc Name </td>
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
                <div className="py-4 px-6" >
                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                        <div className="py-7 px-6 cards-top-border">
                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BUS DETAILS</h5>
                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                <table className="w-full table-auto table-striped">
                                    <tbody>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Operator Name:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.bus_details.operator_name}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Operator Contact no:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.bus_details.operator_contact}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Ticket No.:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.bus_details.ticket_number}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">PNR No.:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.bus_details.pnr_number}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Seat No.:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.bus_details.seat_number}</td>
                                        </tr>
                                        <tr>
                                            <td className="mb-5 mr-5 table-cell">Bus Type:</td>
                                            <td className="mb-5 mr-5 table-cell">{rowData.bus_details.bus_type_allocated}</td>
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

export default ArchivedBusDetail;