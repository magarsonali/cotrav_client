import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPageTitle } from '../../store/themeConfigSlice';
import CodeHighlight from '../../components/Highlight';
import IconCode from '../../components/Icon/IconCode';
import IconDroplet from '../../components/Icon/IconDroplet';
import { useNavigate } from 'react-router-dom';
import { IRootState } from '../../store';
import IconUser from '../../components/Icon/IconUser';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBusSimple, faCab, faHotel, faPaperclip, faPerson, faPlaneDeparture, faTaxi, faTrainSubway, faUser, faUsers } from '@fortawesome/free-solid-svg-icons';
import ReactApexChart from 'react-apexcharts';
import { colors } from 'react-select/dist/declarations/src/theme';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';
import useAuth from '../UseAuth';

const dashboard : React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Dashborad'));
    }, [dispatch]);

    const [loading, setLoading] = useState(true); // State to track loading
    const access_token = sessionStorage.getItem("employee_access_token");
    const[card, setCard]= useState(['']);
    const[card1, setCard1]= useState(['']);
    const[card3, setCard3]= useState(['']);
    const[card4, setCard4]= useState(['']);
    const[card5, setCard5]= useState(['']);
    const[card6, setCard6]= useState(['']);
    const[taxi, settaxi]= useState(['']);
    const[bus, setbus]= useState(['']);
    const[train, settrain]= useState(['']);
    const[flight, setflight]= useState(['']);
    const[hotel, sethotel]= useState(['']);
    const[total, settotal]= useState(['']);
    
    const[total_taxi, settotal_taxi]= useState(['']);
    const[total_bus, settotal_bus]= useState(['']);
    const[total_train, settotal_train]= useState(['']);
    const[total_flight, settotal_flight]= useState(['']);
    const[total_hotel, settotal_hotel]= useState(['']);
    const[total_total, settotal_total]= useState(['']);
    const [taxiupcoming , settaxiupcoming]= useState(['']);
    const [busupcoming , setbusupcoming]= useState(['']);
    const [trainupcoming , settrainupcoming]= useState(['']);
    const [hotelupcoming , sethotelupcoming]= useState(['']);
    const [flightupcoming , setflightupcoming]= useState(['']);
    const [totalupcoming , settotalupcoming]= useState(['']);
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


    useEffect(()=>{
        detailsData();
    },[]);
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
            const pending_taxi =total.taxi_bookings_count;
            // console.log(pending_taxi);
            setCard(pending_taxi);
             // pendingbus
             const pending_booking =total.bus_bookings_count;
            //  console.log(pending_booking);
             setCard1(pending_booking);
             //pendingtrain
             const pending_train =total.train_bookings_count;
            // console.log(pending_train);
            setCard3(pending_train);
            //pendingflight
            const pending_flight =total.flight_bookings_count;
            // console.log(pending_flight);
            setCard4(pending_flight);
            //pendingHotel
            const pending_hotel =total.hotel_bookings_count;
            // console.log(pending_hotel);
            setCard5(pending_hotel)
            //pendingtotal
            const pending_total =total.total_bookings_count;
            // console.log(pending_total);
            setCard6(pending_total);
            //tomorrowtaxi
            const total1= data.response.TomorrowBookings;
            const pending_t =total1.taxi_bookings_count;
            // console.log(pending_t);
            settaxi(pending_t);
            //tomorrowbus
            const pending_b =total1.bus_bookings_count;
            // console.log(pending_b);
            setbus(pending_b);
            //tomorrowtrain
            const pending_tr =total1.train_bookings_count;
            // console.log(pending_tr);
            settrain(pending_tr);
            //tomorrowflight
            const pending_f =total1.flight_bookings_count;
            // console.log(pending_f);
            setflight(pending_f);
            
            //tomorrowhotel
            const pending_h =total1.hotel_bookings_count;
            // console.log(pending_h);
            sethotel(pending_h);
            //tomorrowtotal
            const pending_tt =total1.total_bookings_count;
            // console.log(pending_booking);
            settotal(pending_tt);

            
            //UPCOOMINGTRIPS
            const Totalupcoming= data.response.UpcomingBookings;
            const TaxiUpcoming =Totalupcoming.taxi_bookings_count;
            settaxiupcoming(TaxiUpcoming);

            const BusUpcoming =Totalupcoming.bus_bookings_count;
            setbusupcoming(BusUpcoming);
            
            const TrainUpcoming =Totalupcoming.train_bookings_count;
            settrainupcoming(TrainUpcoming);

            const HotelUpcoming =Totalupcoming.hotel_bookings_count;
            sethotelupcoming(HotelUpcoming);

            const FlightUpcoming =Totalupcoming.flight_bookings_count;
            setflightupcoming(FlightUpcoming);

            const TotalUpcoming =Totalupcoming.total_bookings_count;
            settotalupcoming(TotalUpcoming);


            const TotalBookings= data.response.TotalBookings;
            const total_t =TotalBookings.taxi_bookings_count;
            // console.log(total_t);
            settotal_taxi(total_t);
            //tomorrowbus
            const total_b =TotalBookings.bus_bookings_count;
            // console.log(pending_b);
            settotal_bus(total_b);
            //tomorrowtrain
            const total_tr =TotalBookings.train_bookings_count;
            // console.log(pending_tr);
            settotal_train(total_tr);
            //tomorrowflight
            const totalf =TotalBookings.flight_bookings_count;
            // console.log(pending_f);
            settotal_flight(totalf);
            
            //tomorrowhotel
            const total_h =TotalBookings.hotel_bookings_count;
            // console.log(pending_h);
            settotal_hotel(total_h);
            //tomorrowtotal
            const total_tt =TotalBookings.total_bookings_count;
            // console.log(pending_booking);
            settotal_total(total_tt);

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

            const categories = ['Total','Taxi','Bus','Train','Flight','Hotel'];
       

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
                        gradientToColors: ['#8f79ff'], // End color
                        inverseColors: false,
                        opacityFrom: 1,
                        opacityTo: 1,
                        stops: [0, 100], // Control the gradient stops
                    },
                }
               
            };

            setChartData(chartData);
        }
    }catch (error) {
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
            const Booking = data.response.PendingInvoice;
            //console.log(Booking);

            // Filter out the desired keys
            const filteredBooking = {
                busbooking: Booking.bus_bookings_count,
                flightbooking: Booking.flight_bookings_count,
                hotelbooking: Booking.hotel_bookings_count,
                trainbooking: Booking.train_bookings_count,
                taxibooking: Booking.taxi_bookings_count,
            };

            // const categories = Object.keys(filteredBooking);
            const values = Object.values(filteredBooking).map((value: any) => parseInt(value));

            const pieData = {
                options: {
                    chart: {
                        height: 300, // Add the height property
                        type: 'pie',
                    },
                    labels: ['Bus', 'Flight', 'Hotel', 'Train', 'Taxi'],
                    colors: ['#bcafff', '#a594ff', '#8f79ff', '#785eff', '#644ed4'],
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
                    
                },
                series: values,
            };

            setPieData(pieData);
        }} catch (error) {
            // console.error('Error fetching data:', error);
        }
    };
    
    return (
        <div>
        
        <div className="p-6 panel">
        <h5 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center  ">TOTAL BOOKINGS</h5>
        <div className="grid grid-cols-1 lg:grid-cols-6 w-auto   ">
                        <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                                <div className="flex justify-between mb-5 ">
                                    <div className="cards cards-1 line-height ">
                                        {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                        <span className="text-lg justify-center flex line-height">{total_taxi}</span>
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
                                        <span className="text-lg justify-center flex line-height">{total_bus}</span>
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
                                        <span className="text-lg justify-center flex line-height">{total_train}</span>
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
                                        <span className="text-lg justify-center flex line-height">{total_flight}</span>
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
                                        <span className="text-lg justify-center flex line-height">{total_hotel}</span>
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
                                        <span className="text-lg justify-center flex line-height">{total_total}</span>
                                        <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Total</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
            </div>
            <h5 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center ">PENDING FOR APPROVAL</h5>
        <div className="grid grid-cols-1 lg:grid-cols-6 w-auto   ">
                        <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                                <div className="flex justify-between mb-5 ">
                                    <div className="cards cards-1 line-height ">
                                        {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                        <span className="text-lg justify-center flex line-height">{card}</span>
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
                                        <span className="text-lg justify-center flex line-height">{card1}</span>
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
                                        <span className="text-lg justify-center flex line-height">{card3}</span>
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
                                        <span className="text-lg justify-center flex line-height">{card4}</span>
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
                                        <span className="text-lg justify-center flex line-height">{card5}</span>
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
                                        <span className="text-lg justify-center flex line-height">{card6}</span>
                                        <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Total</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
            </div>
            <h5 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center  ">TRIPS TOMMOROW</h5>
            
            <div className="grid grid-cols-1 lg:grid-cols-6 ">
            <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                                <div className="flex justify-between mb-5 ">
                                    <div className="cards cards-1 line-height ">
                                        {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                        <span className="text-lg justify-center flex line-height">{taxi}</span>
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
                                        <span className="text-lg justify-center flex line-height">{bus}</span>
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
                                        <span className="text-lg justify-center flex line-height">{train}</span>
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
                                        <span className="text-lg justify-center flex line-height">{flight}</span>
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
                                        <span className="text-lg justify-center flex line-height">{hotel}</span>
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
                                        <span className="text-lg justify-center flex line-height">{total}</span>
                                        <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Total</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
            </div>

            <h5 className="text-black font-semibold text-sm text-base dark:text-white-light flex tems-center  ">UPCOMING TRIPS</h5>
            
            <div className="grid grid-cols-1 lg:grid-cols-6 ">
            <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                            <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                                <div className="flex justify-between mb-5 ">
                                    <div className="cards cards-1 line-height ">
                                        {/* <FontAwesomeIcon icon={faCab} style={{width:'18px'}}/> */}
                                        <span className="text-lg justify-center flex line-height">{taxiupcoming}</span>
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
                                        <span className="text-lg justify-center flex line-height">{busupcoming}</span>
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
                                        <span className="text-lg justify-center flex line-height">{trainupcoming}</span>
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
                                        <span className="text-lg justify-center flex line-height">{flightupcoming}</span>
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
                                        <span className="text-lg justify-center flex line-height">{hotelupcoming}</span>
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
                                        <span className="text-lg justify-center flex line-height">{totalupcoming}</span>
                                        <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Total</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
            </div>
            
            {/* <div className="grid  lg:grid-cols-2 ">
                
            <div className="mb-5 flex items-center justify-center width-adjustment">
           
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">TOTAL BOOKINGS</h6>
                                
                             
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
                                                }
                                            },
                                            colors: ['#785eff', '#a594ff', '#503faa', '#bcafff', '#644ed4','#d2c9ff'],
                                        }}
                                        series={chartData.series.map(series => ({
                                            name: series.name,
                                            data: series.data,
                                            color:'#644ed4', // Assign color from series data
                                        }))}
                                        // series={chartData.series}
                                        type="bar"
                                        // width="auto"
                                        height="250"
                                    />
                                )}
                            </div>  
            </div>
            {loading ? ( // Display loader if loading state is true
            <div className="loader custom-loader item-center justify-center">
                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
            </div>
        ) : (
            <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-xs text-center">PENDING INVOICE </h6>
                              
                                 {pieData && pieData.series.length > 0 ? (
                                    <ReactApexChart options={{ ...pieData.options, chart: { ...pieData.options.chart, type: 'pie' } }} series={pieData.series} type="pie" height="250" />
                                ) : (
                                    <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                        No data found
                                    </p>
                                )} 
                            </div>
            </div>      )}
            </div>       */}
            </div>
  
        </div>
    )
};

export default dashboard;
