import React, { useEffect, useState } from 'react';
import { setPageTitle } from '../../store/themeConfigSlice';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import IconCode from '../../components/Icon/IconCode';
import ReactApexChart from 'react-apexcharts';
import { useNavigate } from 'react-router-dom';
import Charts from '../../pages/Charts';
import IconLoader from '../../components/Icon/IconLoader';
import IconUser from '../../components/Icon/IconUser';
import IconClock from '../../components/Icon/IconClock';
import { API_BASE_URL } from '../API';
import IconUsers from '../../components/Icon/IconUsers';
import useAuth from '../UseAuth';

interface RowData {
    [key: string]: string;
    booking_id: string;
    city: string;
    operation_name: string;
    PRN: string;
    user_name: string;
}
interface InputState {
    year: string;
    reference_no: string;
    reference_no1: string;
    reference_no2: string;
    reference_no3: string;
    reference_no4: string;
    pickup_location: string;
    pickup_datetime: string;
    spoc_name: string;
    spoc_name1: string;
    spoc_name2: string;
    spoc_name3: string;
    spoc_name4: string;
    date: string;
    date1: string;
    date2: string;
    date3: string;
    date4: string;
    prn_no: string;
    prn_no1: string;
    prn_no2: string;
    prn_no3: string;
    city: string;
    city1: string;
    city2: string;
    city3: string;
    operation_name: string;
}
interface Spoc {
    id: number;
    user_name: string;
    subgroup_name: string;
}
const dashborad: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Dashborad'));
    }, [dispatch]);

    const [loading, setLoading] = useState(true); // State to track loading\
    
    const access_token = localStorage.getItem('admin_access_token');

    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    const currentYear = new Date().getFullYear();
    const [inputValues, setInputValues] = useState({
        year: currentYear.toString(),
        reference_no: '',
        reference_no1: '',
        reference_no2: '',
        reference_no3: '',
        reference_no4: '',
        pickup_location: '',
        pickup_datetime: '',
        spoc_name: '',
        spoc_name1: '',
        spoc_name2: '',
        spoc_name3: '',
        spoc_name4: '',
        prn_no: '',
        prn_no1: '',
        prn_no2: '',
        prn_no3: '',
        city: '',
        city1: '',
        city2: '',
        city3: '',
        date: '',
        date1: '',
        date2: '',
        date3: '',
        date4: '',
        operation_name: '',
    });
    const handleInputChange = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };
    const [spoc, setSpoc] = useState<Spoc[]>([]);
    useEffect(() => {
        // Fetch data from API
        fetchspocData();
    }, []);
    // console.log('helllooo');
    const fetchspocData = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/getAllSpocs`, {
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
                const data = responseData.response.Employees;
                // console.log(data);
                setSpoc(data);
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    const [card, setCard] = useState(['']);
    const [card2, setCard2] = useState(['']);
    const [card3, setCard3] = useState(['']);
    const [card4, setCard4] = useState(['']);
    useEffect(() => {
        DashboardCards();
    }, []);
    const DashboardCards = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('year', inputValues.year);

                // console.log(formData.toString());
                const response = await fetch(`${API_BASE_URL}/adminDashboard`, {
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
                const total = data.response.TotalBookings;

                const total_bookings_count = total.total_bookings_count;
                const uc_total_bookings_count = total.uc_total_bookings_count;
                const pa_total_bookings_count = total.pa_total_bookings_count;
                const total_active_users = total.total_active_users;

                setCard(total_active_users);
                setCard4(pa_total_bookings_count);
                setCard3(uc_total_bookings_count);
                setCard2(total_bookings_count);
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
        }
    };

    const [chartData2, setChartData2] = useState<{
        options: {
            chart: {
                type: string;
            };
            xaxis: {
                categories: string[];
            };
            dataLabels: {
                enabled: boolean;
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
            dataLabels: {
                enabled: false,
            },
        },
        series: [],
    });

    //pie data 1(Breakup Of Booking Amount)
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

    //Bar Graph 2
    const [chartData, setChartData] = useState<{
        options: {
            chart: {
                type: string;
            };
            xaxis: {
                categories: string[];
            };
            dataLabels: {
                enabled: boolean;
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
            dataLabels: {
                enabled: false,
            },
        },
        series: [],
    });

    //pie data 2(State-Wise Hotel Booking)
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

    //pie data 3(State-Wise Taxi Booking)
    const [pieData3, setPieData3] = useState<{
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

    //pie data 4(Route-Wise Flight Booking)
    const [pieData4, setPieData4] = useState<{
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
    // pie data 5 (route bus booking)
    const [pieData5, setPieData5] = useState<{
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

    //pie data 6(Route-Wise Train Booking)
    const [pieData6, setPieData6] = useState<{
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

    //Bar grpah3 ( days between booking)
    const [chartData3, setChartData3] = useState<{
        options: {
            chart: {
                type: string;
            };
            xaxis: {
                categories: string[];
            };
            dataLabels: {
                enabled: boolean;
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
            dataLabels: {
                enabled: false,
            },
        },
        series: [],
    });

    //pie data 7(assessment booking)
    const [pieData7, setPieData7] = useState<{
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

    //pie data 8(Assessment Wise Total Bus Booking Amount)
    const [pieData8, setPieData8] = useState<{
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

    //pie data 9 (Assessment Wise Total Train Booking Amount)
    const [pieData9, setPieData9] = useState<{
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

    //pie data 10(Assesment wise Total Hotel Booking Amount)
    const [pieData10, setPieData10] = useState<{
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
        fetchData2();
    }, [inputValues.year]); // Fetch data when the year change

    const fetchData2 = async () => {
        try {
            if (access_token) {
                // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('year', inputValues.year);
                // console.log(formData.toString());

                const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                // setLoading(false);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const data = await response.json();

                const taxiVolume = data.response.MonthlyBookingDetails[0];
                const BusVolume = data.response.MonthlyBookingDetails[1];
                const TrainVolume = data.response.MonthlyBookingDetails[2];
                const HotelVolume = data.response.MonthlyBookingDetails[3];
                const FlightVolume = data.response.MonthlyBookingDetails[4];

              
                    const categories2 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

                    const seriesData2 = [
                        {
                            name: 'Taxi',
                            data: Object.values(taxiVolume).map((value: any) => parseInt(value)),
                            color: '#644ed4',
                        },
                        {
                            name: 'Bus',
                            data: Object.values(BusVolume).map((value: any) => parseInt(value)),
                            color: '#bcafff',
                        },
                        {
                            name: 'Train',
                            data: Object.values(TrainVolume).map((value: any) => parseInt(value)),
                            color: '#785eff',
                        },
                        {
                            name: 'Hotel',
                            data: Object.values(HotelVolume).map((value: any) => parseInt(value)),
                            color: '#a594ff',
                        },
                        {
                            name: 'Flight',
                            data: Object.values(FlightVolume).map((value: any) => parseInt(value)),
                            color: '#8f79ff',
                        },
                    ];

                    const chartData2 = {
                        options: {
                            chart: {
                                type: 'bar',
                            },
                            xaxis: {
                                categories: categories2,
                            },
                            dataLabels: {
                                enabled: false,
                            },
                        },
                        series: seriesData2,
                    };

                    setChartData2(chartData2);
                

                const Booking = data.response.bookingAmount[0];
             
                    const filteredBooking = {
                        busSubTotalAmount: Booking.busSubTotalAmount,
                        flightSubTotalAmount: Booking.flightSubTotalAmount,
                        hotelSubTotalAmount: Booking.hotelSubTotalAmount,
                        trainSubTotalAmount: Booking.trainSubTotalAmount,
                        taxiSubTotalAmount: Booking.taxiSubTotalAmount,
                    };

                    // const categories = Object.keys(filteredBooking);
                    const values2 = Object.values(filteredBooking).map((value: any) => parseInt(value));

                    const pieData = {
                        options: {
                            chart: {
                                height: 350, // Add the height property
                                type: 'pie',
                            },
                            labels: ['Bus', 'Flight', 'Hotel', 'Train', 'Taxi'],
                            colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4'],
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
                                show: true, // Hide the legend
                                position:'bottom',

                                
                            },
                        },
                        series: values2,
                    };

                    setPieData(pieData);
                

                const monthly = data.response.MonthlyBookingDetails[5];
                // console.log(monthly);
                // console.log(data.response.MonthlyBookingDetails);
               
                    const categories3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

                    const seriesData = [
                        {
                            name: 'Room Night',
                            data: Object.values(monthly).map((value: any) => parseInt(value)),
                            color: '#785eff',
                        },
                    ];

                    const chartData = {
                        options: {
                            chart: {
                                type: 'bar',
                            },
                            xaxis: {
                                categories: categories3,
                            },
                            dataLabels: {
                                enabled: false,
                            },
                        },
                        series: seriesData,
                    };

                    setChartData(chartData);
                

                const stateRoutes: { state_name: string; hotel_booking_count: string }[] = data.response.stateRoutes;

                if (!!stateRoutes[0].state_name) {
                    const categories4 = stateRoutes.map((item) => item.state_name);
                    const values4 = stateRoutes.map((item) => parseInt(item.hotel_booking_count));

                    const pieData2 = {
                        options: {
                            chart: {
                                height: 350, // Add the height property
                                type: 'pie',
                            },
                            labels: categories4,
                            colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4', '#503faa', '#3c2f80', '#d2c9ff'],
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
                                show: false, // Hide the legend
                            },
                        },
                        series: values4,
                    };

                    setPieData2(pieData2);
                }

                const stateTaxiRoutes: { state_name: string; taxi_booking_count: string }[] = data.response.stateTaxiRoutes;

                const categories5 = stateTaxiRoutes.map((item) => item.state_name);
                const values5 = stateTaxiRoutes.map((item) => parseInt(item.taxi_booking_count));

                const pieData3 = {
                    options: {
                        chart: {
                            height: 350, // Add the height property
                            type: 'pie',
                        },
                        labels: categories5,
                        colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4', '#503faa', '#3c2f80', '#d2c9ff'],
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
                            show: false, // Hide the legend
                        },
                    },
                    series: values5,
                };

                setPieData3(pieData3);
                const FlightRoutes: { from_flight_route: string; TO_flight_route: string; routeBookings: string }[] = data.response.flightRoutes[0];
                if (!!FlightRoutes[0].from_flight_route) {
                    // Extract flight routes and bookings
                    const categories6 = FlightRoutes.map((item) => `${item.from_flight_route} - ${item.TO_flight_route}`);
                    const values6 = FlightRoutes.map((item) => parseInt(item.routeBookings));

                    const pieData4 = {
                        options: {
                            chart: {
                                height: 400, // Add the height property
                                type: 'pie',
                            },
                            labels: categories6,
                            colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4', '#503faa', '#3c2f80', '#d2c9ff'],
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
                                show: false, // Hide the legend
                            },
                        },
                        series: values6,
                    };

                    setPieData4(pieData4);
                }
                const Booking2 = data.response.trainRoutes;
                // console.log(Booking);
                const TrainRoutes: { train_from_city: string; train_to_city: string; routeTrainBookings: string }[] = data.response.trainRoutes;
                if (!!TrainRoutes[0].train_from_city) {
                    const categories7 = TrainRoutes.map((item) => `${item.train_from_city} - ${item.train_to_city}`);
                    const values7 = TrainRoutes.map((item) => parseInt(item.routeTrainBookings));

                    const pieData6 = {
                        options: {
                            chart: {
                                height: 350, // Add the height property
                                type: 'pie',
                            },
                            labels: categories7,
                            colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4', '#503faa', '#3c2f80', '#d2c9ff'],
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
                                show: false, // Hide the legend
                            },
                        },
                        series: values7,
                    };

                    setPieData6(pieData6);
                }
                const BusRoutes: { bus_pickup: string; bus_drop: string; routeBusBookings: string }[] = data.response.busRoutes;
                // console.log(Booking);
                if (!!BusRoutes[0].bus_pickup) {
                    const categories8 = BusRoutes.map((item) => `${item.bus_pickup} - ${item.bus_drop}`);
                    const values8 = BusRoutes.map((item) => parseInt(item.routeBusBookings));
                    const pieData5 = {
                        options: {
                            chart: {
                                height: 400, // Add the height property
                                type: 'pie',
                            },
                            labels: categories8,
                            colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4', '#503faa', '#3c2f80', '#d2c9ff'],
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
                                show: false, // Hide the legend
                            },
                        },
                        series: values8,
                    };

                    setPieData5(pieData5);
                }

                const taxiDays = data.response.MonthlyBookingDetails[6];
                const BusDays = data.response.MonthlyBookingDetails[7];
                const TrainDays = data.response.MonthlyBookingDetails[8];
                const HotelDays = data.response.MonthlyBookingDetails[9];
                const FlightDays = data.response.MonthlyBookingDetails[10];
                // console.log(data.response.MonthlyBookingDetails);
               
                    const categories9 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

                    const seriesData3 = [
                        {
                            name: 'Taxi',
                            data: Object.values(taxiDays).map((value: any) => parseInt(value)),
                            color: '#644ed4',
                        },
                        {
                            name: 'Bus',
                            data: Object.values(BusDays).map((value: any) => parseInt(value)),
                            color: '#bcafff',
                        },
                        {
                            name: 'Train',
                            data: Object.values(TrainDays).map((value: any) => parseInt(value)),
                            color: '#785eff',
                        },
                        {
                            name: 'Hotel',
                            data: Object.values(HotelDays).map((value: any) => parseInt(value)),
                            color: '#a594ff',
                        },
                        {
                            name: 'Flight',
                            data: Object.values(FlightDays).map((value: any) => parseInt(value)),
                            color: '#8f79ff',
                        },
                    ];

                    const chartData3 = {
                        options: {
                            chart: {
                                type: 'bar',
                            },
                            xaxis: {
                                categories: categories9,
                            },
                            dataLabels: {
                                enabled: false,
                            },
                        },
                        series: seriesData3,
                    };

                    setChartData3(chartData3);
                

                const totalAssBookingAmount: { assessment_code: string; total_ass_bookings_amount: string }[] = data.response.totalAssBookingAmount;
                if (totalAssBookingAmount && totalAssBookingAmount.length > 0) {
                    const categories10 = totalAssBookingAmount.map((item) => item.assessment_code);
                    const values10 = totalAssBookingAmount.map((item) => parseInt(item.total_ass_bookings_amount));

                    const pieData7 = {
                        options: {
                            chart: {
                                height: 350, // Add the height property
                                type: 'pie',
                            },
                            labels: categories10,
                            colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4', '#503faa', '#3c2f80', '#d2c9ff'],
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
                                show: false, // Hide the legend
                            },
                        },
                        series: values10,
                    };
                    setPieData7(pieData7);
                }

                const busAssBookingAmount: { assessment_code: string; total_bus_ass_bookings_amount: string }[] = data.response.busAssBookingAmount;
                if (!!busAssBookingAmount[0].assessment_code) {
                    const categories11 = busAssBookingAmount.map((item) => item.assessment_code);
                    const values11 = busAssBookingAmount.map((item) => parseInt(item.total_bus_ass_bookings_amount));

                    const pieData8 = {
                        options: {
                            chart: {
                                height: 350, // Add the height property
                                type: 'pie',
                            },
                            labels: categories11,
                            colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4', '#503faa', '#3c2f80', '#d2c9ff'],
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
                                show: false, // Hide the legend
                            },
                        },
                        series: values11,
                    };

                    setPieData8(pieData8);
                }
                const total_train_ass_bookings_amount: { assessment_code: string; total_train_ass_bookings_amount: string }[] = data.response.trainAssBookingAmount;

                if (!!total_train_ass_bookings_amount[0].assessment_code) {
                    const categories12 = total_train_ass_bookings_amount.map((item) => item.assessment_code);
                    const values12 = total_train_ass_bookings_amount.map((item) => parseInt(item.total_train_ass_bookings_amount));

                    const pieData9 = {
                        options: {
                            chart: {
                                height: 350, // Add the height property
                                type: 'pie',
                            },
                            labels: categories12,
                            colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4', '#503faa', '#3c2f80', '#d2c9ff'],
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
                                show: false, // Hide the legend
                            },
                        },
                        series: values12,
                    };
                    setPieData9(pieData9);
                }

                const hotelAssBookingAmount: { assessment_code: string; total_hotel_ass_bookings_amount: string }[] = data.response.hotelAssBookingAmount;
                if (!!hotelAssBookingAmount[0].assessment_code) {
                    const categories13 = hotelAssBookingAmount.map((item) => item.assessment_code);
                    const values13 = hotelAssBookingAmount.map((item) => parseInt(item.total_hotel_ass_bookings_amount));

                    const pieData10 = {
                        options: {
                            chart: {
                                height: 350, // Add the height property
                                type: 'pie',
                            },
                            labels: categories13,
                            colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4', '#503faa', '#3c2f80', '#d2c9ff'],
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
                                show: false, // Hide the legend
                            },
                        },
                        series: values13,
                    };

                    setPieData10(pieData10);
                }
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const [rowData, setRowData] = useState<RowData[]>([]);

    const handleOnClick = () => {
        navigate('/admin/taxi/SearchTaxi', { state: { inputValues } });
    };

    const handleONNClick = () => {
        if (rowData) {
            // Navigate to home page with data
            navigate(`/admin/bus/SearchBus`, { state: { inputValues } });
        }
    };
    const handleClick = () => {
        if (rowData) {
            // Navigate to home page with data
            navigate(`/admin/train/SearchTrain`, { state: { inputValues } });
        }
    };
    const handleActionClick = () => {
        if (rowData) {
            // Navigate to home page with data
            navigate(`/admin/hotel/SearchHotel`, { state: { inputValues } });
        }
    };
    const handleActionsClick = () => {
        if (rowData) {
            // Navigate to home page with data
            navigate(`/admin/flight/SearchFlight`, { state: { inputValues } });
        }
    };

    return (
        <div>
            
                <div className="panel">
                    <div className="grid grid lg:grid-cols-4 sm:grid-cols-4 md:grid-cols- ">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none p-5">
                                <div className="flex justify-between mb-5">
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center">Total Active Users</h6>
                                    <span className="text-lg font-bold color-text">{card}</span>
                                </div>
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none p-5">
                                <div className="flex justify-between mb-5">
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center">Total Bookings Done</h6>
                                    <span className="text-lg font-bold color-text">{card2}</span>
                                </div>
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none p-5">
                                <div className="flex justify-between mb-5">
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center">Upcoming Trips</h6>
                                    <span className="text-lg font-bold color-text">{card3}</span>
                                </div>
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none p-5">
                                <div className="flex justify-between mb-5">
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center">Bookings - Pending</h6>
                                    <span className="text-lg font-bold color-text">{card4}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h5 className="text-lg text-center mb-2"> {inputValues.year && `Booking Analytics (FY ${inputValues.year}-${parseInt(inputValues.year) + 1})`}</h5>
                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 w-full">
                            <div className="ltr:ml-auto rtl:mr-auto w-20">
                                <select
                                    id="year"
                                    className="form-select text-white-dark"
                                    value={inputValues.year}
                                    // {...register('busPriority_1', { required: ' Select Bus Priority' })}
                                    onChange={(e) => handleInputChange('year', e.target.value)}
                                    // onBlur={() => handleInputBlur('year')}
                                    required
                                >
                                    <option value="2024">2024</option>
                                    <option value="2023">2023</option>
                                    <option value="2022">2022</option>
                                    <option value="2021">2021</option>
                                    <option value="2020">2020</option>

                                    {/* <option value="2024">2024</option> */}
                                </select>
                            </div>
                        </div>
                        {/* <span className="badge bg-primary/10 text-primary py-1.5 dark:bg-primary dark:text-white">IN PROGRESS</span> */}
                    </div>
                    {loading ? ( // Display loader if loading state is true
            <div className="loader custom-loader item-center justify-center">
                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
            </div>
        ) : (
                    <div className="grid grid lg:grid-cols-2 md:grid-cols-2 justify-center">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">
                                    {inputValues.year && `Monthwise Data Of Invoice Volume (FY ${inputValues.year}-${parseInt(inputValues.year) + 1})`}
                                </h6>
                                {/* <ReactApexChart series={columnChart.series} options={columnChart.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="bar" height={300} /> */}
                                {chartData && (
                                    <ReactApexChart
                                        options={{
                                            chart: {
                                                type: 'bar', // Set the chart type to 'bar'
                                            },
                                            xaxis: {
                                                categories: chartData2.options.xaxis.categories,
                                            },
                                            dataLabels: {
                                                enabled: false,
                                            },
                                        }}
                                        series={chartData2.series}
                                        type="bar"
                                        // width="auto"
                                        height="250"
                                    />
                                )}
                            </div>
                        </div>

                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">Breakup Of Booking Amount</h6>
                                {/* <ReactApexChart series={pieChart.series} options={pieChart.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={350} /> */}
                                {pieData && pieData.series.length > 0 ? (
                                    <ReactApexChart key="pieData"  options={{ ...pieData.options, chart: { ...pieData.options.chart, type: 'pie' } }} series={pieData.series} type="pie" height="250" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div> )}
                    {loading ? ( // Display loader if loading state is true
            <div className="loader custom-loader item-center justify-center">
                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
            </div>
        ) : (
                    <div className="grid grid lg:grid-cols-3 md:grid-cols-3  sm:grid-cols-3 justify-center">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">
                                    {inputValues.year && `Number of Room Nights Per Month (FY ${inputValues.year}-${parseInt(inputValues.year) + 1})`}
                                </h6>
                               
                                {chartData && (
                                    <ReactApexChart
                                        options={{
                                            chart: {
                                                type: 'bar', // Set the chart type to 'bar'
                                            },
                                            xaxis: {
                                                categories: chartData.options.xaxis.categories,
                                            },
                                            dataLabels: {
                                                enabled: false,
                                            },
                                        }}
                                        series={chartData.series}
                                        type="bar"
                                        // width="auto"
                                        height="250"
                                    />
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">State-Wise Hotel Booking</h6>

                                {pieData2 && pieData2.series.length>0 ? (
                                    <ReactApexChart key="pieData2"  options={{ ...pieData2.options, chart: { ...pieData2.options.chart, type: 'pie' } }} series={pieData2.series} type="pie" height="250" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">State-Wise Taxi Booking</h6>
                               
                                {pieData3 && pieData3.series.length > 0 ? (
                                    <ReactApexChart key="pieData3" options={{ ...pieData3.options, chart: { ...pieData3.options.chart, type: 'pie' } }} series={pieData3.series} type="pie" height="250" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>  )}
                    {loading ? ( // Display loader if loading state is true
            <div className="loader custom-loader item-center justify-center">
                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
            </div>
        ) : (
                    <div className="grid grid lg:grid-cols-3 md:grid-cols-3  sm:grid-cols-3 justify-center">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2">Route-Wise Flight Booking</h6>
                              
                                {pieData4 && pieData4.series.length > 0 ? (
                                    <ReactApexChart key="pieData4"  options={{ ...pieData4.options, chart: { ...pieData4.options.chart, type: 'pie' } }} series={pieData4.series} type="pie" height="250" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2">Route-Wise Bus Booking</h6>
                               
                                {pieData5 && pieData5.series.length > 0 ? (
                                    <ReactApexChart key="pieData5"  options={{ ...pieData5.options, chart: { ...pieData5.options.chart, type: 'pie' } }} series={pieData5.series} type="pie" height="250" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2 ">Route-Wise Train Booking</h6>
                               
                                {pieData6 && pieData6.series.length > 0 ? (
                                    <ReactApexChart key="pieData6"  options={{ ...pieData6.options, chart: { ...pieData6.options.chart, type: 'pie' } }} series={pieData6.series} type="pie" height="250" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>  )}
                    {loading ? ( // Display loader if loading state is true
            <div className="loader custom-loader item-center justify-center">
                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
            </div>
        ) : (
                    <div className="grid grid lg:grid-cols-2 md:grid-cols-2  sm:grid-cols-2 justify-center">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">
                                    {inputValues.year && `Number of days between booking and actual check-in/Departure Date (FY ${inputValues.year}-${parseInt(inputValues.year) + 1})`}
                                </h6>
                                
                                {chartData3 && (
                                    <ReactApexChart
                                        options={{
                                            chart: {
                                                type: 'bar', // Set the chart type to 'bar'
                                            },
                                            xaxis: {
                                                categories: chartData3.options.xaxis.categories,
                                            },
                                            dataLabels: {
                                                enabled: false,
                                            },
                                        }}
                                        series={chartData3.series}
                                        type="bar"
                                        // width="auto"
                                        height="250"
                                    />
                                )}
                            </div>
                        </div>

                        <div className="mb-5 flex items-center justify-center width-adjustment">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                            <h6 className="font-bold mt-2 text-xs text-center">Assessment Wise Booking Amount</h6>
                            {pieData7 && pieData7.series.length > 0 && pieData7.series.some((value) => value > 0) ? (
                            <ReactApexChart
                            key="pieData7" 
                                options={{ ...pieData7.options, chart: { ...pieData7.options.chart, type: 'pie' } }}
                                series={pieData7.series}
                                type="pie"
                                height="250"
                            />
                            ) : (
                            <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                No data found
                            </p>
                            )}
                        </div>
                        </div>

                    </div>  )}
                    {loading ? ( // Display loader if loading state is true
            <div className="loader custom-loader item-center justify-center">
                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
            </div>
        ) : (
                    <div className="grid grid lg:grid-cols-3 md:grid-cols-3  sm:grid-cols-3 justify-center">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2">Assessment Wise Total Bus Booking Amount</h6>

                                {(pieData8 && pieData8.series.length > 0) || !!pieData8 ? (
                                    <ReactApexChart key="pieData8" options={{ ...pieData8.options, chart: { ...pieData8.options.chart, type: 'pie' } }} series={pieData8.series} type="pie" height="250" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2">Assessment Wise Total Train Booking Amount</h6>
                              
                                {!!pieData9 && pieData9.series.length > 0 ?  (
                                    <ReactApexChart
                                    key="pieData9" 
                                        options={{ ...pieData9.options, chart: { ...pieData9.options.chart, type: 'pie' } }}
                                        series={pieData9.series}
                                        type="pie"
                                        // width="auto"
                                        height="250"
                                    />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2">Assesment wise Total Hotel Booking Amount</h6>
                               
                                {pieData10 && pieData10.series.length > 0 ? (
                                    <ReactApexChart
                                    key="pieData10" 
                                        options={{ ...pieData10.options, chart: { ...pieData10.options.chart, type: 'pie' } }}
                                        series={pieData10.series}
                                        type="pie"
                                        // width="100"
                                        height="250"
                                    />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>  )}
                    {loading ? ( // Display loader if loading state is true
            <div className="loader custom-loader item-center justify-center">
                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
            </div>
        ) : (
                    <div className="grid grid lg:grid-cols-3">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2 mb-5 text-center">Search Taxi Booking</h6>
                                <form className="space-y-5 ml-2 item-center ">
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Booking ID
                                        </label>
                                        <input
                                            id="Booing_id"
                                            type="text"
                                            placeholder="Booking ID"
                                            className="form-input text-white-dark"
                                            value={inputValues.reference_no}
                                            onChange={(e) => handleInputChange('reference_no', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Pickup Location
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder="pickup location"
                                            className="form-input text-white-dark"
                                            value={inputValues.pickup_location}
                                            onChange={(e) => handleInputChange('pickup_location', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Pickup Date
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="datetime-local"
                                            className="form-input text-white-dark"
                                            value={inputValues.date}
                                            onChange={(e) => handleInputChange('date', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalSpocid" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Select Spoc
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder='Spoc Name'
                                            className="form-input text-white-dark"
                                            value={inputValues.spoc_name}
                                            onChange={(e) => handleInputChange('spoc_name', e.target.value)}
                                        />
                                        {/* <select
                                            id="ctnSelect1"
                                            className="form-select text-white-dark"
                                            value={inputValues.spoc_name}
                                            onChange={(e) => handleInputChange('spoc_name', e.target.value)}
                                            required
                                        >
                                            <option value="">Select</option>
                                            {spoc.length > 0 &&
                                                spoc.map((Spoc) => (
                                                    <option key={Spoc.id} value={Spoc.id}>
                                                        {Spoc.user_name}
                                                    </option>
                                                ))}
                                        </select> */}
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Operator Name
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder="Operation Name"
                                            className="form-input text-white-dark"
                                            // value={inputValues.operation_name}
                                            // onChange={(e) => handleInputChange('operation_name', e.target.value)}
                                        />
                                    </div>
                                </form>
                                <div className="button-center mt-5">
                                    <button type="button" className="btn btn-primary mb-2 ml-2 mt-2 details-button"  onClick={handleOnClick}>
                                        Search
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2 mb-5 text-center">Search Bus Booking</h6>
                                <form className="space-y-5 ml-2 item-center">
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Booking ID
                                        </label>
                                        <input
                                            id="horizontalEmail"
                                            type="text"
                                            placeholder="Booking ID "
                                            className="form-input text-white-dark"
                                            value={inputValues.reference_no1}
                                            onChange={(e) => handleInputChange('reference_no1', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            PNR NO
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder="PRN"
                                            className="form-input text-white-dark"
                                            value={inputValues.prn_no}
                                            onChange={(e) => handleInputChange('prn_no', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            City
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder="City Name"
                                            className="form-input text-white-dark"
                                            value={inputValues.city}
                                            onChange={(e) => handleInputChange('city', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Journey Date
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="date"
                                            className="form-input text-white-dark"
                                            value={inputValues.date1}
                                            onChange={(e) => handleInputChange('date1', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            SPOC Name
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder='Spoc Name'
                                            className="form-input text-white-dark"
                                            value={inputValues.spoc_name1}
                                            onChange={(e) => handleInputChange('spoc_name1', e.target.value)}
                                        />
                                        {/* <select
                                            id="ctnSelect1"
                                            className="form-select text-white-dark"
                                            value={inputValues.spoc_name1}
                                            onChange={(e) => handleInputChange('spoc_name1', e.target.value)}
                                            required
                                        >
                                            <option value="">Select</option>
                                            {spoc.length > 0 &&
                                                spoc.map((Spoc) => (
                                                    <option key={Spoc.id} value={Spoc.id}>
                                                        {Spoc.user_name}
                                                    </option>
                                                ))}
                                        </select> */}
                                    </div>
                                </form>
                                <div className="button-center  mt-5">
                                    <button type="button" className="btn btn-primary  mb-2 ml-2 mt-2 details-button"  onClick={() => handleONNClick()}>
                                        Search
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2 mb-5 text-center">Search Train Booking</h6>
                                <form className="space-y-5 ml-2 item-center">
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Booking ID
                                        </label>
                                        <input
                                            id="horizontalEmail"
                                            type="text"
                                            placeholder="Booking ID "
                                            className="form-input text-white-dark"
                                            value={inputValues.reference_no2}
                                            onChange={(e) => handleInputChange('reference_no2', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            PNR NO
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder="PRN"
                                            className="form-input text-white-dark"
                                            value={inputValues.prn_no1}
                                            onChange={(e) => handleInputChange('prn_no1', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            City
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder="City Name"
                                            className="form-input text-white-dark"
                                            value={inputValues.city1}
                                            onChange={(e) => handleInputChange('city1', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Journey Date
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="date"
                                            className="form-input text-white-dark"
                                            value={inputValues.date2}
                                            onChange={(e) => handleInputChange('date2', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            SPOC Name
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder='Spoc Name'
                                            className="form-input text-white-dark"
                                            value={inputValues.spoc_name2}
                                            onChange={(e) => handleInputChange('spoc_name2', e.target.value)}
                                        />
                                        {/* <select
                                            id="ctnSelect1"
                                            className="form-select text-white-dark"
                                            value={inputValues.spoc_name2}
                                            onChange={(e) => handleInputChange('spoc_name2', e.target.value)}
                                            required
                                        >
                                            <option value="">Select</option>
                                            {spoc.length > 0 &&
                                                spoc.map((Spoc) => (
                                                    <option key={Spoc.id} value={Spoc.id}>
                                                        {Spoc.user_name}
                                                    </option>
                                                ))}
                                        </select> */}
                                    </div>
                                </form>
                                <div className="button-center  mt-5">
                                    <button type="button" className="btn btn-primary  mb-2 ml-2 mt-2 details-button"  onClick={() => handleClick()}>
                                        Search
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>  )}
                    <div className="grid grid lg:grid-cols-3">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2 mb-5 text-center">Search Hotel Booking</h6>
                                <form className="space-y-5 ml-2 item-center">
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="hotelbooking" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Booking ID
                                        </label>
                                        <input
                                            id="hotelbooking"
                                            type="text"
                                            placeholder="Booking ID "
                                            className="form-input text-white-dark"
                                            value={inputValues.reference_no3}
                                            onChange={(e) => handleInputChange('reference_no3', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="hotelprn" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            PNR NO
                                        </label>
                                        <input
                                            id="hotelprn"
                                            type="text"
                                            placeholder="PRN"
                                            className="form-input text-white-dark"
                                            value={inputValues.prn_no2}
                                            onChange={(e) => handleInputChange('prn_no2', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="hotelcity" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            City
                                        </label>
                                        <input
                                            id="hotelcity"
                                            type="text"
                                            placeholder="City Name"
                                            className="form-input text-white-dark"
                                            value={inputValues.city2}
                                            onChange={(e) => handleInputChange('city2', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="hoteldate" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Check-In Date
                                        </label>
                                        <input
                                            id="hoteldate"
                                            type="date"
                                            className="form-input text-white-dark"
                                            value={inputValues.date3}
                                            onChange={(e) => handleInputChange('date3', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="hotelspoc" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            SPOC Name
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder='Spoc Name'
                                            className="form-input text-white-dark"
                                            value={inputValues.spoc_name3}
                                            onChange={(e) => handleInputChange('spoc_name3', e.target.value)}
                                        />
                                        {/* <select
                                            id="hotelspoc"
                                            className="form-select text-white-dark"
                                            value={inputValues.spoc_name3}
                                            onChange={(e) => handleInputChange('spoc_name3', e.target.value)}
                                            required
                                        >
                                            <option value="">Select</option>
                                            {spoc.length > 0 &&
                                                spoc.map((Spoc) => (
                                                    <option key={Spoc.id} value={Spoc.id}>
                                                        {Spoc.user_name}
                                                    </option>
                                                ))}
                                        </select> */}
                                    </div>
                                </form>
                                <div className="button-center  mt-5">
                                    <button type="button" className="btn btn-primary  mb-2 ml-2 mt-2 details-button"  onClick={() => handleActionClick()}>
                                        Search
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2 mb-5 text-center">Search Flight Booking</h6>
                                <form className="space-y-5 ml-2 item-center">
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="bookingflight" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Booking ID
                                        </label>
                                        <input
                                            id="bookingflight"
                                            type="text"
                                            placeholder="Booking ID "
                                            className="form-input text-white-dark"
                                            value={inputValues.reference_no4}
                                            onChange={(e) => handleInputChange('reference_no4', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="flightprn" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            PRN NO
                                        </label>
                                        <input
                                            id="flightprn"
                                            type="text"
                                            placeholder="PRN"
                                            className="form-input text-white-dark"
                                            value={inputValues.prn_no3}
                                            onChange={(e) => handleInputChange('prn_no3', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="flightcity" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            City
                                        </label>
                                        <input
                                            id="flightcity"
                                            type="text"
                                            placeholder="City Name"
                                            className="form-input text-white-dark"
                                            value={inputValues.city3}
                                            onChange={(e) => handleInputChange('city3', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="flightdate" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Journey Date
                                        </label>
                                        <input
                                            id="flightdate"
                                            type="date"
                                            className="form-input text-white-dark"
                                            value={inputValues.date4}
                                            onChange={(e) => handleInputChange('date4', e.target.value)}
                                        />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="flightspoc" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            SPOC Name
                                        </label>
                                        <input
                                            id="horizontalPassword"
                                            type="text"
                                            placeholder='Spoc Name'
                                            className="form-input text-white-dark"
                                            value={inputValues.spoc_name4}
                                            onChange={(e) => handleInputChange('spoc_name4', e.target.value)}
                                        />
                                        {/* <select
                                            id="flightspoc"
                                            className="form-select text-white-dark"
                                            value={inputValues.spoc_name4}
                                            onChange={(e) => handleInputChange('spoc_name4', e.target.value)}
                                            required
                                        >
                                            <option value="">Select</option>
                                            {spoc.length > 0 &&
                                                spoc.map((Spoc) => (
                                                    <option key={Spoc.id} value={Spoc.id}>
                                                        {Spoc.user_name}
                                                    </option>
                                                ))}
                                        </select> */}
                                    </div>
                                </form>
                                <div className="button-center mt-5">
                                    <button type="button" className="btn btn-primary  mb-2 ml-2 mt-2 details-button"  onClick={() => handleActionsClick()}>
                                        Search
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>  
                </div>
            
        </div>
    );
};

export default dashborad;
