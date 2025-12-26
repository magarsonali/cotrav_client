import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPageTitle } from '../../store/themeConfigSlice';
import CodeHighlight from '../../components/Highlight';
import IconCode from '../../components/Icon/IconCode';
import IconDroplet from '../../components/Icon/IconDroplet';
import { useLocation, useNavigate } from 'react-router-dom';
import { IRootState } from '../../store';
import IconUser from '../../components/Icon/IconUser';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBusSimple, faCab, faHotel, faPaperclip, faPerson, faPlaneDeparture, faTaxi, faTrainSubway, faUser, faUsers } from '@fortawesome/free-solid-svg-icons';
import ReactApexChart from 'react-apexcharts';
import { colors } from 'react-select/dist/declarations/src/theme';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';
import UpcomingCard from './upcomingBooking';
import useAuth from '../UseAuth';

const dashboard: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Dashboard'));
    }, [dispatch]);

    const [loading, setLoading] = useState(true); // State to track loading
    const access_token = localStorage.getItem('employee_access_token');
    const [card, setCard] = useState(['']);
    const [card1, setCard1] = useState(['']);
    const [card3, setCard3] = useState(['']);
    const [card4, setCard4] = useState(['']);
    const [card5, setCard5] = useState(['']);
    const [card6, setCard6] = useState(['']);
    const [taxi, settaxi] = useState(['']);
    const [bus, setbus] = useState(['']);
    const [train, settrain] = useState(['']);
    const [flight, setflight] = useState(['']);
    const [hotel, sethotel] = useState(['']);
    const [total, settotal] = useState(['']);
    const currentRole = localStorage.getItem('currentRole');
    const ticket_price = localStorage.getItem(`${currentRole}_ticket_price`);
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--pie--shade1', themeColor.Pie_chart_color['shadeColor1']);
        document.documentElement.style.setProperty('--variable--pie--shade2', themeColor.Pie_chart_color['shadeColor2']);
        document.documentElement.style.setProperty('--variable--pie--shade3', themeColor.Pie_chart_color['shadeColor3']);
        document.documentElement.style.setProperty('--variable--pie--shade4', themeColor.Pie_chart_color['shadeColor4']);
        document.documentElement.style.setProperty('--variable--pie--shade5', themeColor.Pie_chart_color['shadeColor5']);
    }
    const storedCardColor = localStorage.getItem(`${currentRole}_card_bg_color`);
    if (storedCardColor) {
        document.documentElement.style.setProperty('--variable--Card_bgColor', storedCardColor);
    }

    const themecolor = getComputedStyle(document.documentElement).getPropertyValue('--variable--body--hovercolor').trim();
    const shade1 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade1').trim();
    const shade2 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade2').trim();
    const shade3 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade3').trim();
    const shade4 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade4').trim();
    const shade5 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade5').trim();

    const [taxiupcoming, settaxiupcoming] = useState(['']);
    const [busupcoming, setbusupcoming] = useState(['']);
    const [trainupcoming, settrainupcoming] = useState(['']);
    const [hotelupcoming, sethotelupcoming] = useState(['']);
    const [flightupcoming, setflightupcoming] = useState(['']);
    const [totalupcoming, settotalupcoming] = useState(['']);
    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const location = useLocation();
    const [bookings, setBookings] = useState<any>(null);

    useEffect(() => {
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setLoading(true); // Set loading state to true while fetching data

            if (access_token) {
                // If access_token exists, proceed with making the API call
                // / const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/employee/employeehome`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };

    useEffect(() => {
        FetchUpcomingData();
    }, []);
    const FetchUpcomingData = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                const response = await fetch(`${API_BASE_URL}/employee/employeeDashboardUpcomingBookings`, {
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
        detailsData();
    }, []);
    const detailsData = async () => {
        try {
            if (access_token) {
                // If access_token exists, proceed with making the API call
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/employee/employeehome`, {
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
                // setCard(data.TotalBookings);
                const total = data.response.PendingApprovalBookings;
                // console.log(total);
                // console.log(data.response.TotalBookings);

                //pending taxi
                const pending_taxi = total.taxi_bookings_count;
                // console.log(pending_taxi);
                setCard(pending_taxi);
                // pendingbus
                const pending_booking = total.bus_bookings_count;
                //  console.log(pending_booking);
                setCard1(pending_booking);
                //pendingtrain
                const pending_train = total.train_bookings_count;
                // console.log(pending_train);
                setCard3(pending_train);
                //pendingflight
                const pending_flight = total.flight_bookings_count;
                // console.log(pending_flight);
                setCard4(pending_flight);
                //pendingHotel
                const pending_hotel = total.hotel_bookings_count;
                // console.log(pending_hotel);
                setCard5(pending_hotel);
                //pendingtotal
                const pending_total = total.total_bookings_count;
                // console.log(pending_total);
                setCard6(pending_total);
                //tomorrowtaxi
                const total1 = data.response.TomorrowBookings;
                const pending_t = total1.taxi_bookings_count;
                // console.log(pending_t);
                settaxi(pending_t);
                //tomorrowbus
                const pending_b = total1.bus_bookings_count;
                // console.log(pending_b);
                setbus(pending_b);
                //tomorrowtrain
                const pending_tr = total1.train_bookings_count;
                // console.log(pending_tr);
                settrain(pending_tr);
                //tomorrowflight
                const pending_f = total1.flight_bookings_count;
                // console.log(pending_f);
                setflight(pending_f);

                //tomorrowhotel
                const pending_h = total1.hotel_bookings_count;
                // console.log(pending_h);
                sethotel(pending_h);
                //tomorrowtotal
                const pending_tt = total1.total_bookings_count;
                // console.log(pending_booking);
                settotal(pending_tt);

                //UPCOOMINGTRIPS
                const Totalupcoming = data.response.CompletedBookings;
                const TaxiUpcoming = Totalupcoming.taxi_bookings_count;
                settaxiupcoming(TaxiUpcoming);

                const BusUpcoming = Totalupcoming.bus_bookings_count;
                setbusupcoming(BusUpcoming);

                const TrainUpcoming = Totalupcoming.train_bookings_count;
                settrainupcoming(TrainUpcoming);

                const HotelUpcoming = Totalupcoming.hotel_bookings_count;
                sethotelupcoming(HotelUpcoming);

                const FlightUpcoming = Totalupcoming.flight_bookings_count;
                setflightupcoming(FlightUpcoming);

                const TotalUpcoming = Totalupcoming.total_bookings_count;
                settotalupcoming(TotalUpcoming);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    //Bar Graph 2
    const [chartData, setChartData] = useState<{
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
    const barChartColors = [themecolor, shade1, shade2, shade3, shade4, shade5];
    // const barChartColors = [,shade1, shade2, shade3, shade4, shade5];
    useEffect(() => {
        fetchData1();
    }, []);

    const fetchData1 = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/employee/employeehome`, {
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
                // console.log(data.response.MonthlyBookingDetails[5]);
                const taximonthly = data.response.TotalBookings;
                // console.log(taximonthly);
                // console.log(data.response.MonthlyBookingDetails);

                const categories = ['Total', 'Taxi', 'Bus', 'Train', 'Flight', 'Hotel'];

                const seriesData = [
                    {
                        name: 'Total',
                        data: Object.values(taximonthly).map((value: any) => parseInt(value)),
                    },
                ];

                const chartData = {
                    options: {
                        chart: {
                            type: 'bar',
                        },

                        xaxis: {
                            categories: categories,
                        },
                    },

                    series: seriesData,
                    fill: {
                        type: 'gradient',
                        gradient: {
                            shade: 'light',
                            type: 'vertical', // 'vertical' or 'horizontal'
                            shadeIntensity: 0.5,
                            gradientToColors: ['#5A7193'], // End color
                            inverseColors: false,
                            opacityFrom: 1,
                            opacityTo: 1,
                            stops: [0, 100], // Control the gradient stops
                        },
                    },
                };

                setChartData(chartData);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    //pie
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

    useEffect(() => {
        fetchPieData();
    }, []);

    const fetchPieData = async () => {
        try {
            if (access_token) {
                // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/employee/employeehome`, {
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
                const Booking = data.response.UpcomingBookings;
                //console.log(Booking);

                // Filter out the desired keys
                const filteredBooking = {
                    taxibooking: Booking.taxi_bookings_count,
                    busbooking: Booking.bus_bookings_count,
                    trainbooking: Booking.train_bookings_count,
                    flightbooking: Booking.flight_bookings_count,
                    hotelbooking: Booking.hotel_bookings_count,
                };

                // const categories = Object.keys(filteredBooking);
                const values = Object.values(filteredBooking).map((value: any) => parseInt(value));
                const pieChartColors = [shade1, shade2, shade3, shade4, shade5];

                const pieData = {
                    options: {
                        chart: {
                            height: 300,
                            type: 'pie',
                        },
                        labels: ['Taxi', 'Bus', 'Train', 'Flight', 'Hotel'],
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
                            position: 'bottom',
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
            // console.error('Error fetching data:', error);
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
    return (
        <div>
            <div className="p-6 panel">
                {bookings !== null && (
                    <>
                        <h5 className="  font-semibold text-sm text-base dark:text-white-light flex tems-center ">UPCOMING BOOKINGS</h5>
                        <div className="flex gap-4 overflow-x-auto p-4 scrollbar-hide">
                            {bookings?.bus && (
                                <UpcomingCard
                                    type="bus"
                                    title={`${bookings.bus.bus_type_allocated}`}
                                    BookingId={bookings.bus.reference_no}
                                    subtitle={`${bookings.bus.pickup_city} → ${bookings.bus.drop_city}`}
                                    details={formatDate(bookings.bus.pickup_datetime_taxivaxi)}
                                    pnrOrInfo={bookings.bus.pnr_number}
                                    buttons={[
                                        {
                                            label: 'Ticket',
                                            href: bookings.bus.ticket,
                                        },
                                    ]}
                                    // buttons={[{ label: "Ticket", href: "/ticket" }]}
                                    onClick={() => navigate(`/Employee/Bus/view/${bookings.bus.id}`)} // 👈 redirect here
                                />
                            )}

                            {bookings?.flight && (() => {
                                const buttons = [

                                    ticket_price === "1" && bookings.flight.ticket
                                        ? { label: "Ticket", href: bookings.flight.ticket }
                                        : null,

                                    ticket_price === "0"
                                        ? { label: "Voucher", href: bookings.flight.voucher }
                                        : null,

                                    bookings.flight.boarding_pass
                                        ? { label: "Boarding Pass", href: bookings.flight.boarding_pass }
                                        : null,
                                ].filter(Boolean) as { label: string; href: string }[];

                                return (
                                    <UpcomingCard
                                        type="flight"
                                        title={`${bookings.flight.flight_name}`}
                                        subtitle={`${bookings.flight.from_city} → ${bookings.flight.to_city}`}
                                        BookingId={bookings.flight.reference_no}
                                        details={formatDate(bookings.flight.departure_datetime_taxivaxi)}
                                        buttons={buttons}
                                        onClick={() => navigate(`/Employee/Flight/view/${bookings.flight.id}`)}
                                    />
                                );
                            })()}

                            {bookings?.hotel && (
                                <UpcomingCard
                                    type="hotel"
                                    title={bookings.hotel.assigned_hotel}
                                    BookingId={bookings.hotel.reference_no}
                                    subtitle={bookings.hotel.assigned_hotel_address}
                                    details={`${formatDate(bookings.hotel.arrival_datetime)} → ${formatDate(bookings.hotel.dep_datetime)}`}
                                    buttons={[bookings.hotel.voucher && { label: 'Voucher', href: bookings.hotel.voucher }].filter(Boolean)}
                                    onClick={() => navigate(`/Employee/Hotel/view/${bookings.hotel.id}`)}
                                />
                            )}

                            {bookings?.taxi && (
                                <UpcomingCard
                                    type="taxi"
                                    title={`${tourTypeMap[bookings.taxi.tour_type] || 'Unknown'} (${bookings.taxi.taxi_model_name_o})`}
                                    subtitle={`${bookings.taxi.pickup_location} → ${bookings.taxi.drop_location}`}
                                    BookingId={bookings.taxi.reference_no}
                                    details={formatDate(bookings.taxi.pickup_datetime)}
                                    // buttons={[
                                    //   bookings.taxi.duty_slip && { label: "Ticket", href: bookings.taxi.duty_slip },
                                    // ].filter(Boolean)}
                                    onClick={() => navigate(`/Employee/Taxi/view/${bookings.taxi.id}`)}
                                />
                            )}

                            {bookings?.train && (
                                <UpcomingCard
                                    type="train"
                                    title={`${bookings.train.coach_type_allocated}`}
                                    subtitle={`${bookings.train.from_city} → ${bookings.train.to_city}`}
                                    BookingId={bookings.train.reference_no}
                                    details={formatDate(bookings.train.date_of_journey)}
                                    pnrOrInfo={bookings.train.pnr_number}
                                    buttons={[bookings.train.ticket && { label: 'Ticket', href: bookings.train.ticket }].filter(Boolean)}
                                    onClick={() => navigate(`/Employee/Train/view/${bookings.train.id}`)}
                                />
                            )}
                        </div>
                    </>
                )}

                <h5 className="body-text-color font-semibold text-sm text-base dark:text-white-light flex tems-center ">BOOKING PENDING FOR APPROVAL</h5>
                <div className="grid grid-cols-1 lg:grid-cols-6 w-auto   ">
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{card}</span>
                                    <h6 className="text-black body-text-color font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Taxi </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{card1}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Bus </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{card3}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Train </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{card4}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Flight </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg font-bold justify-center flex line-height color-text">{card5}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Hotel </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{card6}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Total</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <h5 className="text-black body-text-color font-semibold text-sm text-base dark:text-white-light flex tems-center  ">TRIPS TODAY / TOMORROW</h5>

                <div className="grid grid-cols-1 lg:grid-cols-6 ">
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{taxi}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Taxi </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{bus}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Bus </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{train}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Train </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{flight}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Flight </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{hotel}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Hotel </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{total}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Total</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <h5 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center  ">TRIPS DONE</h5>

                <div className="grid grid-cols-1 lg:grid-cols-6 ">
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{taxiupcoming}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Taxi </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{busupcoming}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Bus </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{trainupcoming}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Train </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{flightupcoming}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Flight </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{hotelupcoming}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Hotel </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{totalupcoming}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Total</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid  lg:grid-cols-2 ">
                    <div className="mb-5 flex items-center justify-center width-adjustment">
                        <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                            <h6 className="font-bold mt-2 text-xs text-center">TOTAL BOOKINGS</h6>
                            {loading ? ( // Display loader if loading state is true
                                <div className="theme loader custom-loader item-center justify-center">
                                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                </div>
                            ) : (
                                <div>
                                    {chartData && (
                                        <ReactApexChart
                                            options={{
                                                chart: {
                                                    type: 'bar', // Set the chart type to 'bar'
                                                },
                                                xaxis: {
                                                    categories: chartData.options.xaxis.categories,
                                                },
                                                plotOptions: {
                                                    bar: {
                                                        distributed: true, // Ensure each bar gets a different color
                                                    },
                                                },
                                                colors: barChartColors,
                                            }}
                                            series={chartData.series.map((series) => ({
                                                name: series.name,
                                                data: series.data,
                                                // color: '#503faa', // Assign color from series data
                                            }))}
                                            // series={chartData.series}
                                            type="bar"
                                            // width="auto"
                                            height="250"
                                        />
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                    {loading ? ( // Display loader if loading state is true
                        <div className="theme loader custom-loader item-center justify-center">
                            <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                        </div>
                    ) : (
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">UPCOMING TRIPS </h6>

                                {pieData && pieData.series.length > 0 && pieData.series.some((value) => value > 0) ? (
                                    <ReactApexChart options={{ ...pieData.options, chart: { ...pieData.options.chart, type: 'pie' } }} series={pieData.series} type="pie" height="250" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data available
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default dashboard;
