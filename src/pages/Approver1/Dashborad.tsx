import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import ReactApexChart from 'react-apexcharts';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../API';
import IconLoader from '../../components/Icon/IconLoader';
import useAuth from '../UseAuth';
import { setPageTitle } from '../../store/themeConfigSlice';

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
    
    const access_token = localStorage.getItem('approver1_access_token');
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

//Pie Pending Invoice 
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
                height: 250,
                type: 'pie', // Use pie chart type
            },
            labels: [],
        },
        series: [],
    });

    useEffect(() => {
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setLoading(true); // Set loading state to true while fetching data

            if (access_token) {
                // If access_token exists, proceed with making the API call
                // const access_token = '0db0cc83b9f5e681cf886c7988af1cb2';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // console.log(access_token);
                const response = await fetch(`${API_BASE_URL}/authoneHome`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
             
                const total = data.response.TotalBookings;
                
//Cards
                //pending taxi
                const totalbooking = total.total_active_users;
               
                setCard1(totalbooking);
                // pendingbus
                const pending_booking = total.total_bookings_count;
                
                setCard2(pending_booking);
                //pendingtrain
                const pending_train = total.uc_total_bookings_count;
      
                setCard3(pending_train);
                //pendingflight
                const pending_flight = total.pa_total_bookings_count;
              
                setCard4(pending_flight);
                //pendingHotel
                const pending_hotel = total.pi_total_bookings_count;
           
                setCard5(pending_hotel);
                //pendingtotal
                let pendingTotal = total.total_invoice_amount;

        // Convert to number if it's a string and format to 2 decimal places
        if (typeof pendingTotal === 'string') {
          pendingTotal = parseFloat(pendingTotal);
        }
        const formattedPendingTotal = pendingTotal.toFixed(2);

        setCard6(formattedPendingTotal);


//Pie TotalBookings 
                const PieBooking = data.response.TotalBookings;
                                

                // Filter out the desired keys
                const filteredBooking = {
                    busbooking: PieBooking.taxi_bookings_count,
                    flightbooking: PieBooking.bus_bookings_count,
                    hotelbooking: PieBooking.train_bookings_count,
                    trainbooking: PieBooking.hotel_bookings_count,
                    taxibooking: PieBooking.flight_bookings_count,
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

//Pie Upcoming Booking

            const Pie2Booking = data.response.TotalBookings;
            //console.log(Booking);

            // Filter out the desired keys
            const filteredBooking2 = {
                busbooking: Pie2Booking.uc_taxi_bookings_count,
                flightbooking: Pie2Booking.uc_bus_bookings_count,
                hotelbooking: Pie2Booking.uc_train_bookings_count,
                trainbooking: Pie2Booking.uc_hotel_bookings_count,
                taxibooking: Pie2Booking.uc_flight_bookings_count,
            };

            // const categories = Object.keys(filteredBooking);
            const values2 = Object.values(filteredBooking2).map((value: any) => parseInt(value));

            const pieData1 = {
                options: {
                    chart: {
                        height: 250, // Add the height property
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
                series: values2,
            };

            setPieData1(pieData1);

//Pie Pending Invoice 
const Pie3Booking = data.response.TotalBookings;
//console.log(Booking);

// Filter out the desired keys
const filteredBooking3 = {
    busbooking: Pie3Booking.pi_taxi_bookings_count,
    flightbooking: Pie3Booking.pi_bus_bookings_count,
    hotelbooking: Pie3Booking.pi_train_bookings_count,
    trainbooking: Pie3Booking.pi_hotel_bookings_count,
    taxibooking: Pie3Booking.pi_flight_bookings_count,
};

// const categories = Object.keys(filteredBooking);
const values3 = Object.values(filteredBooking3).map((value: any) => parseInt(value));

const pieData2 = {
    options: {
        chart: {
            height: 250, // Add the height property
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
    series: values3,
};

setPieData2(pieData2);            
                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };
   


    return (
        <div>
            
                <div className="panel">
                    <div className="grid grid lg:grid-cols-6 w-auto justify-center ">
                        <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                                <div className="flex justify-between mb-5 ">
                                    <div className="cards cards-1 line-height ">
                                        {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                        <span className="text-lg justify-center flex line-height font-bold color-text">{card1}</span>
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
                                        <span className="text-lg justify-center flex line-height font-bold color-text">{card2}</span>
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
                                        <span className="text-lg justify-center flex line-height font-bold color-text">{card3}</span>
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
                                        <span className="text-lg justify-center flex line-height font-bold color-text">{card4}</span>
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
                                        <span className="text-lg justify-center flex line-height font-bold color-text">{card5}</span>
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
                                        <span className="text-lg justify-center flex line-height font-bold color-text">{card6}</span>
                                        <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center justify-center">Total Invoice Amount </h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="py-3">
                        
                    <div className="grid lg:grid-cols-3 w-auto">
                        
                        <div className=" flex items-center justify-center width-adjustment p-6">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h5 className="font-bold mt-2 text-sm text-center">Total Booking Done</h5>
                                {loading ? ( // Display loader if loading state is true
            <div className="loader custom-loader item-center justify-center">
                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
            </div>
        ) : (
                                <div className="mb-5">
                                    {pieData && pieData.series.length > 0 && pieData.series.some(value => value>0) ? (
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
                                    {pieData1 && pieData1.series.length > 0 && pieData1.series.some(value => value>0) ? (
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
                                    {pieData2 && pieData2.series.length > 0 && pieData2.series.some(value => value>0) ? (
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
                    </div>
                </div>
            
        </div>
    );
};

export default dashboard;
