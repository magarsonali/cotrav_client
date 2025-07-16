import React, { useEffect, useState } from 'react';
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


const dashboard : React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Dashboard'));
    }, [dispatch]);
    const [loading, setLoading] = useState(true);
    const [card1, setCard1] = useState(['']);
    const [card2, setCard2] = useState(['']);
    const [card3, setCard3] = useState(['']);
    const [card4, setCard4] = useState(['']);
    const [card5, setCard5] = useState(['']);
    const [card6, setCard6] = useState(['']);
    const access_token = localStorage.getItem('approver2_access_token');
    const currentRole = localStorage.getItem('currentRole');
    const storedThemeColor=localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body["main color"]);
        document.documentElement.style.setProperty('--variable--body--text2',themeColor.Body["textColor2"]);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body["Hover-color"]);
        document.documentElement.style.setProperty('--variable--fontFamily',font_family);
        document.documentElement.style.setProperty('--variable--pie--shade1',themeColor.Pie_chart_color["shadeColor1"]);
        document.documentElement.style.setProperty('--variable--pie--shade2',themeColor.Pie_chart_color["shadeColor2"]);
        document.documentElement.style.setProperty('--variable--pie--shade3',themeColor.Pie_chart_color["shadeColor3"]);
        document.documentElement.style.setProperty('--variable--pie--shade4',themeColor.Pie_chart_color["shadeColor4"]);
        document.documentElement.style.setProperty('--variable--pie--shade5',themeColor.Pie_chart_color["shadeColor5"]);

      }
    const themecolor =getComputedStyle(document.documentElement).getPropertyValue('--variable--body--maincolor').trim();
    const shade1 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade1').trim();
    const shade2 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade2').trim();
    const shade3 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade3').trim();
    const shade4 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade4').trim();
    const shade5 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade5').trim();
    
    const admin_id = localStorage.getItem('approver2_admin_id')=='1';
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
                            formatter: function (val:any, opts:any) {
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

                const response = await fetch( `${API_BASE_URL}/approver2/Home`, {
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
                        colors:pieChartColors,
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
                            formatter: function (val:any, opts:any) {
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
                        labels:['taxi', ' Bus', 'Train', 'Hotel', 'Flight'],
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
                            formatter: function (val:any, opts:any) {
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
                const categories = ['Bucket 0', ' Bucket 1', 'Bucket 2', 'Bucket 3', 'Bucket 4'];;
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
                            formatter: function (val:any, opts:any) {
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

    return (
        <div>
           
            <div className="panel">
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
        <div className="loader custom-loader item-center justify-center">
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
                                </div>  )}
                            </div>
                        </div>
                        <div className=" flex items-center justify-center width-adjustment p-6">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h5 className="font-bold mt-2 text-sm text-center">Upcoming Booking </h5>
                                  
                        {loading ? ( // Display loader if loading state is true
            <div className="loader custom-loader item-center justify-center">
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
            <div className="loader custom-loader item-center justify-center">
                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
            </div>
        ) : (
                                <div className="mb-4">
                                    {pieData2 && pieData2.series.length > 0 && pieData2.series.some(value=> value>0)? (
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
                    {admin_id &&(
                     <div className="grid lg:grid-cols-2">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-sm text-center">Hotel Bookings</h6>
                                <div className="mb-5">
                                {HotelData && HotelData.series.length > 0 && HotelData.series.some(value => value>0)? (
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
