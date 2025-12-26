import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPageTitle } from '../../store/themeConfigSlice';
import CodeHighlight from '../../components/Highlight';
import IconCode from '../../components/Icon/IconCode';
import IconDroplet from '../../components/Icon/IconDroplet';
import ReactApexChart from 'react-apexcharts';
import { IRootState } from '../../store';
import IconUser from '../../components/Icon/IconUser';
import { bottom } from '@popperjs/core';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';
import IconClock from '../../components/Icon/IconClock';
import useAuth from '../UseAuth';

interface ChartData {
    series: number[];
    options: ApexCharts.ApexOptions;
}

const Dashboard: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const [Card1, setCard1] = useState([]);
    const [Card2, setCard2] = useState([]);
    const [Card3, setCard3] = useState([]);
    const [Card4, setCard4] = useState([]);
    const [Card5, setCard5] = useState([]);
    const [Card6, setCard6] = useState([]);
    const [loading, setLoading] = useState(true);
    const currentRole = localStorage.getItem('currentRole');
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body["main color"]);
        // document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body["textColor2"]);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body["Hover-color"]);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
        document.documentElement.style.setProperty('--variable--pie--shade1', themeColor.Pie_chart_color["shadeColor1"]);
        document.documentElement.style.setProperty('--variable--pie--shade2', themeColor.Pie_chart_color["shadeColor2"]);
        document.documentElement.style.setProperty('--variable--pie--shade3', themeColor.Pie_chart_color["shadeColor3"]);
        document.documentElement.style.setProperty('--variable--pie--shade4', themeColor.Pie_chart_color["shadeColor4"]);
        document.documentElement.style.setProperty('--variable--pie--shade5', themeColor.Pie_chart_color["shadeColor5"]);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);



    }
    const themecolor = getComputedStyle(document.documentElement).getPropertyValue('--variable--body--maincolor').trim();
    const shade1 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade1').trim();
    const shade2 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade2').trim();
    const shade3 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade3').trim();
    const shade4 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade4').trim();
    const shade5 = getComputedStyle(document.documentElement).getPropertyValue('--variable--pie--shade5').trim();



    const [chartData, setChartData] = useState<{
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
    const [chartData2, setChartData2] = useState<{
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

    const [chartData1, setChartData1] = useState<{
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
    const access_token = localStorage.getItem('spoc_access_token');
    // console.log(access_token);
    useEffect(() => {
        fetchData();
    }, []);


    const fetchData = async () => {
        try {
            if (access_token) {
                setLoading(true); // Set loading state to true while fetching data

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/spocDashboard`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const responseData = await response.json();
                const data1 = responseData.response.TotalBookings;

                const total = data1.total_active_users;
                setCard1(total);

                const total2 = data1.total_bookings_count;
                setCard2(total2);

                const total3 = data1.uc_total_bookings_count;
                setCard3(total3);

                const total4 = data1.pa_total_bookings_count;
                setCard4(total4);

                const total5 = data1.pi_total_bookings_count;
                setCard5(total5);

                const total6 = data1.tom_total_bookings_count;
                setCard6(total6);

                const filteredBooking = {
                    taxi: data1.taxi_invoice_amount,
                    Bus: data1.bus_invoice_amount,
                    Train: data1.train_invoice_amount,
                    Hotel: data1.hotel_invoice_amount,
                    Flight: data1.flight_invoice_amount,
                };
                // console.log(Flight);
                const values = Object.values(filteredBooking).map((value: any) => parseInt(value));
                const categories4 = ['Taxi', ' Bus', 'Train', 'Hotel', 'Flight'];
                const pieChartColors = [shade1, shade2, shade3, shade4, shade5];
                const chartData = {
                    options: {
                        chart: {
                            height: 350, // Add the height property
                            type: 'pie',
                        },
                        labels: categories4,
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
                            position: bottom, // Hide the legend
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
                setChartData(chartData);

                const Tpis = {
                    taxi: data1.tom_taxi_bookings_count,
                    Bus: data1.tom_bus_bookings_count,
                    Train: data1.tom_train_bookings_count,
                    Hotel: data1.tom_hotel_bookings_count,
                    Flight: data1.tom_flight_bookings_count,
                };
                // console.log(Flight);
                const values2 = Object.values(Tpis).map((value: any) => parseInt(value));
                const categories3 = ['Taxi', ' Bus', 'Train', 'Hotel', 'Flight'];
                const chartData2 = {
                    options: {
                        chart: {
                            height: 350, // Add the height property
                            type: 'pie',
                        },
                        labels: categories3,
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
                            position: bottom, // Hide the legend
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
                    series: values2,
                };
                setChartData2(chartData2);

                const Upcoming = {
                    taxi: data1.uc_taxi_bookings_count,
                    Bus: data1.uc_bus_bookings_count,
                    Train: data1.uc_train_bookings_count,
                    Hotel: data1.uc_hotel_bookings_count,
                    Flight: data1.uc_flight_bookings_count,
                };
                // console.log(Flight);
                const values1 = Object.values(Upcoming).map((value: any) => parseInt(value));
                const categories2 = ['Taxi', ' Bus', 'Train', 'Hotel', 'Flight'];
                const chartData1 = {
                    options: {
                        chart: {
                            height: 350, // Add the height property
                            type: 'pie',
                        },
                        labels: categories2,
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
                            position: bottom, // Hide the legend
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
                    series: values1,
                };
                setChartData1(chartData1);

                const HotelBooking = {
                    taxi: data1.pi_taxi_bookings_count,
                    Bus: data1.pi_bus_bookings_count,
                    Train: data1.pi_train_bookings_count,
                    Hotel: data1.pi_hotel_bookings_count,
                    Flight: data1.pi_flight_bookings_count,
                };
                // console.log(Flight);
                const valuespie = Object.values(HotelBooking).map((value: any) => parseInt(value));
                const categories = ['Taxi', ' Bus', 'Train', 'Hotel', 'Flight'];;
                const pieData = {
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
                            position: bottom, // Hide the legend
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


                setPieData(pieData);

                const seriesData = [
                    {
                        name: 'Bookings',
                        data: Object.values(HotelBooking).map((value: any) => parseInt(value)),
                        color: '#E56958',
                    },
                ];

                const chartData5 = {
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

                setChartData5(chartData5);
                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
        }
    };
    // console.log(chartData2.series);
    return (
        <div>
            {/* {loading ? ( // Display loader if loading state is true
                <div className="theme loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : ( */}
            <div className="panel">
                <div className="grid  lg:grid-cols-6 justify-center">
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{Card1}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Total Active Users </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{Card2}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Total Booking Done </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{Card3}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Upcoming Trips</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{Card4}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Pending Bookings </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{Card5}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Pending Invoice </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment cards-1 ">
                        <div className="h-full w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none  cards ">
                            <div className="flex justify-between mb-5 ">
                                <div className="cards cards-1 line-height ">
                                    <span className="text-lg justify-center flex line-height font-bold color-text">{Card6}</span>
                                    <h6 className="text-black font-semibold text-sm text-base dark:text-white-light flex justify-center line-height ">Trips: Today/Tomorrow </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid lg:grid-cols-3 justify-center">
                    <div className="mb-5 flex items-center justify-center width-adjustment">
                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                            <h6 className="font-bold mt-2 text-sm text-center">Upcoming Bookings</h6>
                            {loading ? ( // Display loader if loading state is true
                                <div className="theme loader custom-loader item-center justify-center">
                                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                </div>
                            ) : (
                                <div className="mb-5">
                                    {chartData1 && chartData1.series.length > 0 && chartData1.series.some(value => value > 0) ? (
                                        <ReactApexChart options={{ ...chartData1.options, chart: { ...chartData1.options.chart, type: 'pie' } }} series={chartData1.series} type="pie" height="250" />
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data available
                                        </p>
                                    )}
                                </div>)}
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment">
                        <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                            <h6 className="font-bold mt-2 text-sm text-center">Trips Today/Tomorrow</h6>

                            {loading ? ( // Display loader if loading state is true
                                <div className="theme loader custom-loader item-center justify-center">
                                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                </div>
                            ) : (
                                <div className="mb-5">
                                    <div className="mb-5">
                                        {chartData2 && chartData2.series.length > 0 && chartData2.series.some(value => value > 0) ? (
                                            <ReactApexChart
                                                options={{ ...chartData2.options, chart: { ...chartData2.options.chart, type: 'pie' } }}
                                                series={chartData2.series}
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
                            )}
                        </div>
                    </div>
                    <div className="mb-5 flex items-center justify-center width-adjustment">
                        <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                            <h6 className="font-bold mt-2 text-sm text-center">Invoice - Pending Approval</h6>

                            {loading ? ( // Display loader if loading state is true
                                <div className="theme loader custom-loader item-center justify-center">
                                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                </div>
                            ) : (
                                <div className="mb-5">
                                    {pieData && pieData.series.length > 0 && pieData.series.some(value => value > 0) ? (
                                        <ReactApexChart options={{ ...pieData.options, chart: { ...pieData.options.chart, type: 'pie' } }} series={pieData.series} type="pie" height="250" />
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data available
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                {/* <div className="grid lg:grid-cols-2">
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-sm text-center">Hotel Bookings</h6>
                                <div className="mb-5">
                                {chartData && chartData.series.length > 0 ? (
                                        <ReactApexChart options={{ ...chartData.options, chart: { ...chartData.options.chart, type: 'pie' } }} series={chartData.series} type="pie" height="250" />
                                    ) : (
                                        <p className="text-center get-text-middle" style={{ height: '250px' }}>
                                            No data found
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="mb-5 flex items-center justify-center width-adjustment">
                            <div className="w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <h6 className="font-bold mt-2 text-sm text-center">Hotel Bookings</h6>
                                <div className="mb-5">
                                    {chartData5 && (
                                        <ReactApexChart
                                            options={{
                                                chart: {
                                                    type: 'bar', // Set the chart type to 'bar'
                                                },
                                                xaxis: {
                                                    categories: chartData5.options.xaxis.categories,
                                                },
                                            }}
                                            series={chartData5.series}
                                            type="bar"
                                            // width="auto"
                                            height="250"
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div> */}
            </div>
            {/* )} */}
        </div>
    );
};

export default Dashboard;
