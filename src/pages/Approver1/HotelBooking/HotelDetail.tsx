import React, { Fragment } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { API_BASE_URL } from '../../API';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';
import useAuth from '../../UseAuth';
import IconLoader from '../../../components/Icon/IconLoader';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faLock } from '@fortawesome/free-solid-svg-icons';
import Swal from 'sweetalert2';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
interface Passenger {
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;
    hotel_city_names: string;
    hotel_budget: string;
    hotel_eligibility_tier: string;
    hotel_categories: string;
    hotel_eligibility_meal: string;
    id: string;
    desigantion: string;
    // Add other properties if needed
}
interface InputState {
    Comment: string;
}
interface HotelOption {
    carrier: any;
    hotel_name: string;
    journey_id: string;
    hotel_code: string;
    total_fare: string;
    id: any;
    Rooms: any;
    room_type: any;
    base_fares: string;
    checkout_date: string;
    checkin_date: string;
    tax: string;
    hotel_address: string;
    is_approved: string;
    Hotels: string;
}
interface PackageData {
    status_auth_taxivaxi: string;
    nearby_location: string;
    taxivaxi_reject_reason: string;
    spoc_cancel_reason: string;
    voucher_number: string;
    room_occupancy: string;
    taxivaxi_assign_time: string;
    dep_datetime: string;
    preferred_hotel: string;
    arrival_datetime: string;
    days: string;
    created_type: string;
    ass_code: string;
    reason_booking: string;
    journey_id: string;
    user_contact: string;
    user_name: string;
    city: string;
    employee_cancel_date: string;
    employee_cancel_reason: string;
    booking_date: string;
    reference_no: string;
    auth_accept_time: string;
    taxivaxi_reject_time: string;
    auth_reject_time: string;
    spoc_cancel_date: string;
    booking_status: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    hour_rate: string;
    room_type_2_name: string;
    base_rate: string;
    user_email: string;
    total: string;
    tax_on_room: string;
    taxivaxi_charge: string;
    sub_total: string;
    invoice_status_str: string;
    taxivaxi_tax_charge: string;
    voucher: string;
    auth_reject_reason: string;
    status: string;
    assigned_room_type: string;
    assigned_hotel: string;
    assigned_hotel_address: string;
    hotel_contact: string;
    created: string;
    comment_taxivaxi: string;
    comment_client: string;
    from_city: string;
}
interface Invoice {
    total: string;
    ticket: string;
    invoice_status_str: string;
}
interface TravelPolicy {
    people_name: string;
    hotel_budget: string;
    hotel_city_names: string;
    hotel_categories: string;
    hotel_eligibility_meal: string;
    hotel_eligibility_tier: string;
}
const ActiveUnassignedHotelDetail: React.FC = () => {
    useAuth();
    const location = useLocation();
    var ParamsId = useParams();
    const navigate = useNavigate();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    // const [companyData, setCompanyData] = useState<Company[]>([]);
    const [modal3, setModal3] = useState(false);
    const [policydata, setPolicyData] = useState<TravelPolicy[]>([]);
    const [Data, setData] = useState<PackageData>();
    const [loading, setLoading] = useState(true);
    const [loading2, setloading2] = useState(false);
    const [loading3, setloading3] = useState(false); // State to track loading
    const access_token = localStorage.getItem('approver1_access_token');
    const [InvoiceData, setInvoiceData] = useState<Invoice[]>([]);
    const user_type = localStorage.getItem('userRole');
    const [arivaltime, setarrivaltime] = useState('');
    const [Apierror, setApierror] = useState('');
    const [sbtBooking, setSbtBooking] = useState('');
    const has_assessment_codes = localStorage.getItem('approver1_has_assessment_codes') == '1';
    const [referenceno, setreferenceno] = useState('');
    const currentRole = localStorage.getItem('currentRole');
    const has_auth_level = localStorage.getItem('has_auth_level_after_options') ?? 0;
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    const Admin_id = localStorage.getItem(`${currentRole}_admin_id`);


    const [selectedHotels, setSelectedHotels] = useState<string[]>([]);
    const [enabledRoomTypes, setEnabledRoomTypes] = useState<Record<string, boolean>>({});
    const [selectedRooms, setSelectedRooms] = useState<Record<string, string>>({});

    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        // document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true); // Set loading state to true while fetching data
                if (access_token && user_type) {
                    // const access_token = '9183df851e2d7d5ee6fe409d287d70d8';
                    const booking_id: any = ParamsId.id;
                    //console.log(booking_id);
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('booking_id', booking_id);
                    formData.append('user_type', user_type);

                    const response = await fetch(`${API_BASE_URL}/hotels/viewHotelBooking`, {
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
                    if (responseData.success == '0') {
                        setApierror(responseData.error);
                        // console.log(responseData.error)
                    }
                    const data = responseData.response.BookingDetail;
                    const reference = data.reference_no;
                    setreferenceno(reference);
                    const arrival = data.arrival_datetime;
                    const bookings = responseData.response.BookingDetail.People;
                    const Invoice = responseData.response.BookingDetail.InvoiceDetail;
                    // console.log(arrival);
                    const Sbt = data.if_hotel_sbt_option_avaiilable;
                    setSbtBooking(Sbt);
                    setarrivaltime(arrival);
                    setData(data);
                    setInvoiceData(Invoice);
                    setPassengerData(bookings);
                    // console.log(passengerData);
                    setLoading(false); // Set loading state to true while fetching data
                }
            } catch (error) {
                // console.error('Error fetching data:', error);
                setLoading(false); // Set loading state to true while fetching data
            }
        };

        if (ParamsId.id) {
            fetchData();
        }
    }, [ParamsId.id]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);

        if (isNaN(date.getTime())) {
            return 'Invalid date'; // Handle invalid date strings
        }

        const dateOptions: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        };

        const timeOptions: Intl.DateTimeFormatOptions = {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true, // 12-hour format with AM/PM
        };

        // Format the date and time
        const formattedDate = date.toLocaleDateString('en-GB', dateOptions).replace(',', '');
        const formattedTime = date.toLocaleTimeString('en-GB', timeOptions);

        // Regex to check if the input string has the correct date and time format
        const dateRegex = /^\d{2}\s\w{3}\s\d{4}$/; // e.g., 09 Aug 2024
        const timeRegex = /^\d{2}:\d{2}\s(?:AM|PM)$/i; // e.g., 12:36 PM
        const dateTimeRegex = /^\d{2}\s\w{3}\s\d{4}\s-\s\d{2}:\d{2}\s(?:AM|PM)$/i; // e.g., 09 Aug 2024 - 12:36 PM

        // Convert the input date string to the expected format
        const inputDate = new Date(dateString);
        const inputFormattedDate = inputDate.toLocaleDateString('en-GB', dateOptions).replace(',', '');
        const inputFormattedTime = inputDate.toLocaleTimeString('en-GB', timeOptions);

        // If the entire string is properly formatted, return it
        if (dateTimeRegex.test(`${inputFormattedDate} - ${inputFormattedTime}`)) {
            return `${inputFormattedDate} | ${inputFormattedTime}`;
        }

        // If only the date part is formatted correctly
        const [datePart, timePart] = dateString.split(' ');

        if (dateRegex.test(formattedDate)) {
            // If time is properly formatted, return the date with the given time
            if (timePart && timeRegex.test(formattedTime)) {
                return `${formattedDate} | ${formattedTime}`;
            } else {
                // Otherwise, return the date with the corrected time
                return `${formattedDate}| ${formattedTime}`;
            }
        }

        // If neither date nor time are in the correct format, return the fully formatted date and time
        return `${formattedDate} | ${formattedTime}`;
    };

    const [acceptIds, setAcceptIds] = useState<string[]>([]);
    const [hiddenIds, setHiddenIds] = useState<string[]>([]);
    const [modal6, setModal6] = useState(false);
    const [hotelOptions, setHotelOptions] = useState<HotelOption[]>([]);

    const handleDetailsButtonClick = async () => {
        try {
            if (access_token && currentRole) {
                const booking_id: any = ParamsId.id;
                const formData = new URLSearchParams();
                formData.append('user_type ', currentRole);
                formData.append('access_token', access_token);
                formData.append('booking_id', booking_id);

                console.log(formData.toString());
                const response = await fetch(`${API_BASE_URL}/hotels/showHotelOptionsToApprover`, {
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
                const data = responseData.result;
                setHotelOptions(data);
                // setFlightOptions(data);
                setModal6(true);
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
        }
    };
    // const [selectedHotels, setSelectedHotels] = useState<string[]>([]);

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, hotelId: string) => {
        const { checked } = e.target;

        setSelectedHotels((prev) => {
            if (checked) {
                if (prev.length >= 2) {
                    Swal.fire({
                        icon: 'warning',
                        title: 'Limit Reached',
                        text: 'You can only select up to 2 hotels.',
                    });
                    return prev; // Prevent adding more than 2 hotels
                }
                return [...prev, hotelId]; // Add new selection
            } else {
                return prev.filter((id) => id !== hotelId); // Remove if unchecked
            }
        });
    };

    // const handleRoomSelect = (hotelId: string, room: any) => {
    //     setSelectedRooms((prev) => ({
    //         ...prev,
    //         [hotelId]: room.option_room_id,
    //     }));
    // };
    const handleRoomSelect = (hotelId: string, room: any) => {

        const currentSelectedRoom = selectedRooms[hotelId];
        const clickedRoomId = room.option_room_id;

        if (currentSelectedRoom === clickedRoomId) {

            setSelectedRooms((prev) => {
                const updated = { ...prev };
                delete updated[hotelId];
                return updated;
            });

            setSelectedHotels((prev) => prev.filter((id) => id !== hotelId));

            return;
        }

        if (!selectedHotels.includes(hotelId) && selectedHotels.length >= 2) {
            Swal.fire({
                icon: "warning",
                title: "Limit Reached",
                text: "You can only select up to 2 hotels.",
                customClass: "sweet-alerts",
            });
            return;
        }

        setSelectedHotels((prev) => {
            if (!prev.includes(hotelId)) return [...prev, hotelId];
            return prev;
        });

        setEnabledRoomTypes((prev) => ({
            ...prev,
            [hotelId]: true,
        }));

        setSelectedRooms((prev) => ({
            ...prev,
            [hotelId]: clickedRoomId,
        }));
    };

    const handleApproveHotelSBT = async (selectedHotels: any) => {
        try {
            if (!selectedHotels.length) {
                Swal.fire({
                    icon: 'warning',
                    title: 'No Hotels Selected',
                    text: 'Please select hotels before approving.',
                });
                return;
            }

            const optionIds = selectedHotels
                .map((hotelId: string) => selectedRooms[hotelId])
                .filter(Boolean); // Remove undefined
            // -------------------------------------

            if (optionIds.length === 0) {
                Swal.fire({
                    icon: 'warning',
                    title: 'No Room Selected',
                    text: 'Please select room type for selected hotel(s).',
                });
                return;
            }

            if (access_token) {
                const id = JSON.stringify(selectedHotels);
                const booking_id: any = ParamsId.id;
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('option_room_ids', JSON.stringify(optionIds));
                formData.append('status_auth1', '1');
                formData.append('status_auth2', '0');
                formData.append('booking_id', booking_id);


                // console.log('Form Data:', formData.toString());

                const confirmation = await Swal.fire({
                    title: 'Approve Options',
                    html: `<span style="color: green;">Are you sure you want to approve these hotel options?</span>`,
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    Swal.fire({
                        title: 'Options Approved',
                        html: `<span style="color: green;">The options have been successfully approved</span>`,
                        icon: 'success',
                        customClass: 'sweet-alerts',
                    });

                    setAcceptIds((prevIds) => [...prevIds, ...selectedHotels]); // Update approved IDs

                    // Proceed with approval request
                    const response = await fetch(`${API_BASE_URL}/hotels/hotelSbtOptionsApproved`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    console.log(data);

                    if (response.ok && data.success === '1') {
                        setModal6(false);
                        setSelectedHotels([]); // **Clear previously selected hotels**
                    } else {
                        Swal.fire({
                            title: 'Something Went Wrong',
                            text: 'Please try again later.',
                            icon: 'error',
                            customClass: 'sweet-alerts',
                        });
                    }
                }
            }
        } catch (error) {
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while processing your request. Please try again later.',
                icon: 'error',
            });
        }
    };
    const [modal1, setModal1] = useState(false);
    const [bookingIds, setBookingIds] = useState<number[]>([]);
    const Approve = async () => {
        try {
            if (access_token) {
                const id: any = ParamsId.id;

                const formData = new URLSearchParams();
                const send_sms = '1';
                const send_email = '1';
                formData.append('access_token', access_token);
                formData.append('booking_id', id);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    // text: 'Are You Sure You Want To Approve Bus Booking',
                    html: `<span style="color: green;">Are you sure you want to approve this hotel booking?</span><br/><span style="color:blue;">Booking ID: ${referenceno}</span>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setloading2(true);
                    const response = await fetch(`${API_BASE_URL}/hotels/acceptAuthoneHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const data = await response.json();
                    setloading2(false);
                    if (response.ok && data.success === '1') {
                        window.location.reload();

                        // navigate('/Spoc/Bus');
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            setloading2(false);
            // console.error('Error fetching additional data:', error);
        }
    };
    const Reject = async () => {
        if (!InputValues.Comment.trim()) {
            Swal.fire({
                // title: 'Error',
                title: 'Rejection reason is required',
                confirmButtonColor: '#d33',
                // icon: 'error',
                customClass: 'sweet-alerts',
            });
            return; // Exit if the comment is empty
        }
        try {
            if (access_token) {
                const id: any = ParamsId.id;

                const formData = new URLSearchParams();
                const send_sms = '1';
                const send_email = '1';
                formData.append('access_token', access_token);
                formData.append('booking_id', id);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('reason_cancel', InputValues.Comment);
                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Reject Booking',
                    html: `<span style="color: red;">Are you sure you want to reject this hotel booking?</span><br/><strong>Booking ID: ${referenceno}</strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setloading3(true);
                    const response = await fetch(
                        `${API_BASE_URL}/hotels/rejectAuthoneHotelBooking
`,
                        {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        }
                    );

                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const data = await response.json();
                    setloading3(false);
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Rejected',
                            html: `<span style="color: red;">The booking has been successfully rejected</span><br/><strong>Booking ID: ${referenceno}</strong>`,
                            iconHtml: '<i class="fa fa-check" style="font-size: 2rem; color: red;"></i>', // Custom check icon in red
                            customClass: {
                                popup: 'sweet-alerts',
                                icon: 'no-circle', // Custom class for further styling
                            },
                            didOpen: () => {
                                // This will target the icon container (not the icon itself) if necessary
                                const iconElement = document.querySelector('.swal2-icon.no-circle') as HTMLElement;
                                if (iconElement) {
                                    iconElement.style.borderColor = 'red'; // Set the border color of the icon
                                }
                            },
                        }).then((result) => {
                            if (result.isConfirmed) {
                                window.location.reload(); // Reload the page after the user clicks "OK"
                            }
                        });
                    } else {
                        const message = data.error;
                        // setloading3(false);
                        // Handle error or display error message
                        Swal.fire({
                            title: 'Something Went Wrong',
                            text: message,
                            icon: 'error',
                            customClass: 'sweet-alerts',
                        });
                    }
                }
            }
        } catch (error) {
            setloading3(false);
            // console.error('Error fetching additional data:', error);
        }
    };

    // const renderNavigationButtons = () => {
    //     const data = bookingIds.length - 1;

    //     const journeyDate = new Date(arivaltime);
    //     const currentDate = new Date();


    //     const isJourneyDateValid = journeyDate >= currentDate;
    //     return (
    //         isJourneyDateValid && (
    //             <div className="flex justify-center gap-2">
    //                 {Data && (
    //                     <>
    //                         {Data.status === 'Pending for Approval' ||
    //                             (Data.status === 'TBA Unassigned | Pending for Approval' && Data.journey_id == '0' && (
    //                                 <>
    //                                     {has_auth_level === '1' ? (
    //                                         sbtBooking === '1' ? (
    //                                             <button type="submit" className="btn btn-outline-success" onClick={handleDetailsButtonClick}>
    //                                                 Approve
    //                                             </button>
    //                                         ) : null
    //                                     ) : (
    //                                         <button type="submit" className="btn btn-outline-success" onClick={Approve}>
    //                                             Approve
    //                                         </button>
    //                                     )}

    //                                     <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
    //                                         Reject
    //                                     </button>
    //                                 </>
    //                             ))}

    //                         {Data.status == 'Approved' ||
    //                             (Data.status == 'TBA | Approved' && Data.status_auth_taxivaxi == '0' && Data.journey_id == '0' && (
    //                                 <>
    //                                     <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
    //                                         Reject
    //                                     </button>
    //                                 </>
    //                             ))}
    //                     </>
    //                 )}
    //             </div>
    //         )
    //     );
    // };
    const renderNavigationButtons = () => {
        const journeyDate = new Date(arivaltime.replace(" ", "T"));
        const currentDate = new Date();

        const isJourneyDateValid = journeyDate >= currentDate;

        return (
            isJourneyDateValid && (
                <div className="flex justify-center gap-2">
                    {Data && (
                        <>
                            {(Data.status === 'Pending for Approval' ||
                                Data.status === 'TBA Unassigned | Pending for Approval') && (
                                    <>
                                        {has_auth_level === '1' ? (
                                            sbtBooking === '1' ? (
                                                <button type="submit" className="btn btn-outline-success" onClick={handleDetailsButtonClick}>
                                                    Approve
                                                </button>
                                            ) : null
                                        ) : (
                                            <button type="submit" className="btn btn-outline-success" onClick={Approve}>
                                                Approve
                                            </button>
                                        )}

                                        <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
                                            Reject
                                        </button>
                                    </>
                                )}

                            {(Data.status === 'Approved' || Data.status === 'TBA | Approved') &&
                                Data.status_auth_taxivaxi === '0' && (
                                    <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
                                        Reject
                                    </button>
                                )}
                        </>
                    )}
                </div>
            )
        );
    };
    const [InputValues, setInputValues] = useState<InputState>({
        Comment: '',
    });
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues: any) => ({ ...prevValues, [field]: value }));
    };

    const handleClear = () => {
        setModal6(false);
        setModal1(false);
        setModal3(false);
        setInputValues({
            Comment: '',
        });
        setSelectedHotels([]);
        setSelectedRooms({});
        setEnabledRoomTypes({});
    };
    const getStatusClass = (status: any) => {
        switch (status) {
            case 'Approved':
            case 'Assigned':
            case 'TBA | Approved':
            case 'Invoice Created':
            case 'Assigned and Invoice Created':
                return 'text-green-500'; // green color class
            case 'Active':
            case 'Accepted By Vendor':
            case 'Accepted By Cotrav':
                return 'text-blue-500'; // blue color class
            case 'Pending Approval':
            case 'Pending for Bucket Approval':
            case 'Pending for Approval':
            case 'TBA Unassigned | Pending for Approval':
            case 'Booking Requested':
                return 'text-orange-500'; // orange color class
            case 'Rejected By Approver':
            case 'Rejected By Vendor':
            case 'Rejected By Cotrav':
            case 'Booking Cancelled':
            case 'Invoice Cancelled':
            case 'Cancelled By SPOC':
            case 'Rejected | Approver':
            case 'Cancelled By Employee':
                return 'text-red-500'; // red color class
            default:
                return 'text-black'; // default color
        }
    };
    const Apierrorpage = () => {
        navigate(`/Approver_1/Hotel`);
    };
    const [copied, setcopied] = useState(false);
    const copyToClipboard = () => {
        const employeeNames = passengerData.map((passengerData) => `${passengerData.people_name}(${passengerData.people_cid})`).join(', ');

        let details = `Booking ID :${Data?.reference_no}
        Booking Status : ${Data?.status}
        Visiting City: ${Data?.city}
        NearBy Location City:${Data?.nearby_location}
        Check-In Date | Time: ${formatDate(Data?.arrival_datetime || '')}
        Check-Out Date | Time: ${formatDate(Data?.dep_datetime || '')}
        No. Of Nights: ${Data?.days}
        Employee Details:  ${employeeNames}`;
        if (Data?.status === 'Assigned' || Data?.status === 'Assigned and Invoice Created') {
            details += `
        Hotel Name : ${Data?.assigned_hotel}
        Hotel Address : ${Data?.assigned_hotel_address}
        Room Type: ${Data?.assigned_room_type}
        Hotel Contact : ${Data?.hotel_contact}
        `;
        }

        if (navigator.clipboard) {
            navigator.clipboard.writeText(details.trim());
            setcopied(true);
            setTimeout(() => {
                setcopied(false);
            }, 2000);
        } else {
            // Fallback method for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = details.trim();
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            setcopied(true);
            setTimeout(() => {
                setcopied(false);
            }, 2000);
            // alert("📋 Booking details copied!");
        }
    };

    //Travel Policy
    useEffect(() => {
        const TravelPolicy = async () => {
            try {
                const formData = new URLSearchParams();
                const id: any = ParamsId.id;
                formData.append('booking_id', id);

                const response = await fetch(`${API_BASE_URL}/policies/getHotelAllBudgetPolicyByBooking`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                const Data = responseData.response.Policies;
                setPolicyData(Data);
                //   console.log(Data);
            } catch { }
        };
        if (ParamsId) {
            TravelPolicy();
        }
    }, [ParamsId]);

    const isRoomApproved = (room: { option_room_id?: string | number | readonly string[] | undefined; room_type?: React.ReactNode; meal_plan?: React.ReactNode; base_fare?: React.ReactNode; tax?: React.ReactNode; total_fare?: React.ReactNode; is_approved?: any; }) => {
        return room?.is_approved === "1";
    };

    const isHotelFullyApproved = (hotel: HotelOption) => {
        return hotel?.Rooms?.every((r: { is_approved: string; }) => r.is_approved === "1");
    };

    return (
        <div className="panel">
            {(loading2 || loading3) && (
                <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className="theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                    <p className="text-md theme-text font-semibold">{loading2 ? 'Approving your booking, please wait...' : 'Rejecting your booking, please wait...'}</p>
                </div>
            )}

            {renderNavigationButtons()}

            {(Apierror == 'You are not authorized to view or manage this booking.' || Apierror == 'No Result Found') && (
                <div className="p-2">
                    <div>
                        <img src="/assets/images/Access Denied-05.png" alt="File not available" className="w-full h-full" />
                    </div>

                    <div className="flex justify-center">
                        <button className="btn btn-success button_color justify-center" onClick={() => Apierrorpage()}>
                            {' '}
                            GO BACK
                        </button>
                    </div>
                </div>
            )}
            <div className="mb-5">
                <Transition appear show={modal6} as={Fragment}>
                    <Dialog as="div" open={modal6} onClose={() => setModal6(true)}>
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0" />
                        </Transition.Child>
                        <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '100%', margin: 'auto' }}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-5xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Hotel Options</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                <IconX />
                                            </button>
                                        </div>

                                        <div className="p-3 pt-2  space-y-5">
                                            <div className="overflow-x-auto">
                                                <table className="table-auto w-full border-collapse border border-gray-300">
                                                    <thead>

                                                        <tr className="theme_color-200" style={{ fontSize: '12px' }}>
                                                            {/* <th className="border border-gray-300  theme_color text-white px-1 py-1 ">Select</th> */}
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2 ">Hotel Name</th>
                                                            <th className="border border-gray-300  theme_color text-white px-2 py-2 ">Address</th>
                                                            <th className="border border-gray-300  theme_color text-white px-2 py-2 ">Room Type</th>
                                                            <th className="border border-gray-300  theme_color text-white px-2 py-2">Meal Plan</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2 ">Base Fare</th>                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2 ">Tax</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2 ">Total Fare</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2 ">
                                                                Status
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {hotelOptions.map((Hotels, index) => (

                                                            <React.Fragment key={index}>
                                                                {Hotels.Rooms?.map((room: {
                                                                    option_room_id: string | number | readonly string[] | undefined;
                                                                    room_type: React.ReactNode;
                                                                    meal_plan: React.ReactNode;
                                                                    base_fare: React.ReactNode;
                                                                    tax: React.ReactNode;
                                                                    total_fare: React.ReactNode;
                                                                    is_approved?: string;

                                                                }, i: React.Key | null | undefined) => (
                                                                    <tr key={i} className="hover:bg-gray-50">

                                                                        {/* {i === 0 ? (
                                                                            <td rowSpan={Hotels.Rooms.length} className="border border-gray-300 text-xs px-2 py-2">
                                                                                <input
                                                                                    type="checkbox"
                                                                                    value={Hotels.id}
                                                                                    checked={selectedHotels.includes(Hotels.id)}
                                                                                    onChange={(e) => handleCheckboxChange(e, Hotels.id)}
                                                                                    disabled={isHotelFullyApproved(Hotels)}  
                                                                                    className="form-checkbox h-4 w-4 text-blue-600"
                                                                                />

                                                                            </td>
                                                                        ) : null} */}

                                                                        {i === 0 ? (
                                                                            <td rowSpan={Hotels.Rooms.length} className="border border-gray-300 text-xs px-2 py-2">
                                                                                {Hotels.hotel_name}
                                                                            </td>
                                                                        ) : null}

                                                                        {i === 0 ? (
                                                                            <td rowSpan={Hotels.Rooms.length} className="border border-gray-300 text-xs px-2 py-2">
                                                                                {Hotels.hotel_address}
                                                                            </td>
                                                                        ) : null}

                                                                        <td className="border border-gray-300 text-xs px-2 py-2">
                                                                            <div className="flex items-center gap-2">
                                                                                {/* <input
                                                                                    type="radio"
                                                                                    name={`selectedRoom_${Hotels.id}`}
                                                                                    value={room.option_room_id}
                                                                                    onChange={() => handleRoomSelect(Hotels.id, room)}
                                                                                    className={`form-radio h-4 w-4
                                                                   ${isRoomApproved(room) ||
                                                                                            isHotelFullyApproved(Hotels) ||
                                                                                            !selectedHotels.includes(Hotels.id)
                                                                                            ? "pointer-events-none opacity-100" // disable but no visual change
                                                                                            : ""
                                                                                        }
                                                               `}
                                                                                /> */}
                                                                                <input
                                                                                    type="radio"
                                                                                    name={`selectedRoom_${Hotels.id}`}
                                                                                    value={room.option_room_id}
                                                                                    onClick={() => handleRoomSelect(Hotels.id, room)}
                                                                                    checked={selectedRooms[Hotels.id] === room.option_room_id}
                                                                                    disabled={isRoomApproved(room) || isHotelFullyApproved(Hotels)}
                                                                                    className="form-radio h-4 w-4"
                                                                                />






                                                                                {room.room_type}
                                                                            </div>
                                                                        </td>

                                                                        <td className="border border-gray-300 text-xs px-2 py-2">
                                                                            {room.meal_plan}
                                                                        </td>

                                                                        <td className="border border-gray-300 text-xs px-2 py-2">
                                                                            {String(room.base_fare).replace(/[\[\]]/g, "")}
                                                                        </td>


                                                                        <td className="border border-gray-300 text-xs px-2 py-2">
                                                                            {room.tax}
                                                                        </td>

                                                                        <td className="border border-gray-300 text-xs px-2 py-2">
                                                                            {room.total_fare}
                                                                        </td>
                                                                        <td className="border border-gray-300 text-xs px-2 py-2">
                                                                            {room.is_approved === "1" ? (
                                                                                <span className="text-green-600 font-semibold">Approved</span>
                                                                            ) : (
                                                                                <span className="text-orange-500 font-semibold">Pending</span>
                                                                            )}
                                                                        </td>

                                                                    </tr>
                                                                ))}

                                                                <tr>
                                                                    <td colSpan={9} className="p-1 bg-gray-200"></td>
                                                                </tr>
                                                            </React.Fragment>
                                                        ))}

                                                    </tbody>
                                                </table>
                                            </div>

                                            <div className="mt-8 flex items-center justify-end">
                                                <button className="btn btn-success" onClick={() => handleApproveHotelSBT(selectedHotels)}>
                                                    Approve Hotels
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
            <div className="mb-1">
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(false)}>
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0" />
                        </Transition.Child>

                        <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '30%', margin: 'auto' }}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Reason</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                <IconX />
                                            </button>
                                        </div>

                                        <div className="p-5">
                                            <div className="flex sm:flex-row flex-col">
                                                <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                    Rejection Reason
                                                </label>
                                                <textarea
                                                    id="horizontalAssessmentCode"
                                                    // type="text"
                                                    placeholder="Enter Rejection Reason"
                                                    value={InputValues.Comment}
                                                    onChange={(e) => handleInputChange('Comment', e.target.value)}
                                                    className="textarea"
                                                    required
                                                />
                                            </div>

                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger test2" onClick={() => handleClear()}>
                                                    Close
                                                </button>
                                                <button type="submit" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={() => Reject()}>
                                                    Submit
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>

            {loading ? ( // Display loader if loading state is true
                <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className="theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                </div>
            ) : (
                <div className="">
                    {Data && (
                        <>
                            <div className=" align-right">
                                <div className="ml-6">
                                    <button onClick={copyToClipboard} className="btn button_color test2  btn-success">
                                        Copy To Clipboard
                                    </button>
                                    <div className="pl-7">{copied && <span className="text-green-500 text-xs">Copied !</span>}</div>
                                </div>
                            </div>
                            {(Data.status === 'Approved' || Data.status === 'TBA | Approved') && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                </tr>
                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Visiting City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>
                                                                {Admin_id == '1' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Hotel </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Check In-date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Check Out-date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">No. of Nights</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Pending for Bucket Approval' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell  title   ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                </tr>
                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Visiting City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>
                                                                {Admin_id == '1' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Hotel </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Check In-date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Check Out-date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">No. of Nights</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {(Data.status == 'Pending for Approval' || Data.status == 'TBA Unassigned | Pending for Approval') && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                </tr>
                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Visiting City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>
                                                                {Admin_id == '1' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Hotel </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Check In-date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Check Out-date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">No. of Nights</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {(Data.status == 'Accepted By Vendor' || Data.status == 'Accepted By Cotrav') && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                </tr>
                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Visiting City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>
                                                                {Admin_id == '1' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Preferred Hotel </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check In-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check out-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> No. of Nights </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Cancelled By SPOC' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell title text-red-500">{Data.spoc_cancel_reason || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.spoc_cancel_date)}</td>
                                                                </tr>
                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Visiting City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>
                                                                {Admin_id == '1' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Preferred Hotel </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check In-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check out-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> No. of Nights </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Cancelled By Employee' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell title text-red-500">{Data.employee_cancel_reason || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.employee_cancel_date)}</td>
                                                                </tr>
                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Visiting City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>
                                                                {Admin_id == '1' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Preferred Hotel </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check In-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check out-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> No. of Nights </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Rejected By Approver' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell title "> Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.auth_accept_time === '0000-00-00 00:00:00' || rowData.auth_accept_time === null ? 'NA' : formatDate(rowData.auth_accept_time)}
                                                            </td>
                                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell title text-red-500">{Data.auth_reject_reason}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.auth_reject_time)}</td>
                                                                </tr>
                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Visiting City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>
                                                                {Admin_id == '1' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Preferred Hotel </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check In-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check out-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> No. of Nights </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Assigned' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                </tr>
                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Visiting City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>
                                                                {Admin_id == '1' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Preferred Hotel </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check In-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check out-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> No. of Nights </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED HOTEL DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Assign Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_assign_time)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Room Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.assigned_room_type}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Hotel Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.assigned_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Hotel Address</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.assigned_hotel_address}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Hotel Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.hotel_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Voucher Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.voucher_number}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Room Occupancy</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.room_occupancy}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </React.Fragment>
                                                            ))}
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Assigned and Invoice Created' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            {Data && (
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking ID</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Approval Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                ? 'NA'
                                                                                : formatDate(Data.auth_accept_time)}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Voucher</td>
                                                                        <td className="mb-5 mr-5 table-cell title">
                                                                            {Data.voucher ? (
                                                                                <a href={Data.voucher} target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>
                                                                                    Click To Open
                                                                                </a>
                                                                            ) : (
                                                                                <span style={{ color: 'red' }}>Voucher is not available</span>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                    {/* <tr>
                                                                <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {rowData.room_type_name}
                                                                    <br />
                                                                    {Data.room_type_2_name}
                                                                </td>
                                                            </tr> */}

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Visiting City </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                    </tr>

                                                                    {Admin_id == '1' && (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                        </tr>
                                                                    )}

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title ">Preferred Hotel </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Check In-date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Check out-date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> No. of Nights </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {(() => {
                                                                                const type = Data.created_type;

                                                                                if (!type || type === 'NA' || type === '') {
                                                                                    return 'NA';
                                                                                }

                                                                                const lowerType = type.toLowerCase();

                                                                                if (lowerType === 'taxivaxi') {
                                                                                    return 'Cotrav (offline)';
                                                                                } else if (lowerType === 'employee') {
                                                                                    return 'Employee (online)';
                                                                                } else if (lowerType === 'spoc') {
                                                                                    return 'Spoc (online)';
                                                                                } else {
                                                                                    return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                    {has_assessment_codes ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                            </td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                    {Admin_id == '13' ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            )}
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED HOTEL DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Assign Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_assign_time)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Room Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.assigned_room_type}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Hotel Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.assigned_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Hotel Address</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.assigned_hotel_address}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Hotel Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.hotel_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Voucher Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.voucher_number}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Room Occupancy</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.room_occupancy}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/* <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-5 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            {Data && (
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Invoice Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                                    </tr>
                                                                
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Voucher</td>
                                                                        <td className="mb-5 mr-5 table-cell title">
                                                                            {Data.voucher ? (
                                                                                <a href={Data.voucher} target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>
                                                                                    Click To Open
                                                                                </a>
                                                                            ) : (
                                                                                <span style={{ color: 'red' }}>Voucher is not available</span>
                                                                            )}
                                                                        </td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Invoice Status</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                    </tr>
                                                                </tbody>
                                                            )}
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div> */}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Client Comment </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Vendor Reply </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.comment_taxivaxi || 'NA'}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </React.Fragment>
                                                            ))}
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Invoice Cancelled' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            {Data && (
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking ID</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Approval Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                ? 'NA'
                                                                                : formatDate(Data.auth_accept_time)}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell title text-red-500">{Data.taxivaxi_reject_reason}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Voucher</td>
                                                                        <td className="mb-5 mr-5 table-cell title">
                                                                            {Data.voucher ? (
                                                                                <a href={Data.voucher} target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>
                                                                                    Click To Open
                                                                                </a>
                                                                            ) : (
                                                                                <span style={{ color: 'red' }}>Voucher is not available</span>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                    {/* <tr>
                                                                <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {rowData.room_type_name}
                                                                    <br />
                                                                    {Data.room_type_2_name}
                                                                </td>
                                                            </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Visiting City </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title ">Preferred Hotel </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Check In-date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Check out-date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> No. of Nights </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {(() => {
                                                                                const type = Data.created_type;

                                                                                if (!type || type === 'NA' || type === '') {
                                                                                    return 'NA';
                                                                                }

                                                                                const lowerType = type.toLowerCase();

                                                                                if (lowerType === 'taxivaxi') {
                                                                                    return 'Cotrav (offline)';
                                                                                } else if (lowerType === 'employee') {
                                                                                    return 'Employee (online)';
                                                                                } else if (lowerType === 'spoc') {
                                                                                    return 'Spoc (online)';
                                                                                } else {
                                                                                    return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                    {has_assessment_codes ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                            </td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                    {Admin_id == '13' ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            )}
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED HOTEL DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Assign Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_assign_time)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Room Type</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.assigned_room_type}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Hotel Name</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.assigned_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Hotel Address</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.assigned_hotel_address}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Hotel Contact</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.hotel_contact}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Voucher Number</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.voucher_number}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Room Occupancy</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.room_occupancy}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/* <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                <div className="py-5 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            {Data && (
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Invoice Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                                    </tr>
                                                            <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Invoice Status</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                    </tr>
                                                                </tbody>
                                                            )}
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div> */}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Client Comment </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Vendor Reply </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.comment_taxivaxi || 'NA'}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </React.Fragment>
                                                            ))}
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Booking Requested' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        {Data && (
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking ID</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Approval Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                </tr>
                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Visiting City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                </tr>
                                                                {Admin_id == '1' && (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Preferred Hotel </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check In-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> Check out-date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title "> No. of Nights </td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {(() => {
                                                                            const type = Data.created_type;

                                                                            if (!type || type === 'NA' || type === '') {
                                                                                return 'NA';
                                                                            }

                                                                            const lowerType = type.toLowerCase();

                                                                            if (lowerType === 'taxivaxi') {
                                                                                return 'Cotrav (offline)';
                                                                            } else if (lowerType === 'employee') {
                                                                                return 'Employee (online)';
                                                                            } else if (lowerType === 'spoc') {
                                                                                return 'Spoc (online)';
                                                                            } else {
                                                                                return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                            }
                                                                        })()}
                                                                    </td>
                                                                </tr>
                                                                {has_assessment_codes ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Admin_id == '13' ? (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                ) : (
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        )}
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {(Data.status == 'Rejected By Vendor' || Data.status == 'Rejected By Cotrav') && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            {Data && (
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking ID</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Approval Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                ? 'NA'
                                                                                : formatDate(Data.auth_accept_time)}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Rejection Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell title text-red-500">{Data.taxivaxi_reject_reason}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Rejection Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_reject_time)}</td>
                                                                    </tr>
                                                                    {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Visiting City </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                    </tr>
                                                                    {Admin_id == '1' && (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                        </tr>
                                                                    )}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title ">Preferred Hotel </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Check In-date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Check out-date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> No. of Nights </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {(() => {
                                                                                const type = Data.created_type;

                                                                                if (!type || type === 'NA' || type === '') {
                                                                                    return 'NA';
                                                                                }

                                                                                const lowerType = type.toLowerCase();

                                                                                if (lowerType === 'taxivaxi') {
                                                                                    return 'Cotrav (offline)';
                                                                                } else if (lowerType === 'employee') {
                                                                                    return 'Employee (online)';
                                                                                } else if (lowerType === 'spoc') {
                                                                                    return 'Spoc (online)';
                                                                                } else {
                                                                                    return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                    {has_assessment_codes ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                            </td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                    {Admin_id == '13' ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            )}
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Booking Cancelled' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            {Data && (
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking ID</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Approval Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                ? 'NA'
                                                                                : formatDate(Data.auth_accept_time)}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell title text-red-500">{Data.taxivaxi_reject_reason}</td>
                                                                    </tr>
                                                                    {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Room Type Requested</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.room_type_name}
                                                                <br />
                                                                {Data.room_type_2_name}
                                                            </td>
                                                        </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Visiting City </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                    </tr>
                                                                    {Admin_id == '1' && (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                        </tr>
                                                                    )}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Nearby Location</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.nearby_location}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.preferred_hotel}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Check In-date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.arrival_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> Check out-date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.dep_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title "> No. of Nights </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.days}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {(() => {
                                                                                const type = Data.created_type;

                                                                                if (!type || type === 'NA' || type === '') {
                                                                                    return 'NA';
                                                                                }

                                                                                const lowerType = type.toLowerCase();

                                                                                if (lowerType === 'taxivaxi') {
                                                                                    return 'Cotrav (offline)';
                                                                                } else if (lowerType === 'employee') {
                                                                                    return 'Employee (online)';
                                                                                } else if (lowerType === 'spoc') {
                                                                                    return 'Spoc (online)';
                                                                                } else {
                                                                                    return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                    {has_assessment_codes ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                            </td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.ass_code === null || Data.ass_code === 'NA' || Data.ass_code === '' ? 'NA' : Data.ass_code}
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                    {Admin_id == '13' ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            )}
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            {passengerData.map((passenger, index) => (
                                                                <React.Fragment key={index}>
                                                                    <tbody>
                                                                        <tr>
                                                                            <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                Passenger {index + 1}
                                                                            </th>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Employee Id</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Contact Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                    <div>
                                        {Data.created_type == 'Spoc' ||
                                            (Data.created_type == 'spoc' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Contact </td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title ">Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Tier</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_tier || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_city_names || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Categories</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_categories || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Included Meal</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_eligibility_meal || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Max Budget Per Night</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.hotel_budget || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    )}{' '}
                </div>
            )}
        </div>
    );
};

export default ActiveUnassignedHotelDetail;
