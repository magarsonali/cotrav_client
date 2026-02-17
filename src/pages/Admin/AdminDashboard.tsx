import React, { useEffect, useState } from 'react';
import { setPageTitle } from '../../store/themeConfigSlice';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import IconCode from '../../components/Icon/IconCode';
import ReactApexChart from 'react-apexcharts';
import { useNavigate } from 'react-router-dom';
// import Charts from '../../pages/Charts';
import IconLoader from '../../components/Icon/IconLoader';
import IconUser from '../../components/Icon/IconUser';
import IconClock from '../../components/Icon/IconClock';
import { API_BASE_URL } from '../API';
import IconUsers from '../../components/Icon/IconUsers';
import useAuth from '../UseAuth';
import { colors } from 'react-select/dist/declarations/src/theme';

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

    const navigate = useNavigate();
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Dashboard'));
    }, [dispatch]);

    const [loading, setLoading] = useState(true); // State to track loading\

    const [busRoutes, setBusRoutes] = useState<any[]>([]);
    const [trainRoutes, setTrainRoutes] = useState<any[]>([]);
    const [flightRoutes, setFlightRoutes] = useState<any[]>([]);
    const [stateTaxiRoutes, setStateTaxiRoutes] = useState<any[]>([]);
    const [stateHotelRoutes, setStateHotelRoutes] = useState<any[]>([]);

    const [busTableData, setBusTableData] = useState<any[]>([]);
    const [trainTableData, setTrainTableData] = useState<any[]>([]);
    const [flightTableData, setFlightTableData] = useState<any[]>([]);
    const [statesTaxiTableData, setStatesTaxiTableData] = useState<any[]>([]);
    const [statesHotelTableData, setStatesHotelTableData] = useState<any[]>([]);


    const access_token = localStorage.getItem('admin_access_token');
    const Admin_id = localStorage.getItem('admin_admin_id') == '1';
    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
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
    const themecolor = getComputedStyle(document.documentElement).getPropertyValue('--variable--body--maincolor').trim();
    const shade1 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade1').trim();
    const shade2 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade2').trim();
    const shade3 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade3').trim();
    const shade4 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade4').trim();
    const shade5 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade5').trim();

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

    const currentMonth = new Date().getMonth(); 
   

    if (currentMonth >= 3) { 
        const displayYear = `${inputValues.year}-${parseInt(inputValues.year) + 1}`;
    } else {
 
        const displayYear = `${parseInt(inputValues.year) - 1}-${inputValues.year}`;
    }
    const getFinancialYearDisplay = (year: any) => {
        const currentMonth = new Date().getMonth();
        if (currentMonth >= 3) { 
            return `${year}-${parseInt(year) + 1}`;
        } else { 
            return `${parseInt(year) - 1}-${year}`;
        }
    };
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
    const barChartColors = [shade1, shade2, shade3, shade4, shade5];

    useEffect(() => {
         setLoading(true);
        fetchData2();
    }, [inputValues.year]); 


    //    const fetchData2 = async () => {
    //     try {
    //         if (access_token) {

    //             const formData = new URLSearchParams();
    //             formData.append('access_token', access_token);
    //             formData.append('year', inputValues.year);

    //             const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
    //                 method: 'POST',
    //                 headers: {
    //                     'Content-Type': 'application/x-www-form-urlencoded',
    //                 },
    //                 body: formData.toString(),
    //             });
    //             // setLoading(false);
    //             if (!response.ok) {
    //                 throw new Error('Network response was not ok');
    //             }

    //             const data = await response.json();

    //             const taxiVolume = data.response.MonthlyBookingDetails[0];
    //             const BusVolume = data.response.MonthlyBookingDetails[1];
    //             const TrainVolume = data.response.MonthlyBookingDetails[2];
    //             const HotelVolume = data.response.MonthlyBookingDetails[3];
    //             const FlightVolume = data.response.MonthlyBookingDetails[4];

    //             const categories2 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    //             const seriesData2 = [
    //                 {
    //                     name: 'Taxi',
    //                     data: Object.values(taxiVolume).map((value: any) => parseInt(value)),
    //                 },
    //                 {
    //                     name: 'Bus',
    //                     data: Object.values(BusVolume).map((value: any) => parseInt(value)),
    //                 },
    //                 {
    //                     name: 'Train',
    //                     data: Object.values(TrainVolume).map((value: any) => parseInt(value)),
    //                 },
    //                 {
    //                     name: 'Hotel',
    //                     data: Object.values(HotelVolume).map((value: any) => parseInt(value)),
    //                 },
    //                 {
    //                     name: 'Flight',
    //                     data: Object.values(FlightVolume).map((value: any) => parseInt(value)),
    //                 },
    //             ];
    //             const StateHotelRoutesData: {
    //                 state_name: string; hotel_booking_count: string
    //             }[] =
    //                 data.response.stateRoutes;

    //             setStateHotelRoutes(StateHotelRoutesData);


    //             const StateTaxiRoutesData: {
    //                 state_name: string; hotel_booking_count: string
    //             }[] =
    //                 data.response.stateTaxiRoutes;

    //             setStateTaxiRoutes(StateTaxiRoutesData);

    //             const BusRoutesData: { bus_pickup: string; bus_drop: string; routeBusBookings: string }[] =
    //                 data.response.busRoutes;

    //             setBusRoutes(BusRoutesData);

    //             const TrainRoutesData: { train_from_city: string; train_to_city: string; routeTrainBookings: string }[] =
    //                 data.response.trainRoutes;

    //             setTrainRoutes(TrainRoutesData);

    //             const FlightRoutesData: {
    //                 from_flight_route: string; TO_flight_route: string; routeBookings: string
    //             }[] =
    //                 data.response.flightRoutes;

    //             setFlightRoutes(FlightRoutesData);







    //             const chartData2 = {
    //                 options: {
    //                     chart: {
    //                         type: 'bar',
    //                     },
    //                     xaxis: {
    //                         categories: categories2,
    //                     },
    //                     dataLabels: {
    //                         enabled: false,
    //                     },
    //                 },
    //                 series: seriesData2,
    //             };

    //             setChartData2(chartData2);

    //             const Booking = data.response.bookingAmount[0];

    //             const filteredBooking = {
    //                 taxiSubTotalAmount: Booking.taxiSubTotalAmount,
    //                 busSubTotalAmount: Booking.busSubTotalAmount,
    //                 trainSubTotalAmount: Booking.trainSubTotalAmount,
    //                 hotelSubTotalAmount: Booking.hotelSubTotalAmount,
    //                 flightSubTotalAmount: Booking.flightSubTotalAmount,
    //             };

    //             const values2 = Object.values(filteredBooking).map((value: any) => parseInt(value));
    //             const pieChartColors = [shade1, shade2, shade3, shade4, shade5];
    //             const pieData = {
    //                 options: {
    //                     chart: {
    //                         height: 350,
    //                         type: 'pie',
    //                     },
    //                     labels: ['Taxi', 'Bus', 'Train', 'Hotel', 'Flight'],
    //                     colors: pieChartColors,
    //                     responsive: [
    //                         {
    //                             breakpoint: 480,
    //                             options: {
    //                                 chart: {
    //                                     width: 350,
    //                                 },
    //                             },
    //                         },
    //                     ],
    //                     stroke: {
    //                         show: false,
    //                     },
    //                     legend: {
    //                         show: true, // Hide the legend
    //                         position: 'bottom',
    //                     },
    //                 },
    //                 series: values2,
    //             };

    //             setPieData(pieData);

    //             const monthly = data.response.MonthlyBookingDetails[5];


    //             const categories3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    //             const seriesData = [
    //                 {
    //                     name: 'Room Night',
    //                     data: Object.values(monthly).map((value: any) => parseInt(value)),
    //                     color: shade1,
    //                 },
    //             ];

    //             const chartData = {
    //                 options: {
    //                     chart: {
    //                         type: 'bar',
    //                     },
    //                     xaxis: {
    //                         categories: categories3,
    //                     },
    //                     dataLabels: {
    //                         enabled: false,
    //                     },
    //                 },
    //                 series: seriesData,
    //             };

    //             setChartData(chartData);




    //             const stateTaxiRoutes: { state_name: string; taxi_booking_count: string }[] = data.response.stateTaxiRoutes;
    //             const pieChartColors2 = [shade1, shade2, shade3, shade4, shade5];
    //             const categories5 = stateTaxiRoutes.map((item) => item.state_name);
    //             const values5 = stateTaxiRoutes.map((item) => parseInt(item.taxi_booking_count));



    //             const Booking2 = data.response.trainRoutes;
    //             // console.log(Booking);
    //             const TrainRoutes: { train_from_city: string; train_to_city: string; routeTrainBookings: string }[] = data.response.trainRoutes;

    //             const BusRoutes: { bus_pickup: string; bus_drop: string; routeBusBookings: string }[] = data.response.busRoutes;


    //             const taxiDays = data.response.MonthlyBookingDetails[6];
    //             const BusDays = data.response.MonthlyBookingDetails[7];
    //             const TrainDays = data.response.MonthlyBookingDetails[8];
    //             const HotelDays = data.response.MonthlyBookingDetails[9];
    //             const FlightDays = data.response.MonthlyBookingDetails[10];
    //             // console.log(data.response.MonthlyBookingDetails);

    //             const categories9 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    //             const seriesData3 = [
    //                 {
    //                     name: 'Taxi',
    //                     data: Object.values(taxiDays).map((value: any) => parseInt(value)),
    //                     // color: '#644ed4',
    //                 },
    //                 {
    //                     name: 'Bus',
    //                     data: Object.values(BusDays).map((value: any) => parseInt(value)),
    //                     // color: '#bcafff',
    //                 },
    //                 {
    //                     name: 'Train',
    //                     data: Object.values(TrainDays).map((value: any) => parseInt(value)),
    //                     // color: '#785eff',
    //                 },
    //                 {
    //                     name: 'Hotel',
    //                     data: Object.values(HotelDays).map((value: any) => parseInt(value)),
    //                     // color: '#a594ff',
    //                 },
    //                 {
    //                     name: 'Flight',
    //                     data: Object.values(FlightDays).map((value: any) => parseInt(value)),
    //                     // color: '#8f79ff',
    //                 },
    //             ];

    //             const chartData3 = {
    //                 options: {
    //                     chart: {
    //                         type: 'bar',
    //                     },
    //                     xaxis: {
    //                         categories: categories9,
    //                     },
    //                     dataLabels: {
    //                         enabled: false,
    //                     },
    //                 },
    //                 series: seriesData3,
    //             };

    //             setChartData3(chartData3);

    //             const totalAssBookingAmount: { assessment_code: string; total_ass_bookings_amount: string }[] = data.response.totalAssBookingAmount;
    //             if (totalAssBookingAmount && totalAssBookingAmount.length > 0) {
    //                 const categories10 = totalAssBookingAmount.map((item) => item.assessment_code);
    //                 const values10 = totalAssBookingAmount.map((item) => parseInt(item.total_ass_bookings_amount));

    //                 const pieData7 = {
    //                     options: {
    //                         chart: {
    //                             height: 350, // Add the height property
    //                             type: 'pie',
    //                         },
    //                         labels: categories10,
    //                         colors: pieChartColors,
    //                         responsive: [
    //                             {
    //                                 breakpoint: 480,
    //                                 options: {
    //                                     chart: {
    //                                         width: 350,
    //                                     },
    //                                 },
    //                             },
    //                         ],
    //                         stroke: {
    //                             show: false,
    //                         },
    //                         legend: {
    //                             show: false, // Hide the legend
    //                         },
    //                     },
    //                     series: values10,
    //                 };
    //                 setPieData7(pieData7);
    //             }

    //             const busAssBookingAmount: { assessment_code: string; total_bus_ass_bookings_amount: string }[] = data.response.busAssBookingAmount;
    //             if (!!busAssBookingAmount[0].assessment_code) {
    //                 const categories11 = busAssBookingAmount.map((item) => item.assessment_code);
    //                 const values11 = busAssBookingAmount.map((item) => parseInt(item.total_bus_ass_bookings_amount));

    //                 const pieData8 = {
    //                     options: {
    //                         chart: {
    //                             height: 350, // Add the height property
    //                             type: 'pie',
    //                         },
    //                         labels: categories11,
    //                         colors: pieChartColors,
    //                         responsive: [
    //                             {
    //                                 breakpoint: 480,
    //                                 options: {
    //                                     chart: {
    //                                         width: 350,
    //                                     },
    //                                 },
    //                             },
    //                         ],
    //                         stroke: {
    //                             show: false,
    //                         },
    //                         legend: {
    //                             show: false, // Hide the legend
    //                         },
    //                     },
    //                     series: values11,
    //                 };

    //                 setPieData8(pieData8);
    //             }
    //             const total_train_ass_bookings_amount: { assessment_code: string; total_train_ass_bookings_amount: string }[] = data.response.trainAssBookingAmount;

    //             if (!!total_train_ass_bookings_amount[0].assessment_code) {
    //                 const categories12 = total_train_ass_bookings_amount.map((item) => item.assessment_code);
    //                 const values12 = total_train_ass_bookings_amount.map((item) => parseInt(item.total_train_ass_bookings_amount));

    //                 const pieData9 = {
    //                     options: {
    //                         chart: {
    //                             height: 350, // Add the height property
    //                             type: 'pie',
    //                         },
    //                         labels: categories12,
    //                         colors: pieChartColors,
    //                         responsive: [
    //                             {
    //                                 breakpoint: 480,
    //                                 options: {
    //                                     chart: {
    //                                         width: 350,
    //                                     },
    //                                 },
    //                             },
    //                         ],
    //                         stroke: {
    //                             show: false,
    //                         },
    //                         legend: {
    //                             show: false, // Hide the legend
    //                         },
    //                     },
    //                     series: values12,
    //                 };
    //                 setPieData9(pieData9);
    //             }

    //             const hotelAssBookingAmount: { assessment_code: string; total_hotel_ass_bookings_amount: string }[] = data.response.hotelAssBookingAmount;
    //             if (!!hotelAssBookingAmount[0].assessment_code) {
    //                 const categories13 = hotelAssBookingAmount.map((item) => item.assessment_code);
    //                 const values13 = hotelAssBookingAmount.map((item) => parseInt(item.total_hotel_ass_bookings_amount));

    //                 const pieData10 = {
    //                     options: {
    //                         chart: {
    //                             height: 350, // Add the height property
    //                             type: 'pie',
    //                         },
    //                         labels: categories13,
    //                         colors: pieChartColors,
    //                         responsive: [
    //                             {
    //                                 breakpoint: 480,
    //                                 options: {
    //                                     chart: {
    //                                         width: 350,
    //                                     },
    //                                 },
    //                             },
    //                         ],
    //                         stroke: {
    //                             show: false,
    //                         },
    //                         legend: {
    //                             show: false, // Hide the legend
    //                         },
    //                     },
    //                     series: values13,
    //                 };

    //                 setPieData10(pieData10);
    //             }
    //         }
    //     } catch (error) {
    //     } finally {
    //         setLoading(false);
    //     }
    // };
    const fetchData2 = async () => {
        try {
            if (access_token) {

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('year', inputValues.year);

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

                const categories2 = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];


                const rearrangeDataForFY = (dataObj: any) => {
                    const monthOrder = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

                    const calendarData = Object.values(dataObj).map((value: any) => parseInt(value) || 0);

                    const calendarMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

                    const fyData = monthOrder.map(month => {
                        const index = calendarMonths.indexOf(month);
                        return calendarData[index];
                    });

                    return fyData;
                };

                const seriesData2 = [
                    {
                        name: 'Taxi',
                        data: rearrangeDataForFY(taxiVolume),
                    },
                    {
                        name: 'Bus',
                        data: rearrangeDataForFY(BusVolume),
                    },
                    {
                        name: 'Train',
                        data: rearrangeDataForFY(TrainVolume),
                    },
                    {
                        name: 'Hotel',
                        data: rearrangeDataForFY(HotelVolume),
                    },
                    {
                        name: 'Flight',
                        data: rearrangeDataForFY(FlightVolume),
                    },
                ];

                const StateHotelRoutesData: {
                    state_name: string; hotel_booking_count: string
                }[] =
                    data.response.stateRoutes;

                setStateHotelRoutes(StateHotelRoutesData);


                const StateTaxiRoutesData: {
                    state_name: string; hotel_booking_count: string
                }[] =
                    data.response.stateTaxiRoutes;

                setStateTaxiRoutes(StateTaxiRoutesData);

                const BusRoutesData: { bus_pickup: string; bus_drop: string; routeBusBookings: string }[] =
                    data.response.busRoutes;

                setBusRoutes(BusRoutesData);

                const TrainRoutesData: { train_from_city: string; train_to_city: string; routeTrainBookings: string }[] =
                    data.response.trainRoutes;

                setTrainRoutes(TrainRoutesData);

                const FlightRoutesData: {
                    from_flight_route: string; TO_flight_route: string; routeBookings: string
                }[] =
                    data.response.flightRoutes;

                setFlightRoutes(FlightRoutesData);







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
                    taxiSubTotalAmount: Booking.taxiSubTotalAmount,
                    busSubTotalAmount: Booking.busSubTotalAmount,
                    trainSubTotalAmount: Booking.trainSubTotalAmount,
                    hotelSubTotalAmount: Booking.hotelSubTotalAmount,
                    flightSubTotalAmount: Booking.flightSubTotalAmount,
                };

                const values2 = Object.values(filteredBooking).map((value: any) => parseInt(value));
                const pieChartColors = [shade1, shade2, shade3, shade4, shade5];
                const pieData = {
                    options: {
                        chart: {
                            height: 350,
                            type: 'pie',
                        },
                        labels: ['Taxi', 'Bus', 'Train', 'Hotel', 'Flight'],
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
                            show: true, // Hide the legend
                            position: 'bottom',
                        },
                    },
                    series: values2,
                };

                setPieData(pieData);

                const monthly = data.response.MonthlyBookingDetails[5];


                const categories3 = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
                const seriesData = [
                    {
                        name: 'Room Night',
                        data: rearrangeDataForFY(monthly),
                        color: shade1,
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




                const stateTaxiRoutes: { state_name: string; taxi_booking_count: string }[] = data.response.stateTaxiRoutes;
                const pieChartColors2 = [shade1, shade2, shade3, shade4, shade5];
                const categories5 = stateTaxiRoutes.map((item) => item.state_name);
                const values5 = stateTaxiRoutes.map((item) => parseInt(item.taxi_booking_count));



                const Booking2 = data.response.trainRoutes;
                // console.log(Booking);
                const TrainRoutes: { train_from_city: string; train_to_city: string; routeTrainBookings: string }[] = data.response.trainRoutes;

                const BusRoutes: { bus_pickup: string; bus_drop: string; routeBusBookings: string }[] = data.response.busRoutes;


                const taxiDays = data.response.MonthlyBookingDetails[6];
                const BusDays = data.response.MonthlyBookingDetails[7];
                const TrainDays = data.response.MonthlyBookingDetails[8];
                const HotelDays = data.response.MonthlyBookingDetails[9];
                const FlightDays = data.response.MonthlyBookingDetails[10];
                // console.log(data.response.MonthlyBookingDetails);

                const categories9 = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
                const seriesData3 = [
                    {
                        name: 'Taxi',
                        data: rearrangeDataForFY(taxiDays),
                    },
                    {
                        name: 'Bus',
                        data: rearrangeDataForFY(BusDays),
                    },
                    {
                        name: 'Train',
                        data: rearrangeDataForFY(TrainDays),
                    },
                    {
                        name: 'Hotel',
                        data: rearrangeDataForFY(HotelDays),
                    },
                    {
                        name: 'Flight',
                        data: rearrangeDataForFY(FlightDays),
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
                                show: false, // Hide the legend
                            },
                        },
                        series: values13,
                    };

                    setPieData10(pieData10);
                }
            }
        } catch (error) {
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        if (stateHotelRoutes.length > 0) {

            const totalBookings = stateHotelRoutes
                .reduce((sum, item) => sum + parseInt(item.hotel_booking_count), 0);

            const formatted = stateHotelRoutes
                .map((item) => {
                    const bookings = parseInt(item.hotel_booking_count);

                    return {
                        states: item.state_name,
                        bookings: bookings,
                        percentage: totalBookings > 0
                            ? ((bookings / totalBookings) * 100).toFixed(2)
                            : "0.00"
                    };
                })
                .sort((a, b) => b.bookings - a.bookings);

            setStatesHotelTableData(formatted);
        }
    }, [stateHotelRoutes]);


    useEffect(() => {
        if (stateTaxiRoutes.length > 0) {

            const totalBookings = stateTaxiRoutes
                .reduce((sum, item) => sum + parseInt(item.taxi_booking_count), 0);

            const formatted1 = stateTaxiRoutes
                .map((item) => {
                    const bookings = parseInt(item.taxi_booking_count);

                    return {
                        states1: item.state_name,
                        bookings1: bookings,
                        percentage1:
                            totalBookings > 0
                                ? ((bookings / totalBookings) * 100).toFixed(2)
                                : "0.00"
                    };
                })
                .sort((a, b) => b.bookings1 - a.bookings1);

            setStatesTaxiTableData(formatted1);
        }
    }, [stateTaxiRoutes]);



    useEffect(() => {
        if (flightRoutes.length > 0 && Array.isArray(flightRoutes[0])) {

            const totalBookings = flightRoutes[0]
                .reduce((sum, item) => sum + parseInt(item.routeBookings), 0);

            const formatted = flightRoutes[0]
                .map((item) => {
                    const bookings = parseInt(item.routeBookings);

                    return {
                        route2: `${item.from_flight_route} - ${item.TO_flight_route}`,
                        bookings2: bookings,
                        percentage2: totalBookings > 0
                            ? ((bookings / totalBookings) * 100).toFixed(2)
                            : "0.00"
                    };
                })
                .sort((a, b) => b.bookings2 - a.bookings2);

            setFlightTableData(formatted);
        }
    }, [flightRoutes]);


    useEffect(() => {
        if (busRoutes.length > 0) {
            const totalBookings = busRoutes
                .reduce((sum, item) => sum + parseInt(item.routeBusBookings), 0);

            const formatted = busRoutes
                .map((item) => {
                    const bookings = parseInt(item.routeBusBookings);

                    return {
                        route3: `${item.bus_pickup} - ${item.bus_drop}`,
                        bookings3: bookings,
                        percentage3: totalBookings > 0
                            ? ((bookings / totalBookings) * 100).toFixed(2)
                            : "0.00"
                    };
                })
                .sort((a, b) => b.bookings3 - a.bookings3);

            setBusTableData(formatted);
        }
    }, [busRoutes]);


    useEffect(() => {
        if (trainRoutes.length > 0) {
            const totalBookings = trainRoutes
                .reduce((sum, item) => sum + parseInt(item.routeTrainBookings), 0);

            const formatted = trainRoutes
                .map((item) => {
                    const bookings = parseInt(item.routeTrainBookings);

                    return {
                        route4: `${item.train_from_city} - ${item.train_to_city}`,
                        bookings4: bookings,
                        percentage4: totalBookings > 0
                            ? ((bookings / totalBookings) * 100).toFixed(2)
                            : "0.00"
                    };
                })
                .sort((a, b) => b.bookings4 - a.bookings4);

            setTrainTableData(formatted);
        }
    }, [trainRoutes]);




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
                    <h5 className="text-lg text-center mb-2"> {inputValues.year && `Booking Analytics (FY ${getFinancialYearDisplay(inputValues.year)})`}</h5>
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
                                <option value="2025">2025</option>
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
                    <div className="theme loader custom-loader item-center justify-center">
                        <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                    </div>
                ) : (
                    <div className="grid grid lg:grid-cols-2 md:grid-cols-2 justify-center">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">
                                    {inputValues.year && `Monthwise Data Of Invoice Volume(FY ${getFinancialYearDisplay(inputValues.year)})`}
                                </h6>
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
                                            colors: barChartColors,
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
                                {pieData && pieData.series.length > 0 ? (
                                    <ReactApexChart key="pieData" options={{ ...pieData.options, chart: { ...pieData.options.chart, type: 'pie' } }} series={pieData.series} type="pie" height="250" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
                {loading ? (
                    <div className="theme loader custom-loader item-center justify-center">
                        <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                    </div>
                ) : (
                    <div className="grid grid lg:grid-cols-3 md:grid-cols-3  sm:grid-cols-3 justify-center">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">
                                    {/* {inputValues.year && `Number of Room Nights Per Month (FY ${inputValues.year}-${parseInt(inputValues.year) + 1})`} */}
                                    {inputValues.year && `Number of Room Nights Per Month (FY ${getFinancialYearDisplay(inputValues.year)}
                                                                        )`}

                                </h6>

                                {chartData && (
                                    <ReactApexChart
                                        options={{
                                            chart: {
                                                type: 'bar',
                                            },
                                            xaxis: {
                                                categories: chartData.options.xaxis.categories,
                                            },
                                            dataLabels: {
                                                enabled: false,
                                            },
                                            colors: barChartColors,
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

                                <h6 className="font-bold mt-2 text-xs ml-2 pb-2">State-Wise Hotel Booking</h6>

                                {statesHotelTableData && statesHotelTableData.length > 0 ? (
                                    <div style={{ maxHeight: "250px", overflowY: "auto" }} className="hide-scrollbar">
                                        <table className="min-w-full text-left border-collapse custom-header">
                                            {/* <thead className="font-bold text-[11px] text-white sticky top-0 bg-white dark:bg-[#191e3a] z-10"> */}
                                            <tr className='nav-color2 font-bold sticky top-0  z-10 text-[11px]'
                                            // style={{
                                            //     borderBottom: "2px solid #503FAA",
                                            //     backgroundColor: "#503FAA"
                                            // }}
                                            >
                                                <th className="px-2 py-1 text-left">States</th>
                                                <th className="px-2 py-1 text-left">Bookings</th>
                                                <th className="px-2 py-1 text-left">Total %</th>

                                            </tr>
                                            {/* </thead> */}
                                            <tbody className='text-[10px]'>
                                                {statesHotelTableData.map((row, index) => (
                                                    <tr key={index}>
                                                        <td className="px-3 py-2">{row.states}</td>
                                                        <td className="px-3 py-2">{row.bookings}</td>
                                                        <td className="px-3 py-2">{row.percentage}%</td>

                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: "250px" }}>
                                        No data found
                                    </p>
                                )}

                            </div>
                        </div>

                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">

                                <h6 className="font-bold mt-2 text-xs ml-2 pb-2">State-Wise Taxi Booking</h6>

                                {statesTaxiTableData && statesTaxiTableData.length > 0 ? (
                                    <div style={{ maxHeight: "250px", overflowY: "auto" }} className="hide-scrollbar">
                                        <table className="min-w-full text-left border-collapse custom-header">
                                            {/* <thead className="font-bold text-[11px] text-white sticky top-0 bg-white dark:bg-[#191e3a] z-10"> */}
                                            <tr className='nav-color2 font-bold sticky top-0  z-10 text-[11px]'
                                            // style={{
                                            //     borderBottom: "2px solid #503FAA",
                                            //     backgroundColor: "#503FAA"
                                            // }}
                                            >
                                                <th className="px-2  py-1 text-left">States</th>
                                                <th className="px-2 py-1 text-left">Bookings</th>
                                                <th className="px-2 py-1 text-left ">Total %</th>
                                            </tr>
                                            {/* </thead> */}
                                            <tbody className='text-[10px]'>
                                                {statesTaxiTableData.map((row, index) => (
                                                    <tr key={index}>
                                                        <td className="px-3 py-2">{row.states1}</td>
                                                        <td className="px-3 py-2">{row.bookings1}</td>
                                                        <td className="px-3 py-2">{row.percentage1}%</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: "250px" }}>
                                        No data found
                                    </p>
                                )}

                            </div>
                        </div>
                    </div>
                )}
                {loading ? (
                    <div className="theme loader custom-loader item-center justify-center">
                        <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                    </div>
                ) : (
                    <div className="grid grid lg:grid-cols-3 md:grid-cols-3  sm:grid-cols-3 justify-center">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">

                                <h6 className="font-bold mt-2 text-xs ml-2 pb-2">Route-Wise Flight Booking</h6>

                                {flightTableData && flightTableData.length > 0 ? (
                                    <div style={{ maxHeight: "250px", overflowY: "auto" }} className="hide-scrollbar">
                                        <table className="min-w-full text-left border-collapse custom-header">
                                            {/* <thead className="font-bold text-[11px] text-white sticky top-0 bg-white dark:bg-[#191e3a] z-10"> */}
                                            <tr className='nav-color2 font-bold sticky top-0  z-10 text-[11px]'

                                            // style={{
                                            //     borderBottom: "2px solid #503FAA",
                                            //     backgroundColor: "#503FAA"
                                            // }}
                                            >
                                                <th className="px-2 py-1 text-left">Route</th>
                                                <th className="px-2 py-1 text-left">Bookings</th>
                                                <th className="px-2 py-1 text-left">Total %</th>

                                            </tr>
                                            {/* </thead> */}
                                            <tbody className='text-[10px]'>
                                                {flightTableData.map((row, index) => (
                                                    <tr key={index}>
                                                        <td className="px-3 py-2">{row.route2}</td>
                                                        <td className="px-3 py-2">{row.bookings2}</td>
                                                        <td className="px-3 py-2">{row.percentage2}%</td>

                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: "250px" }}>
                                        No data found
                                    </p>
                                )}

                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">

                                <h6 className="font-bold mt-2 text-xs ml-2 pb-2">Route-Wise Bus Booking</h6>

                                {busTableData && busTableData.length > 0 ? (
                                    <div style={{ maxHeight: "250px", overflowY: "auto" }} className="hide-scrollbar">
                                        <table className="min-w-full text-left border-collapse custom-header">
                                            <tr className='nav-color2 font-bold sticky top-0  z-10 text-[11px]'


                                            >  <th className="px-2 py-1 text-left">Route</th>
                                                <th className="px-2 py-1 text-left">Bookings</th>
                                                <th className="px-2 py-1 text-left">Total %</th>
                                            </tr>
                                            <tbody className='text-[10px]'>
                                                {busTableData.map((row, index) => (
                                                    <tr key={index}>
                                                        <td className="px-3 py-2">{row.route3}</td>
                                                        <td className="px-3 py-2">{row.bookings3}</td>
                                                        <td className="px-3 py-2">{row.percentage3}%</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: "250px" }}>
                                        No data found
                                    </p>
                                )}

                            </div>
                        </div>

                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">

                                <h6 className="font-bold mt-2 text-xs ml-2 pb-2">Route-Wise Train Booking</h6>

                                {trainTableData && trainTableData.length > 0 ? (
                                    <div style={{ maxHeight: "250px", overflowY: "auto" }} className="hide-scrollbar">
                                        <table className="min-w-full text-left border-collapse ">
                                            {/* <thead className="font-bold text-[11px]  top-0  z-10 nav-color2"> */}
                                            <tr className='nav-color2 font-bold sticky top-0  z-10 text-[11px]'
                                            // style={{
                                            //     borderBottom: "2px solid shade1",
                                            //     // backgroundColor: "shade1"
                                            // }}
                                            >
                                                <th className="px-2 py-1 text-left">Route</th>
                                                <th className="px-2 py-1 text-left">Bookings</th>
                                                <th className="px-2 py-1 text-left">Total %</th>
                                            </tr>
                                            {/* </thead> */}


                                            <tbody className='text-[10px]'>
                                                {trainTableData.map((row, index) => (
                                                    <tr key={index}>
                                                        <td className="px-3 py-2">{row.route4}</td>
                                                        <td className="px-3 py-2">{row.bookings4}</td>
                                                        <td className="px-3 py-2">{row.percentage4}%</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: "250px" }}>
                                        No data found
                                    </p>
                                )}

                            </div>
                        </div>
                    </div>
                )}

                {loading ? ( // Display loader if loading state is true
                    <div className="theme loader custom-loader item-center justify-center">
                        <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                    </div>
                ) : (
                    <div className="grid grid lg:grid-cols-2 md:grid-cols-2  sm:grid-cols-2 justify-center">
                        {Admin_id && (
                            <div className="mb-5 flex items-center justify-center width-adjustment">
                                <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                    <h6 className="font-bold mt-2 text-xs text-center">
                                        {/* {inputValues.year && `Number of days between booking and actual check-in/Departure Date (FY ${inputValues.year}-${parseInt(inputValues.year) + 1})`} */}
                                        {inputValues.year && `Number of days between booking and actual check-in/Departure Date (FY ${getFinancialYearDisplay(inputValues.year)})`}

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
                                                colors: barChartColors,
                                            }}
                                            series={chartData3.series}
                                            type="bar"
                                            // width="auto"
                                            height="250"
                                        />
                                    )}
                                </div>
                            </div>
                        )}
                        {/* {Admin_id && (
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
                                            No data available
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}  */}

                        {Admin_id && (
                            <div className="mb-5 flex items-center justify-center width-adjustment">
                                <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                    <h6 className="font-bold mt-2 text-xs ml-2 pb-2">Assessment Wise Booking Amount</h6>

                                    {pieData7 && pieData7.series.length > 0 && pieData7.series.some((value) => value > 0) ? (
                                        <div style={{ maxHeight: "250px", overflowY: "auto" }} className="hide-scrollbar">
                                            <table className="min-w-full text-left border-collapse">
                                                <tr className='nav-color2 font-bold sticky top-0 z-10 text-[11px]'>
                                                    <th className="px-2 py-1 text-left">Assessment Code</th>
                                                    <th className="px-2 py-1 text-left">Booking Amount</th>
                                                    <th className="px-2 py-1 text-left">Total %</th>
                                                </tr>
                                                <tbody className='text-[10px]'>
                                                    {pieData7.options.labels.map((label, index) => (
                                                        <tr key={index}>
                                                            <td className="px-3 py-2">{label}</td>
                                                            <td className="px-3 py-2">{pieData7.series[index].toLocaleString()}</td>
                                                            <td className="px-3 py-2">
                                                                {(() => {
                                                                    const total = pieData7.series.reduce((sum, val) => sum + val, 0);
                                                                    const percentage = total > 0 ? ((pieData7.series[index] / total) * 100).toFixed(2) : "0.00";
                                                                    return `${percentage}%`;
                                                                })()}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: "250px" }}>
                                            No data available
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}
                {loading ? ( // Display loader if loading state is true
                    <div className="theme loader custom-loader item-center justify-center">
                        <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                    </div>
                ) : (
                    <div className="grid grid lg:grid-cols-3 md:grid-cols-3  sm:grid-cols-3 justify-center">
                        {/* {Admin_id && (
                            <div className="mb-5 flex items-center justify-center width-adjustment">
                                <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                    <h6 className="font-bold mt-2 text-xs ml-2">Assessment Wise Total Bus Booking Amount</h6>

                                    {(pieData8 && pieData8.series.length > 0) || !!pieData8 ? (
                                        <ReactApexChart
                                            key="pieData8"
                                            options={{ ...pieData8.options, chart: { ...pieData8.options.chart, type: 'pie' } }}
                                            series={pieData8.series}
                                            type="pie"
                                            height="250"
                                        />
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data available
                                        </p>
                                    )}
                                </div>
                            </div>
                        )} */}
                        {Admin_id && (
                            <div className="mb-5 flex items-center justify-center width-adjustment">
                                <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                    <h6 className="font-bold mt-2 text-xs ml-2 pb-2">Assessment Wise Total Bus Booking Amount</h6>

                                    {pieData8 && pieData8.series.length > 0 && pieData8.series.some(value => value > 0) ? (
                                        <div style={{ maxHeight: "250px", overflowY: "auto" }} className="hide-scrollbar">
                                            <table className="min-w-full text-left border-collapse">
                                                <tr className='nav-color2 font-bold sticky top-0 z-10 text-[11px]'>
                                                    <th className="px-2 py-1 text-left">Assessment Code</th>
                                                    <th className="px-2 py-1 text-left">Amount</th>
                                                    <th className="px-2 py-1 text-left">Total %</th>
                                                </tr>
                                                <tbody className='text-[10px]'>
                                                    {(() => {
                                                        // Data ko sort karne ke liye (highest to lowest)
                                                        const data = pieData8.options.labels.map((label, index) => ({
                                                            label,
                                                            value: pieData8.series[index],
                                                            index
                                                        }))
                                                            .filter(item => item.value > 0) // Sirf positive values
                                                            .sort((a, b) => b.value - a.value);

                                                        const total = data.reduce((sum, item) => sum + item.value, 0);

                                                        return data.map((item, idx) => (
                                                            <tr key={idx}>
                                                                <td className="px-3 py-2">{item.label}</td>
                                                                <td className="px-3 py-2">{item.value.toLocaleString()}</td>
                                                                <td className="px-3 py-2">
                                                                    {total > 0 ? ((item.value / total) * 100).toFixed(2) : "0.00"}%
                                                                </td>
                                                            </tr>
                                                        ));
                                                    })()}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data available
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                        {/* {Admin_id && (
                            <div className="mb-5 flex items-center justify-center width-adjustment">
                                <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                    <h6 className="font-bold mt-2 text-xs ml-2">Assessment Wise Total Train Booking Amount</h6>

                                    {!!pieData9 && pieData9.series.length > 0 ? (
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
                                            No data available
                                        </p>
                                    )}
                                </div>
                            </div>
                        )} */}
                        {Admin_id && (
                            <div className="mb-5 flex items-center justify-center width-adjustment">
                                <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                    <h6 className="font-bold mt-2 text-xs ml-2 pb-2">Assessment Wise Total Train Booking Amount</h6>

                                    {pieData9 && pieData9.series.length > 0 && pieData9.series.some(value => value > 0) ? (
                                        <div style={{ maxHeight: "250px", overflowY: "auto" }} className="hide-scrollbar">
                                            <table className="min-w-full text-left border-collapse">
                                                <tr className='nav-color2 font-bold sticky top-0 z-10 text-[11px]'>
                                                    <th className="px-2 py-1 text-left">Assessment Code</th>
                                                    <th className="px-2 py-1 text-left">Amount</th>
                                                    <th className="px-2 py-1 text-left">Total %</th>
                                                </tr>
                                                <tbody className='text-[10px]'>
                                                    {(() => {
                                                        // Data ko sort karne ke liye (highest to lowest)
                                                        const data = pieData9.options.labels.map((label, index) => ({
                                                            label,
                                                            value: pieData9.series[index],
                                                            index
                                                        }))
                                                            .filter(item => item.value > 0) // Sirf positive values
                                                            .sort((a, b) => b.value - a.value);

                                                        const total = data.reduce((sum, item) => sum + item.value, 0);

                                                        return data.map((item, idx) => (
                                                            <tr key={idx}>
                                                                <td className="px-3 py-2">{item.label}</td>
                                                                <td className="px-3 py-2">{item.value.toLocaleString()}</td>
                                                                <td className="px-3 py-2">
                                                                    {total > 0 ? ((item.value / total) * 100).toFixed(2) : "0.00"}%
                                                                </td>
                                                            </tr>
                                                        ));
                                                    })()}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data available
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                        {/* {Admin_id && (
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
                                            No data available
                                        </p>
                                    )}
                                </div>
                            </div>
                        )} */}
                        {Admin_id && (
                            <div className="mb-5 flex items-center justify-center width-adjustment">
                                <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                    <h6 className="font-bold mt-2 text-xs ml-2 pb-2">Assessment Wise Total Hotel Booking Amount</h6>

                                    {pieData10 && pieData10.series.length > 0 && pieData10.series.some(value => value > 0) ? (
                                        <div style={{ maxHeight: "250px", overflowY: "auto" }} className="hide-scrollbar">
                                            <table className="min-w-full text-left border-collapse">
                                                <tr className='nav-color2 font-bold sticky top-0 z-10 text-[11px]'>
                                                    <th className="px-2 py-1 text-left">Assessment Code</th>
                                                    <th className="px-2 py-1 text-left">Amount</th>
                                                    <th className="px-2 py-1 text-left">Total %</th>
                                                </tr>
                                                <tbody className='text-[10px]'>
                                                    {(() => {
                                                        // Data ko sort karne ke liye (highest to lowest)
                                                        const data = pieData10.options.labels.map((label, index) => ({
                                                            label,
                                                            value: pieData10.series[index],
                                                            index
                                                        }))
                                                            .filter(item => item.value > 0) // Sirf positive values
                                                            .sort((a, b) => b.value - a.value);

                                                        const total = data.reduce((sum, item) => sum + item.value, 0);

                                                        return data.map((item, idx) => (
                                                            <tr key={idx}>
                                                                <td className="px-3 py-2">{item.label}</td>
                                                                <td className="px-3 py-2">{item.value.toLocaleString()}</td>
                                                                <td className="px-3 py-2">
                                                                    {total > 0 ? ((item.value / total) * 100).toFixed(2) : "0.00"}%
                                                                </td>
                                                            </tr>
                                                        ));
                                                    })()}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data available
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* {loading ? ( // Display loader if loading state is true
            <div className="theme loader custom-loader item-center justify-center">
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
                                      
                                    </div>
                                </form>
                                <div className="button-center mt-5">
                                    <button type="button" className="btn btn-primary  mb-2 ml-2 mt-2 details-button"  onClick={() => handleActionsClick()}>
                                        Search
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>   */}
            </div>
        </div>
    );
};

export default dashborad;
