import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setPageTitle } from '../../store/themeConfigSlice';
import CodeHighlight from '../../components/Highlight';
import IconCode from '../../components/Icon/IconCode';
import IconDroplet from '../../components/Icon/IconDroplet';
import ReactApexChart from 'react-apexcharts';
import { useNavigate } from 'react-router-dom';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';
import useAuth from '../UseAuth';
import Swal from 'sweetalert2';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../components/Icon/IconX';
import UpcomingCard from '../Approver2/upcomingBooking';

interface HotelOption {
    carrier: any;
    hotel_name: string;
    hotel_code: string;
    total_fare: string;
    id: any;
    base_fares: string;
    checkout_date: string;
    checkin_date: string;
    tax: string;
    hotel_address: string;
    is_approved: string;
    Hotels: string;
}
interface FlightOption {
    carrier: any;
    duration: string;
    is_refundable: string;
    fare_details: any;
    no_of_stops: string;
    via: string;
    id: string;
    price: string;
    flight_no: string;
    airline_name: string;
    from_city: string;
    to_city: string;
    departure_time: string;
    arrival_time: string;
    return_date: string;
    is_approved: string;
    Faredetails?: FareDetail[];
    fares: FareDetail[];
    booking_id: string;
    flight_option_fare_id: string;
    is_approved_old: string;
    fare_type: string;
    isApproved: string;
}
interface FareDetail {
    fare_type: string;
    price: number;
    currency: string;
    class: string;
    flight_option_fare_id: string;
}
const dashboard: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Dashboard'));
    }, [dispatch]);
    const [loading, setLoading] = useState(true);
    const [loading2, setloading2] = useState(false);
    const [loading3, setloading3] = useState(false);
    const [card1, setCard1] = useState(['']);
    const [card2, setCard2] = useState(['']);
    const [card3, setCard3] = useState(['']);
    const [card4, setCard4] = useState(['']);
    const [card5, setCard5] = useState(['']);
    const [card6, setCard6] = useState(['']);
    const has_auth_level_after_options = localStorage.getItem('has_auth_level_after_options') ?? 0;
    const access_token = localStorage.getItem('approver2_access_token');
    const currentRole = localStorage.getItem('currentRole');
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        // document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
        document.documentElement.style.setProperty('--variable--pie--shade1', themeColor.Pie_chart_color['shadeColor1']);
        document.documentElement.style.setProperty('--variable--pie--shade2', themeColor.Pie_chart_color['shadeColor2']);
        document.documentElement.style.setProperty('--variable--pie--shade3', themeColor.Pie_chart_color['shadeColor3']);
        document.documentElement.style.setProperty('--variable--pie--shade4', themeColor.Pie_chart_color['shadeColor4']);
        document.documentElement.style.setProperty('--variable--pie--shade5', themeColor.Pie_chart_color['shadeColor5']);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }
    const storedCardColor = localStorage.getItem(`${currentRole}_card_bg_color`);
    if (storedCardColor) {
        document.documentElement.style.setProperty('--variable--Card_bgColor', storedCardColor);
    }
    const themecolor = getComputedStyle(document.documentElement).getPropertyValue('--variable--body--maincolor').trim();
    const shade1 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade1').trim();
    const shade2 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade2').trim();
    const shade3 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade3').trim();
    const shade4 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade4').trim();
    const shade5 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade5').trim();
    const [bookings, setBookings] = useState<any>(null);
    const admin_id = localStorage.getItem('approver2_admin_id') == '1';
    useEffect(() => {
        FetchUpcomingData();
    }, []);
    const FetchUpcomingData = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                const response = await fetch(`${API_BASE_URL}/employee/getAllAuthTwoDashboardUpcomingBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                if (data && data.response) {
                    // console.log(data.response.Bookings);
                    setBookings(data.response.Bookings);
                }
            }
        } catch (error) {
            console.error('Error fetching upcoming bookings:', error);
        }
    };
    useEffect(() => {
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setLoading(true);

            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/approver2/Home`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                setLoading(false);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    };
    useEffect(() => {
        detailsData();
    }, []);
    const detailsData = async () => {
        try {
            if (access_token) {
                // If access_token exists, proceed with making the API call
                //  const access_token ='0db0cc83b9f5e681cf886c7988af1cb2';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/approver2/Home`, {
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
                // console.log(data);
                const total = data.response.TotalBookings;

                const totalbooking = total.total_active_users;
                // console.log(pending_taxi);
                setCard1(totalbooking);
                // pendingbus
                const pending_booking = total.total_bookings_count;
                // console.log(pending_booking);
                setCard2(pending_booking);
                //pendingtrain
                const pending_train = total.uc_total_bookings_count;
                // console.log(pending_train);
                setCard3(pending_train);
                //pendingflight
                const pending_flight = total.pa_total_bookings_count;
                // console.log(pending_flight);
                setCard4(pending_flight);
                //pendingHotel
                const pending_hotel = total.pi_total_bookings_count;
                // console.log(pending_hotel);
                setCard5(pending_hotel);
                //pendingtotal
                let pendingTotal = total.total_invoice_amount;

                // Convert to number if it's a string and format to 2 decimal places
                if (typeof pendingTotal === 'string') {
                    pendingTotal = parseFloat(pendingTotal);
                }
                const formattedPendingTotal = pendingTotal.toFixed(2);

                setCard6(formattedPendingTotal);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    // pie Total booking
    const [pieData, setPieData] = useState<{
        options: {
            chart: {
                height: number;
                type: string;
            };
            labels: string[];
        };
        series: number[];
    }>({
        options: {
            chart: {
                height: 350,
                type: 'pie', // Use pie chart type
            },
            labels: [],
        },
        series: [],
    });

    const [chartData5, setChartData5] = useState<{
        options: {
            chart: {
                type: string;
            };
            xaxis: {
                categories: string[];
            };
        };
        series: {
            name: string;
            data: number[];
            color?: string;
        }[];
    }>({
        options: {
            chart: {
                type: 'bar',
            },
            xaxis: {
                categories: [],
            },
        },
        series: [],
    });
    useEffect(() => {
        fetchPieData();
    }, []);

    const fetchPieData = async () => {
        try {
            if (access_token) {
                // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
                // const access_token ='0db0cc83b9f5e681cf886c7988af1cb2';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/approver2/Home`, {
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
                // console.log(data.response);
                const Booking = data.response.TotalBookings;
                //console.log(Booking);

                const filteredBooking = {
                    busbooking: Booking.taxi_bookings_count,
                    flightbooking: Booking.bus_bookings_count,
                    hotelbooking: Booking.train_bookings_count,
                    trainbooking: Booking.hotel_bookings_count,
                    taxibooking: Booking.flight_bookings_count,
                };
                const pieChartColors = [shade1, shade2, shade3, shade4, shade5];
                // const categories = Object.keys(filteredBooking);
                const values = Object.values(filteredBooking).map((value: any) => parseInt(value));

                const pieData = {
                    options: {
                        chart: {
                            height: 300, // Add the height property
                            type: 'pie',
                        },
                        labels: ['taxi', ' Bus', 'Train', 'Hotel', 'Flight'],
                        colors: pieChartColors,
                        responsive: [
                            {
                                breakpoint: 480,
                                options: {
                                    chart: {
                                        width: 300,
                                    },
                                },
                            },
                        ],
                        stroke: {
                            show: false,
                        },
                        legend: {
                            position: 'bottom', // Hide the legend
                        },
                        dataLabels: {
                            enabled: true,
                            formatter: function (val: any, opts: any) {
                                return opts.w.config.series[opts.seriesIndex]; // Show raw values
                            },
                            style: {
                                fontSize: '10px',
                            },
                        },
                    },
                    series: values,
                };

                setPieData(pieData);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    //pie Upcoming trips
    const [pieData1, setPieData1] = useState<{
        options: {
            chart: {
                height: number;
                type: string;
            };
            labels: string[];
        };
        series: number[];
    }>({
        options: {
            chart: {
                height: 350,
                type: 'pie', // Use pie chart type
            },
            labels: [],
        },
        series: [],
    });

    useEffect(() => {
        fetchPieData1();
    }, []);

    const fetchPieData1 = async () => {
        try {
            if (access_token) {
                // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
                // const access_token ='0db0cc83b9f5e681cf886c7988af1cb2';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/approver2/Home`, {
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
                // console.log(data.response);
                const Booking = data.response.TotalBookings;
                //console.log(Booking);

                // Filter out the desired keys
                const filteredBooking = {
                    busbooking: Booking.uc_taxi_bookings_count,
                    flightbooking: Booking.uc_bus_bookings_count,
                    hotelbooking: Booking.uc_train_bookings_count,
                    trainbooking: Booking.uc_hotel_bookings_count,
                    taxibooking: Booking.uc_flight_bookings_count,
                };

                // const categories = Object.keys(filteredBooking);
                const values = Object.values(filteredBooking).map((value: any) => parseInt(value));
                const pieChartColors = [shade1, shade2, shade3, shade4, shade5];
                const pieData1 = {
                    options: {
                        chart: {
                            height: 300, // Add the height property
                            type: 'pie',
                        },
                        labels: ['taxi', ' Bus', 'Train', 'Hotel', 'Flight'],
                        colors: pieChartColors,
                        responsive: [
                            {
                                breakpoint: 480,
                                options: {
                                    chart: {
                                        width: 300,
                                    },
                                },
                            },
                        ],
                        stroke: {
                            show: false,
                        },
                        legend: {
                            position: 'bottom', // Hide the legend
                        },
                        dataLabels: {
                            enabled: true,
                            formatter: function (val: any, opts: any) {
                                return opts.w.config.series[opts.seriesIndex]; // Show raw values
                            },
                            style: {
                                fontSize: '10px',
                            },
                        },
                    },
                    series: values,
                };

                setPieData1(pieData1);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    //pie pending invoice

    const [pieData2, setPieData2] = useState<{
        options: {
            chart: {
                height: number;
                type: string;
            };
            labels: string[];
        };
        series: number[];
    }>({
        options: {
            chart: {
                height: 350,
                type: 'pie', // Use pie chart type
            },
            labels: [],
        },
        series: [],
    });

    useEffect(() => {
        fetchPieData2();
    }, []);

    const fetchPieData2 = async () => {
        try {
            if (access_token) {
                // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
                // const access_token ='0db0cc83b9f5e681cf886c7988af1cb2';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/approver2/Home`, {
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
                // console.log(data.response);
                const Booking = data.response.TotalBookings;
                //console.log(Booking);

                // Filter out the desired keys
                const filteredBooking = {
                    busbooking: Booking.pi_taxi_bookings_count,
                    flightbooking: Booking.pi_bus_bookings_count,
                    hotelbooking: Booking.pi_train_bookings_count,
                    trainbooking: Booking.pi_hotel_bookings_count,
                    taxibooking: Booking.pi_flight_bookings_count,
                };

                // const categories = Object.keys(filteredBooking);
                const values = Object.values(filteredBooking).map((value: any) => parseInt(value));
                const pieChartColors = [shade1, shade2, shade3, shade4, shade5];
                const pieData2 = {
                    options: {
                        chart: {
                            height: 300, // Add the height property
                            type: 'pie',
                        },
                        labels: ['taxi', ' Bus', 'Train', 'Hotel', 'Flight'],
                        colors: pieChartColors,
                        responsive: [
                            {
                                breakpoint: 480,
                                options: {
                                    chart: {
                                        width: 300,
                                    },
                                },
                            },
                        ],
                        stroke: {
                            show: false,
                        },
                        legend: {
                            position: 'bottom', // Hide the legend
                        },
                        dataLabels: {
                            enabled: true,
                            formatter: function (val: any, opts: any) {
                                return opts.w.config.series[opts.seriesIndex]; // Show raw values
                            },
                            style: {
                                fontSize: '10px',
                            },
                        },
                    },
                    series: values,
                };

                setPieData2(pieData2);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const [HotelData, setHotelData] = useState<{
        options: {
            chart: {
                height: number;
                type: string;
            };
            labels: string[];
        };
        series: number[];
    }>({
        options: {
            chart: {
                height: 350,
                type: 'pie', // Use pie chart type
            },
            labels: [],
        },
        series: [],
    });
    const [HotelchartData5, setHotelChartData5] = useState<{
        options: {
            chart: {
                type: string;
            };
            xaxis: {
                categories: string[];
            };
        };
        series: {
            name: string;
            data: number[];
            color?: string;
        }[];
    }>({
        options: {
            chart: {
                type: 'bar',
            },
            xaxis: {
                categories: [],
            },
        },
        series: [],
    });
    useEffect(() => {
        fetchHotel();
    }, []);

    const fetchHotel = async () => {
        try {
            if (access_token) {
                // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
                // const access_token ='0db0cc83b9f5e681cf886c7988af1cb2';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/approver2/Home`, {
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
                const data1 = responseData.response.TotalBookings;
                const HotelBooking = {
                    taxi: data1.bucket_0_count,
                    Bus: data1.bucket_1_count,
                    Train: data1.bucket_2_count,
                    Hotel: data1.bucket_3_count,
                    Flight: data1.bucket_4_count,
                };
                // console.log(HotelBooking);
                const valuespie = Object.values(HotelBooking).map((value: any) => parseInt(value));
                const pieChartColors = [shade1, shade2, shade3, shade4, shade5];
                const categories = ['Bucket 0', ' Bucket 1', 'Bucket 2', 'Bucket 3', 'Bucket 4'];
                const pieData_hotel = {
                    options: {
                        chart: {
                            height: 350, // Add the height property
                            type: 'pie',
                        },
                        labels: categories,
                        colors: pieChartColors,
                        responsive: [
                            {
                                breakpoint: 480,
                                options: {
                                    chart: {
                                        width: 350,
                                    },
                                },
                            },
                        ],
                        stroke: {
                            show: false,
                        },
                        legend: {
                            // position: bottom, // Hide the legend
                        },
                        dataLabels: {
                            enabled: true,
                            formatter: function (val: any, opts: any) {
                                return opts.w.config.series[opts.seriesIndex]; // Show raw values
                            },
                            style: {
                                fontSize: '10px',
                            },
                        },
                    },
                    series: valuespie,
                };

                setHotelData(pieData_hotel);

                const seriesData = [
                    {
                        name: 'Assigned',
                        data: Object.values(HotelBooking).map((value: any) => parseInt(value)),
                        color: '#785eff',
                    },
                ];

                const chartData6 = {
                    options: {
                        chart: {
                            type: 'bar',
                        },
                        xaxis: {
                            categories: categories,
                        },
                    },
                    series: seriesData,
                };

                setHotelChartData5(chartData6);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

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
            return `${inputFormattedDate} - ${inputFormattedTime}`;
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
    const tourTypeMap: Record<number, string> = {
        1: 'Local',
        2: 'Outstation',
        3: 'Radio',
    };

    const handleApprove = async (type: string, id: string, reference_no: string) => {
        let endpoint = '';
        // console.log('jek');
        switch (type) {
            case 'taxi':
                endpoint = `${API_BASE_URL}/taxis/acceptAuthtwoBooking`;
                break;
            case 'train':
                endpoint = `${API_BASE_URL}/trains/acceptAuthtwoTrainBooking`;
                break;
            case 'hotel':
                endpoint = `${API_BASE_URL}/hotels/acceptAuthtwoHotelBooking`;
                break;
            case 'bus':
                endpoint = `${API_BASE_URL}/bus/acceptAuthtwoBusBooking`;
                break;
            case 'flight':
                endpoint = `${API_BASE_URL}/flights/acceptAuthtwoFlightBooking`;
                break;
            default:
                return;
        }

        const confirmation = await Swal.fire({
            title: 'Approve Booking',
            html: `<span style="color: green;">Are you sure you want to approve this ${type} booking?</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,
            showCancelButton: true,
            confirmButtonColor: '#008000',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes!',
            customClass: 'sweet-alerts',
        });

        if (confirmation.isConfirmed && access_token) {
            setloading2(true);
            // prepare form data
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('booking_id', id);
            formData.append('send_sms', '1');
            formData.append('send_email', '1');

            // immediately mark as accepted (UI update)
            // setAcceptIds((prevIds: string[]) => [...prevIds, id]);

            try {
                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();
                setloading2(false);
                if (response.ok && data.success === '1') {
                    Swal.fire({
                        title: 'Booking Approved',
                        html: `<span style="color: green;">The booking has been successfully approved</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,
                        icon: 'success',
                        customClass: 'sweet-alerts',
                    }).then(() => {
                        location.reload();
                    });
                } else {
                    Swal.fire({
                        title: 'Error',
                        text: data.error || 'Failed to approve booking.',
                        icon: 'error',
                    });
                }
            } catch (error) {
                setloading2(false);
                Swal.fire({
                    title: 'Error',
                    text: 'Something went wrong while approving booking.',
                    icon: 'error',
                });
            }
        }
    };

    const [modal5, setModal5] = useState(false);
    const [selectedRowData, setSelectedRowData] = useState<any>(null);
    const [InputValues, setInputValues] = useState({ Comment: '' });

    const handleReject = (type: string, rowData: any) => {
        setSelectedRowData({ ...rowData, type }); // save booking data + type
        setModal5(true); // open modal
    };

    const handleInputChange = (field: string, value: string) => {
        setInputValues((prev) => ({ ...prev, [field]: value }));
    };

    const handleClear = () => {
        setModal7(false);
        setSelectedFlights([]);
        setSelectedFare({});
        setModal6(false);
        setModal5(false);
        setInputValues({ Comment: '' });
        setSelectedRowData(null);
        setSelectedFlights([]);
        setSelectedFare({});
    };
    const Reject = async (rowData: any) => {
        if (!access_token || !rowData) return;

        const { id, reference_no, type } = rowData;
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
        // decide endpoint
        let endpoint = '';
        switch (type) {
            case 'taxi':
                endpoint = `${API_BASE_URL}/taxis/rejectAuthtwoBooking`;
                break;
            case 'train':
                endpoint = `${API_BASE_URL}/trains/rejectAuthtwoTrainBooking`;
                break;
            case 'hotel':
                endpoint = `${API_BASE_URL}/hotels/rejectAuthtwoHotelBooking`;
                break;
            case 'bus':
                endpoint = `${API_BASE_URL}/bus/rejectAuthtwoBusBooking`;
                break;
            case 'flight':
                endpoint = `${API_BASE_URL}/flights/rejectAuthtwoFlightBooking`;
                break;
            default:
                return;
        }

        const formData = new URLSearchParams();
        formData.append('access_token', access_token);
        formData.append('booking_id', id);
        formData.append('send_sms', '1');
        formData.append('send_email', '1');
        formData.append('reason_cancel', InputValues.Comment);

        // Sweet alert confirmation
        const confirmation = await Swal.fire({
            title: 'Reject Booking',
            html: `<span style="color: red;">Are you sure you want to reject this ${type} booking?</span><br/><strong>Booking ID: ${reference_no}</strong>`,
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, Reject it!',
            customClass: 'sweet-alerts',
        });

        if (confirmation.isConfirmed) {
            setloading3(true);
            try {
                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: formData.toString(),
                });

                const data = await response.json();
                setloading3(false);

                if (response.ok && data.success == '1') {
                    setModal5(false);
                    setInputValues({ Comment: '' });

                    Swal.fire({
                        title: 'Booking Rejected',
                        html: `<span style="color: red;">The booking has been successfully rejected</span><br/><strong>Booking ID: ${reference_no}</strong>`,
                        iconHtml: '<i class="fa fa-check" style="font-size: 2rem; color: red;"></i>',
                        customClass: { popup: 'sweet-alerts', icon: 'no-circle' },
                        didOpen: () => {
                            const iconElement = document.querySelector('.swal2-icon.no-circle') as HTMLElement;
                            if (iconElement) iconElement.style.borderColor = 'red';
                        },
                    }).then(() => location.reload());
                } else {
                    Swal.fire({ title: 'Error', text: data.error || 'Failed to reject booking.', icon: 'error' });
                }
            } catch (err) {
                setloading3(false);
                Swal.fire({ title: 'Error', text: 'Something went wrong while rejecting booking.', icon: 'error' });
            }
        }
    };

    const [modal6, setModal6] = useState(false);
    const [hotelOptions, setHotelOptions] = useState<HotelOption[]>([]);

    const handleDetailsButtonClick = async (rowData: any) => {
        try {
            if (access_token && currentRole) {
                const booking_id = rowData.id;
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
    const [selectedHotels, setSelectedHotels] = useState<string[]>([]);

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

            if (access_token) {
                const id = JSON.stringify(selectedHotels);

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('option_ids', id);

                console.log('Form Data:', formData.toString());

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

                    // setAcceptIds((prevIds) => [...prevIds, ...selectedHotels]); // Update approved IDs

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

    const [modal7, setModal7] = useState(false);
    const [flightOptions, setFlightOptions] = useState<FlightOption[]>([]);

    const handleDetailsButtonFlightClick = async (rowData: any) => {
        try {
            if (access_token) {
                const booking_id = rowData.id;
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', booking_id);

                const response = await fetch(`${API_BASE_URL}/flights/getCotravFlightOptions_new`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                if (!response.ok) throw new Error('Network response was not ok');

                const responseData = await response.json();
                const unapprovedData = responseData.data.unapprove_flight_option || [];
                const approvedData = responseData.data.approve_flight_option || [];

                // Add a marker field so UI knows which are approved
                const taggedUnapproved = unapprovedData.map((f: any) => ({
                    ...f,
                    isApproved: false,
                }));
                const taggedApproved = approvedData.map((f: any) => ({
                    ...f,
                    isApproved: true,
                }));

                // Merge both arrays
                const allFlightOptions = [...taggedUnapproved, ...taggedApproved];

                if (responseData.success === '1' && allFlightOptions.length > 0) {
                    setFlightOptions(allFlightOptions);
                    setModal7(true);
                } else {
                    Swal.fire({
                        icon: 'info',
                        title: 'No Flights Available',
                        text: 'No flight options are available for this booking.',
                        confirmButtonColor: '#3085d6',
                        confirmButtonText: 'Okay',
                        customClass: 'sweet-alerts',
                    });
                }
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Something went wrong while fetching flight options.',
                confirmButtonColor: '#d33',
            });
            console.error('Error fetching data:', error);
        }
    };
    const [selectedFlights, setSelectedFlights] = useState<string[]>([]);
    const handleCheckboxFlightChange = (e: React.ChangeEvent<HTMLInputElement>, flight: any, index: number) => {
        const { checked } = e.target;
        // Create a unique identifier by combining flight ID with index
        const uniqueId = `${flight.id}-${index}`;

        setSelectedFlights((prev) => {
            if (checked && prev.length >= 2) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Limit Reached',
                    text: 'You can only select up to 2 flights.',
                    customClass: 'sweet-alerts',
                });
                return prev;
            }

            return checked
                ? [...prev, uniqueId] // Add unique ID
                : prev.filter((id) => id !== uniqueId);
        });
    };
    const handleApproveFlightSBT = async () => {
        try {
            if (access_token && selectedFlights.length > 0) {
                // Prepare the flight options data in the required format
                const flightOptionsData = selectedFlights.map((uniqueId) => {
                    const fareId = selectedFare[uniqueId]; // Get selected fare ID

                    return {
                        flight_fare_id: fareId, // Use the fare ID directly
                    };
                });

                // Get booking_id from the first selected flight
                const firstUniqueId = selectedFlights[0];
                const firstFlightIndex = parseInt(firstUniqueId.split('-')[1], 10);
                const booking_id = flightOptions[firstFlightIndex]?.booking_id || '';

                // Prepare the request body
                const requestBody = {
                    booking_id: booking_id,
                    flight_options: flightOptionsData,
                };

                console.log('Request payload:', requestBody); // For debugging

                const confirmation = await Swal.fire({
                    title: 'Approve Options',
                    html: `<span style="color: green;">Are you sure you want to approve these flight options?</span>`,
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    // Show loading state
                    Swal.fire({
                        title: 'Processing...',
                        text: 'Please wait while we approve your flight options',
                        allowOutsideClick: false,
                        didOpen: () => {
                            Swal.showLoading();
                        },
                    });

                    const response = await fetch(`${API_BASE_URL}/flights/approveFlightOptions_new`, {
                        method: 'POST',
                        headers: {
                            Origin: '*',
                            'Access-Control-Request-Method': 'POST',
                        },
                        body: JSON.stringify(requestBody),
                    });

                    const data = await response.json();

                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Options Approved',
                            html: `<span style="color: green;">The options have been successfully approved</span>`,
                            icon: 'success',
                            customClass: 'sweet-alerts',
                        });
                        setModal7(false);
                        // Optionally refresh your data here
                    } else {
                        Swal.fire({
                            title: 'Something Went Wrong',
                            text: data.message || 'Please Try Later',
                            icon: 'error',
                            customClass: 'sweet-alerts',
                        });
                    }
                }
            } else {
                Swal.fire({
                    title: 'No Selection',
                    text: 'Please select at least one flight option to approve',
                    icon: 'warning',
                    customClass: 'sweet-alerts',
                });
            }
        } catch (error) {
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while processing your request. Please try again later.',
                icon: 'error',
            });
            console.error('Error approving flight options:', error);
        }
    };

    useEffect(() => {
        if (!modal6) {
            // Reset selections when modal closes
            setSelectedFlights([]);
            setSelectedFare({});
        }
    }, [modal6]);
    const [selectedFare, setSelectedFare] = useState<{ [flightId: string]: string }>({});

    const handleFareCheckboxChange = (flightId: string, fareId: string) => {
        setSelectedFare((prev) => ({
            ...prev,
            [flightId]: fareId, // store unique fareId per flight
        }));
    };

    useEffect(() => {
        if (!modal7) {
            // Reset selections when modal closes
            setSelectedFlights([]);
            setSelectedFare({});
        }
    }, [modal7]);
    const authLevel = String(has_auth_level_after_options);
    return (
        <div>
            <div className="panel">
                {(loading2 || loading3) && (
                    <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                        <div className="theme loader mb-4">
                            <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                        </div>
                        <p className="text-md theme-text font-semibold">{loading2 ? 'Approving your booking, please wait...' : 'Rejecting your booking, please wait...'}</p>
                    </div>
                )}
                <div className="mb-5">
                    <Transition appear show={modal7} as={Fragment}>
                        <Dialog as="div" open={modal7} onClose={() => setModal7(false)}>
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
                                                <div className="text-sm font-bold">Flight Options</div>
                                                <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => setModal7(false)}>
                                                    <IconX />
                                                </button>
                                            </div>

                                            <div className="p-3 pt-2 space-y-5">
                                                <div className="overflow-x-auto">
                                                    <table className="table-auto w-full border-collapse border border-gray-300">
                                                        {/* Table Header */}
                                                        <thead>
                                                            <tr className="theme_color-200" style={{ fontSize: '12px' }}>
                                                                <th className="border border-gray-300 theme_color text-white px-1 py-1">Select</th>
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2">Flight Name</th>
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2">Departure</th>
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2">Arrival</th>
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2">Via</th>
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2">Duration</th>
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2">Total Price</th>
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2">Status</th>
                                                            </tr>
                                                        </thead>
                                                        {/* Table Body */}
                                                        <tbody>
                                                            {(() => {
                                                                // Group flights by flight number and departure time
                                                                const flightGroups = new Map();

                                                                flightOptions.forEach((flight, index) => {
                                                                    const key = `${flight.flight_no}-${flight.departure_time}-${flight.isApproved ? 'approved' : 'unapproved'}`;
                                                                    if (!flightGroups.has(key)) {
                                                                        flightGroups.set(key, []);
                                                                    }
                                                                    flightGroups.get(key).push({ ...flight, originalIndex: index });
                                                                });

                                                                // Render each flight group
                                                                return Array.from(flightGroups.entries()).map(([key, flightsInGroup], groupIndex) => {
                                                                    const firstFlight = flightsInGroup[0];
                                                                    const uniqueFlightId = `${firstFlight.id}-${groupIndex}`;

                                                                    // Check if this flight is approved - use the isApproved field we added
                                                                    const isApproved =
                                                                        firstFlight.isApproved || firstFlight.is_approved_old === '1' || firstFlight.flight_option_fare_id || firstFlight.fare_type;

                                                                    // Combine all fares from all flights in this group and remove duplicates
                                                                    const allFares = flightsInGroup.flatMap((flight: any) => {
                                                                        if (flight.fares && flight.fares.length > 0) {
                                                                            return flight.fares;
                                                                        }
                                                                        // For approved flights without fares array, create a fare object from the flight data
                                                                        if (isApproved && !flight.fares) {
                                                                            return [
                                                                                {
                                                                                    flight_option_fare_id: flight.flight_option_fare_id,
                                                                                    fare_type: flight.fare_type,
                                                                                    price: flight.price,
                                                                                    source: flight.source,
                                                                                    // is_approved: "1"
                                                                                },
                                                                            ];
                                                                        }
                                                                        return [];
                                                                    });

                                                                    // Remove duplicate fares based on flight_option_fare_id
                                                                    const uniqueFares = allFares.reduce((acc: any[], fare: any) => {
                                                                        if (!acc.some((f) => f.flight_option_fare_id === fare.flight_option_fare_id)) {
                                                                            acc.push(fare);
                                                                        }
                                                                        return acc;
                                                                    }, []);

                                                                    return (
                                                                        <React.Fragment key={uniqueFlightId}>
                                                                            <tr className="hover:bg-gray-50">
                                                                                <td className="border border-gray-300 text-xs px-2 py-2 align-center">
                                                                                    {!isApproved ? (
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            value={uniqueFlightId}
                                                                                            onChange={(e) => handleCheckboxFlightChange(e, firstFlight, groupIndex)}
                                                                                            disabled={selectedFlights.length >= 2 && !selectedFlights.includes(uniqueFlightId)}
                                                                                            className="form-checkbox h-4 w-4 text-blue-600"
                                                                                        />
                                                                                    ) : (
                                                                                        <span className="text-green-600">✓</span>
                                                                                    )}
                                                                                </td>
                                                                                <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                                    <div className="flex items-center">
                                                                                        <div className="flex flex-col items-start mr-2">
                                                                                            {Array.from(new Set(firstFlight.carrier.split(',').map((carrier: string) => carrier.trim()))).map(
                                                                                                (carrier, index) => (
                                                                                                    <img
                                                                                                        key={index}
                                                                                                        src={`https://devapi.taxivaxi.com/airline_logo_images/${carrier}.png`}
                                                                                                        alt={firstFlight.airline_name}
                                                                                                        className="w-8 h-6 mb-1"
                                                                                                    />
                                                                                                )
                                                                                            )}
                                                                                        </div>
                                                                                        <div className="ml-2">
                                                                                            {firstFlight.flight_no} <br />
                                                                                            {firstFlight.airline_name}
                                                                                            {/* {isApproved && <span className="text-green-600 text-xs block">✓ Approved</span>} */}
                                                                                        </div>
                                                                                    </div>
                                                                                </td>
                                                                                <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                                    {formatDate(firstFlight.departure_time)}
                                                                                    <br />
                                                                                    <p className="text-gray-600">{firstFlight.from_city}</p>
                                                                                </td>
                                                                                <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                                    {formatDate(firstFlight.arrival_time)}
                                                                                    <br />
                                                                                    <p className="text-gray-600">{firstFlight.to_city}</p>
                                                                                </td>
                                                                                <td className="border border-gray-300 text-xs px-2 py-2 align-justify">{firstFlight.via}</td>
                                                                                <td className="border border-gray-300 text-xs px-2 py-2 align-justify">{firstFlight.duration}</td>
                                                                                <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                                    {uniqueFares.length > 0 ? (
                                                                                        uniqueFares.map((fare: any) => (
                                                                                            <div key={fare.flight_option_fare_id} className="mb-1 flex items-center gap-2">
                                                                                                {!isApproved ? (
                                                                                                    <input
                                                                                                        type="radio"
                                                                                                        name={`fare-${uniqueFlightId}`}
                                                                                                        value={fare.flight_option_fare_id}
                                                                                                        checked={selectedFare[uniqueFlightId] === fare.flight_option_fare_id}
                                                                                                        onChange={() => handleFareCheckboxChange(uniqueFlightId, fare.flight_option_fare_id)}
                                                                                                        className="form-radio h-4 w-4 text-blue-600"
                                                                                                        disabled={!selectedFlights.includes(uniqueFlightId)}
                                                                                                    />
                                                                                                ) : (
                                                                                                    <span className="text-green-600"></span>
                                                                                                )}
                                                                                                <div>
                                                                                                    <p className="font-semibold">
                                                                                                        {fare.price} <br />
                                                                                                    </p>
                                                                                                    <p className="text-gray-600">
                                                                                                        {fare.fare_type} <br />
                                                                                                        {firstFlight.is_refundable === '0' ? 'Not Refundable' : 'Refundable'}
                                                                                                        <br />
                                                                                                        {fare.source && `Source: ${fare.source}`}
                                                                                                        {fare.is_approved === '1' && <span className="text-green-600 block">✓ Approved</span>}
                                                                                                    </p>
                                                                                                </div>
                                                                                            </div>
                                                                                        ))
                                                                                    ) : isApproved ? (
                                                                                        <div>
                                                                                            {firstFlight.price} <br />
                                                                                            <p className="text-gray-600">
                                                                                                {firstFlight.fare_type} <br />
                                                                                                {firstFlight.is_refundable === '0' ? 'Not Refundable' : 'Refundable'}
                                                                                                {firstFlight.source && ` • Source: ${firstFlight.source}`}
                                                                                            </p>
                                                                                        </div>
                                                                                    ) : (
                                                                                        <p className="text-gray-500">No fares available</p>
                                                                                    )}
                                                                                </td>
                                                                                <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                                    {isApproved ? (
                                                                                        <span className="text-green-600 font-bold">Approved</span>
                                                                                    ) : (
                                                                                        <span className="text-orange-600">Pending</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td colSpan={8} className="p-1 bg-gray-100"></td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    );
                                                                });
                                                            })()}
                                                        </tbody>
                                                    </table>
                                                </div>

                                                <div className="mt-8 flex items-center justify-end">
                                                    <button className="btn btn-success" onClick={() => handleApproveFlightSBT()}>
                                                        Approve Selected Flights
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
                <div className="mb-5">
                    <Transition appear show={modal5} as={Fragment}>
                        <Dialog as="div" open={modal5} onClose={() => setModal5(true)}>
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
                                                        placeholder="Enter rejection reason"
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
                                                    <button type="submit" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={() => Reject(selectedRowData)}>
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
                                                        {/* Table Header */}
                                                        <thead>
                                                            {/* <tr>
                                                                            <th colSpan={9} className="theme_color text-white text-left px-2 py-2 ">
                                                                                Flight Options
                                                                                
                                                                            </th>
                                                                        </tr> */}
                                                            <tr className="theme_color-200" style={{ fontSize: '12px' }}>
                                                                <th className="border border-gray-300  theme_color text-white px-1 py-1 ">Select</th>
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2 ">Hotel Name</th>
                                                                <th className="border border-gray-300  theme_color text-white px-2 py-2 ">Address</th>
                                                                {/* <th className="border border-gray-300 theme_color text-white px-2 py-2 ">Check Out Date | Time</th> */}
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2 ">Base Fare</th>
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2 ">Tax</th>
                                                                <th className="border border-gray-300 theme_color text-white px-2 py-2 ">Total Fare</th>
                                                            </tr>
                                                        </thead>
                                                        {/* Table Body */}
                                                        <tbody>
                                                            {hotelOptions.map((Hotels, index) => (
                                                                <>
                                                                    <tr key={index} className="hover:bg-gray-50">
                                                                        <td className="border border-gray-300 text-xs px-2 py-2 align-center">
                                                                            <input
                                                                                type="checkbox"
                                                                                value={Hotels.id}
                                                                                checked={selectedHotels.includes(Hotels.id)}
                                                                                onChange={(e) => handleCheckboxChange(e, Hotels.id)}
                                                                                disabled={Hotels.is_approved === '1' || (selectedHotels.length >= 2 && !selectedHotels.includes(Hotels.id))}
                                                                                className="form-checkbox h-4 w-4 text-blue-600"
                                                                            />
                                                                        </td>
                                                                        <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                            <div className="flex items-center">
                                                                                <div className="flex flex-col items-start mr-2">
                                                                                    {/* {Array.from(new Set(Hotels.carrier.split(',').map((carrier: string) => carrier.trim()))) // Get unique values
                                                                                                    .map((carrier, index) => (
                                                                                                        <img
                                                                                                            key={index}
                                                                                                            src={`https://devapi.taxivaxi.com/airline_logo_images/${carrier}.png`}
                                                                                                            alt={Hotels.hotel_name}
                                                                                                            className="w-8 h-6 mb-1" // Adds spacing between images
                                                                                                        />
                                                                                                    ))
                                                                                                } */}
                                                                                </div>

                                                                                <div className="ml-2">
                                                                                    {Hotels.hotel_name}
                                                                                    {/* <br />
                                                                                                Address: {Hotels.hotel_address} */}
                                                                                </div>
                                                                            </div>
                                                                        </td>
                                                                        <td className="border border-gray-300 text-xs px-2 py-2 align-justify">{Hotels.hotel_address}</td>
                                                                        {/* <td className="border border-gray-300 text-xs px-2 py-2 align-justify">{formatDate(Hotels.checkout_date)}</td> */}
                                                                        <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                            {(() => {
                                                                                try {
                                                                                    // Remove extra escape characters and parse as JSON
                                                                                    let parsedBaseFares = JSON.parse(Hotels.base_fares.replace(/^"|"$/g, ''));

                                                                                    // If it's an array, return it as a string with commas
                                                                                    return Array.isArray(parsedBaseFares) ? parsedBaseFares.join(', ') : parsedBaseFares;
                                                                                } catch (error) {
                                                                                    console.error('Error parsing base_fares:', error);
                                                                                    return Hotels.base_fares; // Show raw data if parsing fails
                                                                                }
                                                                            })()}
                                                                        </td>

                                                                        <td className="border border-gray-300 text-xs px-2 py-2 align-justify">{Hotels.tax}</td>
                                                                        <td className="border border-gray-300 text-xs px-2 py-2 align-justify">{Hotels.total_fare}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td colSpan={9} className="p-1 bg-gray-100"></td>
                                                                    </tr>
                                                                </>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                                {/* Close Button */}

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
                {bookings !== null && (
                    <>
                        {/* <h5 className="text-black font-semibold text-sm text-base dark:text-white-light flex items-center">
      UPCOMING BOOKINGS
    </h5> */}
                        <div className="flex gap-4 overflow-x-auto p-4 scrollbar-hide">
                            {/* Bus */}
                            {bookings?.bus && (
                                <UpcomingCard
                                    type="bus"
                                    title={bookings.bus.bus_type_allocated || 'Bus'}
                                    BookingId={bookings.bus.reference_no}
                                    subtitle={`${bookings.bus.pickup_city} → ${bookings.bus.drop_city}`}
                                    details={formatDate(bookings.bus.date_of_journey)}
                                    pnrOrInfo={bookings.bus.pnr_number}
                                    buttons={[
                                        { label: 'Approve', onClick: () => handleApprove('bus', bookings.bus.id, bookings.bus.reference_no) },
                                        { label: 'Reject', onClick: () => handleReject('bus', bookings.bus) },
                                    ]}
                                    onClick={() => navigate(`/Approver_1/Bus/view/${bookings.bus.id}`)}
                                />
                            )}

                            {bookings?.flight && (
                                <UpcomingCard
                                    type="flight"
                                    title={bookings.flight.flight_name || 'Flight'}
                                    subtitle={`${bookings.flight.from_city} → ${bookings.flight.to_city}`}
                                    BookingId={bookings.flight.reference_no}
                                    details={formatDate(bookings.flight.departure_date)}
                                    pnrOrInfo={bookings.flight.pnr_number}
                                    // buttons={[
                                    //     { label: 'Approve', onClick: () => handleApprove('flight', bookings.flight.id, bookings.flight.reference_no) },
                                    //     { label: 'Reject', onClick: () => handleReject('flight', bookings.flight) },
                                    // ]}
                                    buttons={[
                                        ...((
                                            (authLevel === '1' && bookings.flight.is_flight_options_available === '1') ||
                                            authLevel === '0'
                                        )
                                            ? [
                                                {
                                                    label: 'Approve',
                                                    onClick: () => {
                                                        if (authLevel === '1' && bookings.flight.is_flight_options_available === '1') {
                                                            handleDetailsButtonFlightClick(bookings.flight);
                                                        } else if (authLevel === '0') {
                                                            handleApprove('flight', bookings.flight.id, bookings.flight.reference_no);
                                                        }
                                                    },
                                                },
                                            ]
                                            : []),

                                        {
                                            label: 'Reject',
                                            onClick: () => handleReject('flight', bookings.flight),
                                        },
                                    ]}
                                    onClick={() => navigate(`/Approver_1/Flight/view/${bookings.flight.id}`)}
                                />
                            )}

                            {bookings?.hotel && (
                                <UpcomingCard
                                    type="hotel"
                                    title={bookings.hotel.assigned_hotel || 'Hotel'}
                                    BookingId={bookings.hotel.reference_no}
                                    subtitle={bookings.hotel.city}
                                    details={`${formatDate(bookings.hotel.arrival_datetime)} → ${formatDate(bookings.hotel.dep_datetime)}`}
                                    // buttons={[
                                    //     { label: 'Approve', onClick: () => handleApprove('hotel', bookings.hotel.id, bookings.hotel.reference_no) },
                                    //     { label: 'Reject', onClick: () => handleReject('hotel', bookings.hotel) },
                                    // ]}
                                    buttons={[
                                        ...((
                                            (authLevel === '1' && bookings.hotel.if_hotel_sbt_option_avaiilable === '1') ||
                                            authLevel === '0'
                                        )
                                            ? [
                                                {
                                                    label: 'Approve',
                                                    onClick: () => {
                                                        if (authLevel === '1' && bookings.hotel.if_hotel_sbt_option_avaiilable === '1') {
                                                            handleDetailsButtonClick(bookings.hotel);
                                                        } else if (authLevel === '0') {
                                                            handleApprove('hotel', bookings.hotel.id, bookings.hotel.reference_no);
                                                        }
                                                    },
                                                },
                                            ]
                                            : []),

                                        { label: 'Reject', onClick: () => handleReject('hotel', bookings.hotel) },
                                    ]}
                                    // buttons={[
                                    //     ...((has_auth_level_after_options === '1' && bookings.hotel.if_hotel_sbt_option_avaiilable === '1') || has_auth_level_after_options === '0'
                                    //         ? [
                                    //               {
                                    //                   label: 'Approve',
                                    //                   onClick: () => {
                                    //                       if (has_auth_level_after_options === '1' && bookings.hotel.if_hotel_sbt_option_avaiilable === '1') {
                                    //                           handleDetailsButtonClick(bookings.hotel);
                                    //                       } else {
                                    //                           handleApprove('hotel', bookings.hotel.id, bookings.hotel.reference_no);
                                    //                       }
                                    //                   },
                                    //               },
                                    //           ]
                                    //         : []),

                                    //     { label: 'Reject', onClick: () => handleReject('hotel', bookings.hotel) },
                                    // ]}
                                    onClick={() => navigate(`/Approver_1/Hotel/view/${bookings.hotel.id}`)}
                                />
                            )}

                            {bookings?.taxi && (
                                <UpcomingCard
                                    type="taxi"
                                    title={`${tourTypeMap[bookings.taxi.tour_type] || 'Taxi'} (${bookings.taxi.taxi_type_name})`}
                                    subtitle={`${bookings.taxi.pickup_location} → ${bookings.taxi.drop_location}`}
                                    BookingId={bookings.taxi.reference_no}
                                    details={formatDate(bookings.taxi.pickup_datetime)}
                                    buttons={[
                                        { label: 'Approve', onClick: () => handleApprove('taxi', bookings.taxi.id, bookings.taxi.reference_no) },
                                        { label: 'Reject', onClick: () => handleReject('taxi', bookings.taxi) },
                                    ]}
                                    onClick={() => navigate(`/Approver_1/Taxi/view/${bookings.taxi.id}`)}
                                />
                            )}

                            {/* Train */}
                            {bookings?.train && (
                                <UpcomingCard
                                    type="train"
                                    title={bookings.train.coach_type_allocated || 'Train'}
                                    subtitle={`${bookings.train.from_city} → ${bookings.train.to_city}`}
                                    BookingId={bookings.train.reference_no}
                                    details={formatDate(bookings.train.date_of_journey)}
                                    pnrOrInfo={bookings.train.pnr_number}
                                    buttons={[
                                        { label: 'Approve', onClick: () => handleApprove('train', bookings.train.id, bookings.train.reference_no) },
                                        { label: 'Reject', onClick: () => handleReject('train', bookings.train) },
                                    ]}
                                    onClick={() => navigate(`/Approver_1/Train/view/${bookings.train.id}`)}
                                />
                            )}
                        </div>
                    </>
                )}

                <div className="grid grid lg:grid-cols-6 justify-center ">
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height">{card1}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Total Active Users </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className=" flex items-center justify-center width-adjustment cards-1">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none cards">
                            <div className="flex justify-between mb-5">
                                <div className="cards cards-1 line-height">
                                    {/* <FontAwesomeIcon icon={faBusSimple} style={{width:'15px'}}/> */}
                                    <span className="text-lg justify-center flex line-height">{card2}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex  justify-center">Total Booking Done</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className=" flex items-center justify-center width-adjustment cards-1">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards">
                            <div className="flex justify-between mb-5">
                                <div className="cards cards-1 line-height">
                                    {/* <FontAwesomeIcon icon={faTrainSubway} style={{width:'15px'}}/> */}
                                    <span className="text-lg justify-center flex line-height">{card3}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center">Upcoming Trips</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className=" flex items-center justify-center width-adjustment cards-1">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards">
                            <div className="flex justify-between mb-5">
                                <div className="cards cards-1 line-height">
                                    {/* <FontAwesomeIcon icon={faPlaneDeparture} style={{width:'20px'}}/> */}
                                    <span className="text-lg justify-center flex line-height">{card4}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center">Bookings Pending</h6>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-center width-adjustment cards-1">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards">
                            <div className="flex justify-between mb-5">
                                <div className="cards cards-1 line-height">
                                    {/* <FontAwesomeIcon icon={faHotel} style={{width:'15px'}}/> */}
                                    <span className="text-lg justify-center flex line-height">{card5}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center">Invoice Pending</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className=" flex items-center justify-center width-adjustment cards-1">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none cards">
                            <div className="flex justify-between mb-5">
                                <div className="cards cards-1 line-height">
                                    {/* <FontAwesomeIcon icon={faUsers} style={{width:'20px'}}/> */}
                                    <span className="text-lg justify-center flex line-height">{card6}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center">Total Invoice Amount </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid lg:grid-cols-3 w-auto ">
                    <div className=" flex items-center justify-center width-adjustment p-6">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                            <h5 className="font-bold mt-2 text-sm text-center">Total Booking Done</h5>
                            {loading ? ( // Display loader if loading state is true
                                <div className="theme loader custom-loader item-center justify-center">
                                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                </div>
                            ) : (
                                <div className="mb-5">
                                    {pieData && pieData.series.length > 0 ? (
                                        <ReactApexChart options={{ ...pieData.options, chart: { ...pieData.options.chart, type: 'pie' } }} series={pieData.series} type="pie" height="250" />
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data available
                                        </p>
                                    )}
                                    {/* <ReactApexChart series={pieData.series} options={pieData.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="donut" height={300} /> */}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className=" flex items-center justify-center width-adjustment p-6">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                            <h5 className="font-bold mt-2 text-sm text-center">Upcoming Booking </h5>

                            {loading ? ( // Display loader if loading state is true
                                <div className="theme loader custom-loader item-center justify-center">
                                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                </div>
                            ) : (
                                <div className="mb-5">
                                    {pieData1 && pieData1.series.length > 0 ? (
                                        <ReactApexChart options={{ ...pieData1.options, chart: { ...pieData1.options.chart, type: 'pie' } }} series={pieData1.series} type="pie" height="250" />
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data available
                                        </p>
                                    )}
                                    {/* <ReactApexChart series={pieData.series} options={pieData.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="donut" height={300} /> */}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className=" flex items-center justify-center width-adjustment p-6">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                            <h5 className="font-bold mt-2 text-sm text-center">Pending Invoice </h5>

                            {loading ? ( // Display loader if loading state is true
                                <div className="theme loader custom-loader item-center justify-center">
                                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                </div>
                            ) : (
                                <div className="mb-4">
                                    {pieData2 && pieData2.series.length > 0 && pieData2.series.some((value) => value > 0) ? (
                                        <ReactApexChart options={{ ...pieData2.options, chart: { ...pieData2.options.chart, type: 'pie' } }} series={pieData2.series} type="pie" height="250" />
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data available
                                        </p>
                                    )}
                                    {/* <ReactApexChart series={pieData.series} options={pieData.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="donut" height={300} /> */}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                {admin_id && (
                    <div className="grid lg:grid-cols-2">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-sm text-center">Hotel Bookings</h6>
                                <div className="mb-5">
                                    {HotelData && HotelData.series.length > 0 && HotelData.series.some((value) => value > 0) ? (
                                        <ReactApexChart options={{ ...HotelData.options, chart: { ...HotelData.options.chart, type: 'pie' } }} series={HotelData.series} type="pie" height="250" />
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data available
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-sm text-center">Hotel Bookings</h6>
                                <div className="mb-5">
                                    {HotelchartData5 && (
                                        <ReactApexChart
                                            options={{
                                                chart: {
                                                    type: 'bar', // Set the chart type to 'bar'
                                                },
                                                xaxis: {
                                                    categories: HotelchartData5.options.xaxis.categories,
                                                },
                                            }}
                                            series={HotelchartData5.series}
                                            type="bar"
                                            // width="auto"
                                            height="250"
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default dashboard;
