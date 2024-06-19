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

interface RowData {
    [key: string]: string;
    booking_id: string;
    city: string;
    operation_name: string;
    PRN: string;
    user_name: string;
}
const dashborad = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Dashborad'));
    }, [dispatch]);

    const [loading, setLoading] = useState(true); // State to track loading
    const access_token = localStorage.getItem("access_token");
    // const [year , setYear]= useState('');
    // const [month,setMonth]= useState('');
    // const [fromDate, setFromDate] = useState('');
    // const [toDate, setToDate] = useState('');

    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    useEffect(() => {
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setLoading(true); // Set loading state to true while fetching data

            if (access_token) {
                // If access_token exists, proceed with making the API call
                // / const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
            // const year = '2023';
            // const month = '5';
            // const from_date = '01/05/2023';
            // const to_date = '30/05/2023';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('month', month);
                // formData.append('year', year);
                // formData.append('from_date', from_date);
                // formData.append('to_date', to_date);
            
                const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

            setLoading(false); // Set loading state to false when data fetching is complete
        }
    } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };

    const[card, setCard]= useState(['']);
    useEffect(()=>{
        detailsData();
    },[]);
    const detailsData = async () => {
        try {
            if (access_token) {
                // If access_token exists, proceed with making the API call
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('month', month);
                // formData.append('year', year);
                // formData.append('from_date', from_date);
                // formData.append('to_date', to_date);
            
                const response = await fetch('https://corporate.taxivaxi.com/api/adminDashboard', {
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
// console.log(total);
            // console.log(data.response.TotalBookings);
            const total_amount =total.total_active_users;
            console.log(total_amount);
            setCard(total_amount);
        }
     } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const[card2, setCard2]= useState(['']);
    useEffect(()=>{
        detailsData2();
    },[]);
    const detailsData2 = async () => {
        try {
            if (access_token) {
                // If access_token exists, proceed with making the API call
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('month', month);
                // formData.append('year', year);
                // formData.append('from_date', from_date);
                // formData.append('to_date', to_date);
            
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
// console.log(total);
            // console.log(data.response.TotalBookings);
            const total_booking =total.total_bookings_count;
            console.log(total);
            setCard2(total_booking);
        } 
    }catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    
    const[card3, setCard3]= useState(['']);
    useEffect(()=>{
        detailsData3();
    },[]);
    const detailsData3 = async () => {
        try {
            if (access_token) {
                // If access_token exists, proceed with making the API call
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('month', month);
                // formData.append('year', year);
                // formData.append('from_date', from_date);
                // formData.append('to_date', to_date);
            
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
// console.log(total);
            // console.log(data.response.TotalBookings);
            const total_booking =total.uc_total_bookings_count;
            // console.log(total);
            setCard3(total_booking);
        } 
    }catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    const[card4, setCard4]= useState(['']);
    useEffect(()=>{
        detailsData4();
    },[]);
    const detailsData4 = async () => {
        try {
            if (access_token) {
                // If access_token exists, proceed with making the API call
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('month', month);
                // formData.append('year', year);
                // formData.append('from_date', from_date);
                // formData.append('to_date', to_date);
            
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
// console.log(total);
            // console.log(data.response.TotalBookings);
            const total_booking =total.pa_total_bookings_count;
            // console.log(total);
            setCard4(total_booking);
        } 
    }catch (error) {
            console.error('Error fetching data:', error);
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
    
    //Bar Graph 1 
    useEffect(() => {
        fetchData2();
    }, []);

    const fetchData2 = async () => {
        try {
            if (access_token) {
            // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
            const year = '2023';
            const month = '5';
            const from_date = '01/05/2023';
            const to_date = '30/05/2023';

            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('month', month);
            formData.append('year', year);
            formData.append('from_date', from_date);
            formData.append('to_date', to_date);

            const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
            const taxiVolume = data.response.MonthlyBookingDetails[0];
            const BusVolume = data.response.MonthlyBookingDetails[1];
            const TrainVolume = data.response.MonthlyBookingDetails[2];
            const HotelVolume = data.response.MonthlyBookingDetails[3];
            const FlightVolume = data.response.MonthlyBookingDetails[4];
            // console.log(data.response.MonthlyBookingDetails);

            const categories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

            const seriesData = [
                {
                    name: 'Taxi',
                    data: Object.values(taxiVolume).map((value: any) => parseInt(value)),
                    color: '#FFFF00',
                },
                {
                    name: 'Bus',
                    data: Object.values(BusVolume).map((value: any) => parseInt(value)),
                    color: '#008000',
                },
                {
                    name: 'Train',
                    data: Object.values(TrainVolume).map((value: any) => parseInt(value)),
                    color: '#00008B',
                },
                {
                    name: 'Hotel',
                    data: Object.values(HotelVolume).map((value: any) => parseInt(value)),
                    color: '#FFA500',
                },
                {
                    name: 'Flight',
                    data: Object.values(FlightVolume).map((value: any) => parseInt(value)),
                    color: '#87CEEB',
                },
            ];

            const chartData2 = {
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

            setChartData2(chartData2);
        }
    }catch (error) {
            console.error('Error fetching data:', error);
        }
    };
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

    useEffect(() => {
        fetchPieData();
    }, []);

    const fetchPieData = async () => {
        try {
            if (access_token) {
            // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
            const year = '2023';
            const month = '5';
            const from_date = '01/05/2023';
            const to_date = '30/05/2023';

            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('month', month);
            formData.append('year', year);
            formData.append('from_date', from_date);
            formData.append('to_date', to_date);

            const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
            const Booking = data.response.bookingAmount[0];
            // console.log(Booking);

            // Filter out the desired keys
            const filteredBooking = {
                busSubTotalAmount: Booking.busSubTotalAmount,
                flightSubTotalAmount: Booking.flightSubTotalAmount,
                hotelSubTotalAmount: Booking.hotelSubTotalAmount,
                trainSubTotalAmount: Booking.trainSubTotalAmount,
                taxiSubTotalAmount: Booking.taxiSubTotalAmount,
            };

            // const categories = Object.keys(filteredBooking);
            const values = Object.values(filteredBooking).map((value: any) => parseInt(value));

            const pieData = {
                options: {
                    chart: {
                        height: 350, // Add the height property
                        type: 'pie',
                    },
                    labels: ['Bus', 'Flight', 'Hotel', 'Train', 'Taxi'],
                    colors: ['#7a9fd3', '#1578CF', '#77C2FE', '#249CFF', '#0A579E'],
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
                series: values,
            };

            setPieData(pieData);
        }} catch (error) {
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
    //Bar Graph2 (Night Room)
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if (access_token) {
                // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
                const year = '2023';
                const month = '5';
                const from_date = '01/05/2023';
                const to_date = '30/05/2023';
    
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('month', month);
                formData.append('year', year);
                formData.append('from_date', from_date);
                formData.append('to_date', to_date);
    
                const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
                const monthly = data.response.MonthlyBookingDetails[5];
                // console.log(monthly);
                // console.log(data.response.MonthlyBookingDetails);
    
                const categories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
                const seriesData = [
                    {
                        name: 'Room Night',
                        data: Object.values(monthly).map((value: any) => parseInt(value)),
                        color: '#FFFF00',
                    }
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
                };
    
                setChartData(chartData);
            }
        }catch (error) {
                console.error('Error fetching data:', error);
            }
        };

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

useEffect(() => {
    fetchPieData2();
}, []);

const fetchPieData2 = async () => {
    try {
        if (access_token) {
            // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
            const year = '2023';
            const month = '5';
            const from_date = '01/05/2023';
            const to_date = '30/05/2023';

            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('month', month);
            formData.append('year', year);
            formData.append('from_date', from_date);
            formData.append('to_date', to_date);

            const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
        const stateRoutes: { state_name: string; hotel_booking_count: string; }[] = data.response.stateRoutes;

        const categories = stateRoutes.map((item) => item.state_name);
        const values = stateRoutes.map((item) => parseInt(item.hotel_booking_count));

        const pieData2 = {
            options: {
                chart: {
                    height: 350, // Add the height property
                    type: 'pie',
                },
                labels: categories,
                colors: ['#7a9fd3', '#1578CF', '#77C2FE', '#249CFF', '#0A579E',"#97A1D9", "#6978C9", "#4A5596", "#2C3365","#62BEB6", "#0B9A8D","#323B81"],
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
            series: values,
        };

        setPieData2(pieData2);
    }} catch (error) {
        console.error('Error fetching data:', error);
    }
};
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


useEffect(() => {
    fetchPieData3();
}, []);

const fetchPieData3 = async () => {
     try {
            if (access_token) {
            // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
            const year = '2023';
            const month = '5';
            const from_date = '01/05/2023';
            const to_date = '30/05/2023';

            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('month', month);
            formData.append('year', year);
            formData.append('from_date', from_date);
            formData.append('to_date', to_date);

            const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
        const stateRoutes: { state_name: string; taxi_booking_count: string; }[] = data.response.stateTaxiRoutes;

        const categories = stateRoutes.map((item) => item.state_name);
        const values = stateRoutes.map((item) => parseInt(item.taxi_booking_count));

        const pieData3 = {
            options: {
                chart: {
                    height: 350, // Add the height property
                    type: 'pie',
                },
                labels: categories,
                colors: ["#4A5596", "#2C3365","#62BEB6", "#0B9A8D","#323B81", '#249CFF','#7a9fd3', '#1578CF', '#77C2FE', '#0A579E',"#97A1D9", "#6978C9", ],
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
            series: values,
        };

        setPieData3(pieData3);
    } 
}catch (error) {
        console.error('Error fetching data:', error);
    }
};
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

useEffect(() => {
    fetchPieData4();
}, []);

const fetchPieData4 = async () => {
    try {
        if (access_token) {
        // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
        const year = '2023';
        const month = '5';
        const from_date = '01/05/2023';
        const to_date = '30/05/2023';

        const formData = new URLSearchParams();
        formData.append('access_token', access_token);
        formData.append('month', month);
        formData.append('year', year);
        formData.append('from_date', from_date);
        formData.append('to_date', to_date);

        const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
        // console.log(data)
        const FlightRoutes: { from_flight_route: string; TO_flight_route: string; routeBookings:string; }[] = data.response.flightRoutes[0];

        // Extract flight routes and bookings
        const categories = FlightRoutes.map((item) => `${item.from_flight_route} - ${item.TO_flight_route}`);
        const values = FlightRoutes.map((item) => parseInt(item.routeBookings));

        const pieData4 = {
            options: {
                chart: {
                    height: 400, // Add the height property
                    type: 'pie',
                },
                labels: categories,
                colors: ['#249CFF',"#62BEB6","#4A5596", "#2C3365", "#0B9A8D","#97A1D9","#323B81",'#7a9fd3', '#1578CF', '#77C2FE', '#0A579E', "#6978C9", ],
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
            series: values,
        };

        setPieData4(pieData4);
    } 
}catch (error) {
        console.error('Error fetching data:', error);
    }
};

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

useEffect(() => {
    fetchPieData5();
}, []);

const fetchPieData5 = async () => {
    try {
        if (access_token) {
        // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
        const year = '2023';
        const month = '5';
        const from_date = '01/05/2023';
        const to_date = '30/05/2023';

        const formData = new URLSearchParams();
        formData.append('access_token', access_token);
        formData.append('month', month);
        formData.append('year', year);
        formData.append('from_date', from_date);
        formData.append('to_date', to_date);

        const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
                        const BusRoutes :{bus_pickup: string; bus_drop: string; routeBusBookings :string; }[]= data.response.busRoutes;
                        // console.log(Booking);
            
                        const categories = BusRoutes.map((item) => `${item.bus_pickup} - ${item.bus_drop}`);
                        const values = BusRoutes.map((item) => parseInt(item.routeBusBookings));
        const pieData5 = {
            options: {
                chart: {
                    height: 400, // Add the height property
                    type: 'pie',
                },
                labels: categories,
                colors: ['#249CFF',"#62BEB6","#4A5596", "#2C3365", "#0B9A8D","#97A1D9","#323B81",'#7a9fd3', '#1578CF', '#77C2FE', '#0A579E', "#6978C9", ],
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
            series: values,
        };

        setPieData5(pieData5);
    } 
}catch (error) {
        console.error('Error fetching data:', error);
    }
};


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

    useEffect(() => {
        fetchPieData6();
    }, []);

    const fetchPieData6 = async () => {
        try {
            if (access_token) {
            // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
            const year = '2023';
            const month = '5';
            const from_date = '01/05/2023';
            const to_date = '30/05/2023';

            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('month', month);
            formData.append('year', year);
            formData.append('from_date', from_date);
            formData.append('to_date', to_date);

            const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
            const Booking = data.response.trainRoutes;
            // console.log(Booking);
            const TrainRoutes: {train_from_city: string; train_to_city: string; routeTrainBookings :string; }[] = data.response.trainRoutes;

            const categories =TrainRoutes.map((item) => `${item.train_from_city} - ${item.train_to_city}`);
            const values = TrainRoutes.map((item) => parseInt(item.routeTrainBookings));


            const pieData6 = {
                options: {
                    chart: {
                        height: 350, // Add the height property
                        type: 'pie',
                    },
                    labels: categories,
                    colors: ['#249CFF',"#62BEB6","#4A5596", "#2C3365", "#0B9A8D","#97A1D9","#323B81",'#7a9fd3', '#1578CF', '#77C2FE', '#0A579E', "#6978C9", ],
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
                series: values,
            };

            setPieData6(pieData6);
        } 
    }catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    
    //Bar grpah3 ( days between booking)
    const [chartData3, setChartData3] = useState<{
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
    //Bar Graph
    useEffect(() => {
        fetchData3();
    }, []);

    const fetchData3 = async () => {
        try {
            if (access_token) {
            // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
            const year = '2023';
            const month = '5';
            const from_date = '01/05/2023';
            const to_date = '30/05/2023';

            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('month', month);
            formData.append('year', year);
            formData.append('from_date', from_date);
            formData.append('to_date', to_date);

            const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
            const taxiDays = data.response.MonthlyBookingDetails[6];
            const BusDays = data.response.MonthlyBookingDetails[7];
            const TrainDays = data.response.MonthlyBookingDetails[8];
            const HotelDays = data.response.MonthlyBookingDetails[9];
            const FlightDays = data.response.MonthlyBookingDetails[10];
            // console.log(data.response.MonthlyBookingDetails);

            const categories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

            const seriesData = [
                {
                    name: 'Taxi',
                    data: Object.values(taxiDays).map((value: any) => parseInt(value)),
                    color: '#FFFF00',
                },
                {
                    name: 'Bus',
                    data: Object.values(BusDays).map((value: any) => parseInt(value)),
                    color: '#008000',
                },
                {
                    name: 'Train',
                    data: Object.values(TrainDays).map((value: any) => parseInt(value)),
                    color: '#00008B',
                },
                {
                    name: 'Hotel',
                    data: Object.values(HotelDays).map((value: any) => parseInt(value)),
                    color: '#FFA500',
                },
                {
                    name: 'Flight',
                    data: Object.values(FlightDays).map((value: any) => parseInt(value)),
                    color: '#87CEEB',
                },
            ];

            const chartData3 = {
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

            setChartData3(chartData3);
        }
     } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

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

useEffect(() => {
    fetchPieData7();
}, []);

const fetchPieData7 = async () => {
    try {
        if (access_token) {
        // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
        const year = '2023';
        const month = '5';
        const from_date = '01/05/2023';
        const to_date = '30/05/2023';

        const formData = new URLSearchParams();
        formData.append('access_token', access_token);
        formData.append('month', month);
        formData.append('year', year);
        formData.append('from_date', from_date);
        formData.append('to_date', to_date);

        const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
        // const Booking = data.response.totalAssBookingAmount;
        const stateRoutes: { assessment_code: string; total_ass_bookings_amount: string; }[] = data.response.totalAssBookingAmount;

        const categories = stateRoutes.map((item) => item.assessment_code);
        const values = stateRoutes.map((item) => parseInt(item.total_ass_bookings_amount));

        const pieData7 = {
            options: {
                chart: {
                    height: 350, // Add the height property
                    type: 'pie',
                },
                labels: categories,
                colors: ['#7a9fd3', '#1578CF', '#77C2FE', '#249CFF', '#0A579E',"#97A1D9", "#6978C9", "#4A5596", "#2C3365","#62BEB6", "#0B9A8D","#323B81"],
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
            series: values,
        };
        setPieData7(pieData7);
    } 
}catch (error) {
        console.error('Error fetching data:', error);
    }
};
    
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

useEffect(() => {
    fetchPieData8();
}, []);

const fetchPieData8 = async () => {
    try {
        if (access_token) {
        // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
        const year = '2023';
        const month = '5';
        const from_date = '01/05/2023';
        const to_date = '30/05/2023';

        const formData = new URLSearchParams();
        formData.append('access_token', access_token);
        formData.append('month', month);
        formData.append('year', year);
        formData.append('from_date', from_date);
        formData.append('to_date', to_date);

        const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formData.toString(),
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();0
        // console.log(data.response);
        // const Booking = data.response.busAssBookingAmount;

        // console.log(Booking);

        const stateRoutes: { assessment_code: string; total_bus_ass_bookings_amount: string; }[] = data.response.busAssBookingAmount;

        const categories = stateRoutes.map((item) => item.assessment_code);
        const values = stateRoutes.map((item) => parseInt(item.total_bus_ass_bookings_amount));

        const pieData8 = {
            options: {
                chart: {
                    height: 350, // Add the height property
                    type: 'pie',
                },
                labels: categories,
                colors: ['#7a9fd3', '#1578CF', '#77C2FE', '#249CFF', '#0A579E',"#97A1D9", "#6978C9", "#4A5596", "#2C3365","#62BEB6", "#0B9A8D","#323B81"],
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
            series: values,
        };
        
        setPieData8(pieData8);
    } 
}catch (error) {
        console.error('Error fetching data:', error);
    }
};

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

useEffect(() => {
    fetchPieData9();
}, []);

const fetchPieData9 = async () => {
    try {
        if (access_token) {
        // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
        const year = '2023';
        const month = '5';
        const from_date = '01/05/2023';
        const to_date = '30/05/2023';

        const formData = new URLSearchParams();
        formData.append('access_token', access_token);
        formData.append('month', month);
        formData.append('year', year);
        formData.append('from_date', from_date);
        formData.append('to_date', to_date);

        const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
        // const Booking = data.response.trainAssBookingAmount;

        // console.log(Booking);

        const stateRoutes: { assessment_code: string; total_train_ass_bookings_amount: string; }[] = data.response.total_train_ass_bookings_amount;

        const categories = stateRoutes.map((item) => item.assessment_code);
        const values = stateRoutes.map((item) => parseInt(item.total_train_ass_bookings_amount));

        const pieData9 = {
            options: {
                chart: {
                    height: 350, // Add the height property
                    type: 'pie',
                },
                labels: categories,
                colors: ['#7a9fd3', '#1578CF', '#77C2FE', '#249CFF', '#0A579E',"#97A1D9", "#6978C9", "#4A5596", "#2C3365","#62BEB6", "#0B9A8D","#323B81"],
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
            series: values,
        };
        setPieData9(pieData9);
    } 
}catch (error) {
        console.error('Error fetching data:', error);
    }
};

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
    fetchPieData10();
}, []);

const fetchPieData10 = async () => {
    try {
        if (access_token) {
        // const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
        const year = '2023';
        const month = '5';
        const from_date = '01/05/2023';
        const to_date = '30/05/2023';

        const formData = new URLSearchParams();
        formData.append('access_token', access_token);
        formData.append('month', month);
        formData.append('year', year);
        formData.append('from_date', from_date);
        formData.append('to_date', to_date);

        const response = await fetch(`${API_BASE_URL}/analytics/getBussinessAdminBookingAnalyticsDetails`, {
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
        // const Booking = data.response.hotelAssBookingAmount;

        // console.log(Booking);

        const stateRoutes: {assessment_code: string; total_hotel_ass_bookings_amount: string; }[] = data.response.hotelAssBookingAmount;

        const categories = stateRoutes.map((item) => item.assessment_code);
        const values = stateRoutes.map((item) => parseInt(item.total_hotel_ass_bookings_amount));

        const pieData10 = {
            options: {
                chart: {
                    height: 350, // Add the height property
                    type: 'pie',
                },
                labels: categories,
                colors: ['#7a9fd3', '#1578CF', '#77C2FE', '#249CFF', '#0A579E',"#97A1D9", "#6978C9", "#4A5596", "#2C3365","#62BEB6", "#0B9A8D","#323B81"],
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
            series: values,
        };

        setPieData10(pieData10);
    } 
}catch (error) {
        console.error('Error fetching data:', error);
    }
};
    
   
    
    
    
    
    // const handleClick = (rowData: RowData) => {
    //     // Navigate to home page with data
    //     navigate(`/admin/taxi-bookings/TaxiSearch${rowData.id}`, { state: { rowData } });
    // };

    // const handleActionClick = (rowData: RowData) => {
    //     // Navigate to home page with data
    //     navigate(`/admin/taxi-bookings/active-assigned/view/${rowData.id}`, { state: { rowData } });
    // };
    
        const [rowData, setRowData] = useState<RowData[]>([]);
    
        const handleOnClick = () => {
            if (rowData) {
                // Navigate to home page with data
                navigate(`/admin/taxi/SearchTaxi`, { state: { rowData } });
            }
        };
    
        const handleONNClick = () => {
            if (rowData) {
                // Navigate to home page with data
                navigate(`/admin/bus/SearchBus`, { state: { rowData } });
            }
        };
        const handleClick = () => {
            if (rowData) {
                // Navigate to home page with data
                navigate(`/admin/train/SearchTrain`, { state: { rowData } });
            }
        };
        const handleActionClick = () => {
            if (rowData) {
                // Navigate to home page with data
                navigate(`/admin/hotel/SearchHotel`, { state: { rowData } });
            }
        };
        const handleActionsClick = () => {
            if (rowData) {
                // Navigate to home page with data
                navigate(`/admin/flight/SearchFlight`, { state: { rowData } });
            }
        };

    return (
        <div>
            {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                <div className="panel">
                    <div className="grid grid lg:grid-cols-4">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none p-5">
                                <div className="flex justify-between mb-5">
                                <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center"><IconUser className=' shrink-0'/>Total Active Users</h6>
                                 <span className='text-lg'>{card}</span>
                                </div>
                                
                            </div>
                            
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none p-5">
                                <div className="flex justify-between mb-5">
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center"><IconClock className='shrink-0'/>Total Bookings Done</h6>
                                    <span className='text-lg'>{card2}</span>
                                </div>
                                
                            </div>
                            
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none p-5">
                                <div className="flex justify-between mb-5">
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center"><IconUser className='shrink-0'/> Upcoming Trips</h6>
                                    <span className='text-lg'>{card3}</span>
                                </div>
                            </div>
                            
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none p-5">
                                <div className="flex justify-between mb-5">
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center"><IconUser className='shrink-0'/>Bookings - Pending</h6>
                                    <span className='text-lg'>{card4}</span>
                                </div>
                            </div>
                            
                        </div>
                    </div>

                    <div>
                        <h5 className="text-lg text-center mb-2">Booking Analytics (FY 2023-2024)</h5>
                        {/* <span className="badge bg-primary/10 text-primary py-1.5 dark:bg-primary dark:text-white">IN PROGRESS</span> */}
                    </div>

                    <div className="grid grid lg:grid-cols-2">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">Monthwise Data Of Invoice Volume Fy(2023-2024)</h6>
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
                                        }}
                                        series={chartData2.series}
                                        type="bar"
                                        // width="auto"
                                        height="350"
                                    />
                                )}
                            </div>
                        </div>

                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">Breakup Of Booking Amount</h6>
                                {/* <ReactApexChart series={pieChart.series} options={pieChart.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={350} /> */}
                                {pieData && pieData.series.length > 0 ? (
                                    <ReactApexChart options={{ ...pieData.options, chart: { ...pieData.options.chart, type: 'pie' } }} series={pieData.series} type="pie" height="350" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '350px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="grid grid lg:grid-cols-3">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">Number of Room Nights Per Month(FY 2023-2024)</h6>
                                {/* <ReactApexChart options={chartData.options} series={chartData.series} type="bar" width="500" ></ReactApexChart> */}
                                {chartData && (
                                    <ReactApexChart
                                        options={{
                                            chart: {
                                                type: 'bar', // Set the chart type to 'bar'
                                            },
                                            xaxis: {
                                                categories: chartData.options.xaxis.categories,
                                            },
                                        }}
                                        series={chartData.series}
                                        type="bar"
                                        // width="auto"
                                        height="350"
                                    />
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">State-Wise Hotel Booking</h6>
                                {/* <ReactApexChart series={pieChart2.series} options={pieChart2.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={350} /> */}
                                {pieData2 && pieData2.series.length > 0 ? (
                                    <ReactApexChart options={{ ...pieData2.options, chart: { ...pieData2.options.chart, type: 'pie' } }} series={pieData2.series} type="pie" height="350" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '350px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">State-Wise Taxi Booking</h6>
                                {/* <ReactApexChart series={pieChart2.series} options={pieChart2.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={350} /> */}
                                {pieData3 && pieData3.series.length > 0 ? (
                                    <ReactApexChart options={{ ...pieData3.options, chart: { ...pieData3.options.chart, type: 'pie' } }} series={pieData3.series} type="pie" height="350" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '350px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="grid grid lg:grid-cols-3">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2">Route-Wise Flight Booking</h6>
                                {/* <ReactApexChart series={pieChart3.series} options={pieChart3.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={300} /> */}
                                {pieData4 && pieData4.series.length > 0 ? (
                                    <ReactApexChart options={{ ...pieData4.options, chart: { ...pieData4.options.chart, type: 'pie' } }} series={pieData4.series} type="pie" height="350" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '350px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2">Route-Wise Bus Booking</h6>
                                {/* <ReactApexChart series={pieChart4.series} options={pieChart4.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={300} /> */}
                                {pieData5 && pieData5.series.length > 0 ? (
                                    <ReactApexChart options={{ ...pieData5.options, chart: { ...pieData5.options.chart, type: 'pie' } }} series={pieData5.series} type="pie" height="350" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '350px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2 ">Route-Wise Train Booking</h6>
                                {/* <ReactApexChart series={pieChart5.series} options={pieChart5.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={300} /> */}

                                {pieData6 && pieData6.series.length > 0 ? (
                                    <ReactApexChart options={{ ...pieData6.options, chart: { ...pieData6.options.chart, type: 'pie' } }} series={pieData6.series} type="pie" height="350" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '350px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="grid grid lg:grid-cols-2">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">Number of days between booking and actual check-in/Departure Date (FY 2023-2024)</h6>
                                {/* <ReactApexChart series={columnChart2.series} options={columnChart2.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="bar" height={300} /> */}
                                {chartData3 && (
                                    <ReactApexChart
                                        options={{
                                            chart: {
                                                type: 'bar', // Set the chart type to 'bar'
                                            },
                                            xaxis: {
                                                categories: chartData3.options.xaxis.categories,
                                            },
                                        }}
                                        series={chartData3.series}
                                        type="bar"
                                        // width="auto"
                                        height="350"
                                    />
                                )}
                            </div>
                        </div>

                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">Assessment Wise Booking Amount</h6>
                                {/* <ReactApexChart series={pieChart6.series} options={pieChart6.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={350} /> */}
                                {pieData7 && pieData7.series.length > 0 ? (
                                    <ReactApexChart options={{ ...pieData7.options, chart: { ...pieData7.options.chart, type: 'pie' } }} series={pieData7.series} type="pie" height="350" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '350px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="grid grid lg:grid-cols-3">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2">Assessment Wise Total Bus Booking Amount</h6>
                                {/* <ReactApexChart series={pieChart7.series} options={pieChart7.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={300} /> */}
                                {pieData8 && pieData8.series.length > 0 ? (
                                    <ReactApexChart options={{ ...pieData8.options, chart: { ...pieData8.options.chart, type: 'pie' } }} series={pieData8.series} type="pie" height="350" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '350px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2">Assessment Wise Total Train Booking Amount</h6>
                                {/* <ReactApexChart series={pieChart8.series} options={pieChart8.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={300} /> */}
                                {/* <p className="text-center get-text-middle" >No Data Found</p> */}
                                {pieData9 && pieData9.series.length > 0 ? (
                                    <ReactApexChart
                                        options={{ ...pieData9.options, chart: { ...pieData9.options.chart, type: 'pie' } }}
                                        series={pieData9.series}
                                        type="pie"
                                        // width="auto"
                                        height="350"
                                    />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '350px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2">Assesment wise Total Hotel Booking Amount</h6>
                                {/* <ReactApexChart series={pieChart9.series} options={pieChart9.options} className="rounded-lg bg-white dark:bg-black overflow-hidden" type="pie" height={300} /> */}
                                {pieData10 && pieData10.series.length > 0 ? (
                                    <ReactApexChart
                                        options={{ ...pieData10.options, chart: { ...pieData10.options.chart, type: 'pie' } }}
                                        series={pieData10.series}
                                        type="pie"
                                        // width="100"
                                        height="350"
                                    />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '350px' }}>
                                        No data found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="grid grid lg:grid-cols-3">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2 mb-5 text-center">Search Taxi Booking</h6>
                                <form className="space-y-5 ml-2 item-center">
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Booking ID
                                        </label>
                                        <input id="horizontalEmail" type="text" placeholder="Booking Id " className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Pickup Location
                                        </label>
                                        <input id="horizontalPassword" type="text" placeholder="pickup location" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Pickup Date
                                        </label>
                                        <input id="horizontalPassword" type="date" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            SPOC Name
                                        </label>
                                        <select id="ctnSelect1" className="form-select text-white-dark" required>
                                            <option>Select Spoc</option>
                                            <option>DEMO SPOC</option>
                                        </select>
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Operation Name
                                        </label>
                                        <input id="horizontalPassword" type="text" placeholder="Operation Name" className="form-input text-white-dark" />
                                    </div>
                                </form>
                                <div className='button-center mt-5'>
                                <button type="button" className="btn btn-primary  mb-2 ml-2 mt-2" onClick={() => handleOnClick()}>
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
                                        <input id="horizontalEmail" type="text" placeholder="Booking Id " className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            PRN NO
                                        </label>
                                        <input id="horizontalPassword" type="text" placeholder="PRN" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            City
                                        </label>
                                        <input id="horizontalPassword" type="text" placeholder="City Name" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Journey Date
                                        </label>
                                        <input id="horizontalPassword" type="date" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            SPOC Name
                                        </label>
                                        <select id="ctnSelect1" className="form-select text-white-dark" required>
                                            <option>Select Spoc</option>
                                            <option>DEMO SPOC</option>
                                        </select>
                                    </div>
                                </form>
                                <div className='button-center  mt-5'>
                                <button type="button" className="btn btn-primary  mb-2 ml-2 mt-2" onClick={() => handleONNClick()}>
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
                                        <input id="horizontalEmail" type="text" placeholder="Booking Id " className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            PRN No
                                        </label>
                                        <input id="horizontalPassword" type="text" placeholder="PRN" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            City
                                        </label>
                                        <input id="horizontalPassword" type="text" placeholder="City Name" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Journey Date
                                        </label>
                                        <input id="horizontalPassword" type="date" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            SPOC Name
                                        </label>
                                        <select id="ctnSelect1" className="form-select text-white-dark" required>
                                            <option>Select Spoc</option>
                                            <option>DEMO SPOC</option>
                                        </select>
                                    </div>
                                </form>
                                <div className='button-center  mt-5'>
                                <button type="button" className="btn btn-primary  mb-2 ml-2 mt-2" onClick={() => handleClick()} >
                                    Search
                                </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid lg:grid-cols-3">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2 mb-5 text-center">Search Hotel Booking</h6>
                                <form className="space-y-5 ml-2 item-center">
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Booking ID
                                        </label>
                                        <input id="horizontalEmail" type="text" placeholder="Booking Id " className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            PRN No
                                        </label>
                                        <input id="horizontalPassword" type="text" placeholder="PRN" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            City
                                        </label>
                                        <input id="horizontalPassword" type="text" placeholder="City Name" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Journey Date
                                        </label>
                                        <input id="horizontalPassword" type="date" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            SPOC Name
                                        </label>
                                        <select id="ctnSelect1" className="form-select text-white-dark" required>
                                            <option>Select Spoc</option>
                                            <option>DEMO SPOC</option>
                                        </select>
                                    </div>
                                </form>
                                <div className='button-center  mt-5'>
                                <button type="button" className="btn btn-primary  mb-2 ml-2 mt-2" onClick={() => handleActionClick()} >
                                    Search
                                </button>
                                </div>
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs ml-2 mb-5 text-center">Search Flight Booking</h6>
                                <form className="space-y-5 ml-2 item-center">
                                    <div className="flex sm:flex-row flex-col get-text-middle">
                                        <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Booking ID
                                        </label>
                                        <input id="horizontalEmail" type="text" placeholder="Booking Id " className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col get-text-middle">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            PRN No
                                        </label>
                                        <input id="horizontalPassword" type="text" placeholder="PRN" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col get-text-middle">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            City
                                        </label>
                                        <input id="horizontalPassword" type="text" placeholder="City Name" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col get-text-middle">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Journey Date
                                        </label>
                                        <input id="horizontalPassword" type="date" className="form-input text-white-dark" />
                                    </div>
                                    <div className="flex sm:flex-row flex-col get-text-middle">
                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            SPOC Name
                                        </label>
                                        <select id="ctnSelect1" className="form-select text-white-dark" required>
                                            <option>Select Spoc</option>
                                            <option>DEMO SPOC</option>
                                        </select>
                                    </div>
                                </form>
                                <div className='button-center mt-5'>
                                <button type="button" className="btn btn-primary  mb-2 ml-2 mt-2"  onClick={() => handleActionsClick()}>
                                    Search
                                </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
             )}
        </div>
    );
};


export default dashborad;
