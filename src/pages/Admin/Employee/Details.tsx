import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import IconMail from '../../../components/Icon/IconMail';
import IconPhone from '../../../components/Icon/IconPhone';
import IconTwitter from '../../../components/Icon/IconTwitter';
import IconCalendar from '../../../components/Icon/IconCalendar';
import IconPencilPaper from '../../../components/Icon/IconPencilPaper';
import IconPaperclip from '../../../components/Icon/IconPaperclip';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBusSimple, faCab, faEye, faEyeSlash, faHotel, faPlaneDeparture, faTrainSubway } from '@fortawesome/free-solid-svg-icons';
import IconShoppingBag from '../../../components/Icon/IconShoppingBag';
import IconTag from '../../../components/Icon/IconTag';
import IconCreditCard from '../../../components/Icon/IconCreditCard';
import IconBook from '../../../components/Icon/IconBook';
import Swal from "sweetalert2";
import { API_BASE_URL } from '../../API';
import IconX from '../../../components/Icon/IconX';



interface FlyerDetail {
    airline_name: string;
    loyalty_number: string;
    frequent_flyer_no: string;
}

const Details = () => {
    const location = useLocation();
const [employeeData, setEmployeeData] = useState<any>(null);

    const ID = localStorage.getItem("people_id");
    // console.log ("PEople ID", ID);
    const [airlines, setAirlines] = useState<any[]>([]);
    const [inputErrors, setInputErrors] = useState<any>({});
    const access_token = localStorage.getItem("access_token");
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        airline_id: "",
        airline_name: "",
        loyalty_number: "",
        frequent_flyer_no: "",
    });
    const navigate = useNavigate();
    const [employee, setEmployee] = useState<any>(null);


    const [Taxi, setTaxi] = useState(0);
    const [Train, setTrain] = useState(0);
    const [Bus, setBus] = useState(0);
    const [Hotel, setHotel] = useState(0);
    const [Flight, setFlight] = useState(0);
    const currentRole = localStorage.getItem('currentRole');
    const userName = localStorage.getItem(`${currentRole}_userName`) || '';
    const userRole = localStorage.getItem('userRole');

    const [message, setMessage] = useState('');
    const [message2, setMessage2] = useState('');
    const [fadeOut, setFadeOut] = useState(false);
    const userEmail = localStorage.getItem('userEmail');

    const contact = localStorage.getItem('contact');

    const [bookingData, setBookingData] = useState<any>(null);
    const DefaultUser = localStorage.getItem('user');
    const is_bus = localStorage.getItem(`${currentRole}_is_bus`) == '1';
    const is_flight = localStorage.getItem(`${currentRole}_is_flight`) == '1';
    const is_hotel = localStorage.getItem(`${currentRole}_is_hotel`) == '1';
    const is_local = localStorage.getItem(`${currentRole}_is_local`) == '1';
    const is_outstation = localStorage.getItem(`${currentRole}_is_outstation`) == '1';
    const is_radio = localStorage.getItem(`${currentRole}_is_radio`) == '1';
    const is_train = localStorage.getItem(`${currentRole}_is_train`) == '1';

    const company_name = localStorage.getItem(`${currentRole}_company_name`);
    const Designation = localStorage.getItem('designation');
    const Band = localStorage.getItem('band');


    const [flyerDetails, setFlyerDetails] = useState<FlyerDetail[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>("");


    useEffect(() => {
        const fetchAirlines = async () => {
            try {
                setLoading(true);
                const access_token = localStorage.getItem("access_token");

                if (!access_token) {
                    console.error("Access token missing");
                    return;
                }

                const formData = new URLSearchParams();
                formData.append("access_token", access_token);

                const response = await fetch(
                    "https://demo.taxivaxi.com/api/flights/getAllAirlines",
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/x-www-form-urlencoded" },
                        body: formData.toString(),
                    }
                );

                const data = await response.json();

                if (data.success === "1" && Array.isArray(data.response?.Airlines)) {
                    setAirlines(data.response.Airlines);
                } else {
                    setAirlines([]);
                }

            } catch (error) {
                console.error("Error fetching airlines:", error);
            } finally {
                setLoading(false);
            }
        };

        if (showModal) fetchAirlines();
    }, [showModal]);



    const handleAirlineSelect = (e: any) => {
        const selectedId = e.target.value;
        const selectedAirline = airlines.find((a) => a.id === selectedId);

        setFormData((prev) => ({
            ...prev,
            airline_id: selectedId,
            airline_name: selectedAirline ? selectedAirline.airline_name : "",
        }));
    };

    useEffect(() => {
        const fetchFrequentFlyerDetails = async () => {
            try {
                setLoading(true);
                const ID = localStorage.getItem("people_id");

                if (!ID) {
                    console.warn("No people_id found in localStorage");
                    return;
                }

                const formData = new URLSearchParams();
                formData.append("people_id", ID);

                const response = await fetch(
                    "https://demo.taxivaxi.com/api/employee/getPeopleFrequentFlyerDetails",
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/x-www-form-urlencoded" },
                        body: formData.toString(),
                    }
                );

                const data = await response.json();

                if (data.success === "1" && data.response?.frequent_flyer_details) {
                    setFlyerDetails(data.response.frequent_flyer_details);
                } else {
                    setFlyerDetails([]);
                }
            } catch (error) {
                console.error("Error fetching frequent flyer details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchFrequentFlyerDetails();
    }, []);



    // const handleChange = (
    //     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    // ) => {
    //     const { name, value } = e.target;
    //     setFormData((prev) => ({ ...prev, [name]: value }));
    // };
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData((prev: any) => ({
            ...prev,
            [name]: value,
        }));

        if (inputErrors[name]) {
            setInputErrors((prev: any) => ({ ...prev, [name]: "" }));
        }
    };


    const handleSave = async (formData: any) => {
        try {
            setLoading(true);

            const errors: any = {};

            if (!formData.airline_id?.trim()) errors.airline_id = "Airline is required";
            if (!formData.frequent_flyer_no?.trim()) errors.frequent_flyer_no = "Frequent Flyer Number is required";

            if (Object.keys(errors).length > 0) {
                setInputErrors(errors);
                setLoading(false);
                return;
            }

            setInputErrors({});

            const access_token = localStorage.getItem("access_token");
            const ID = localStorage.getItem("people_id");

            if (!access_token) {
                Swal.fire({
                    icon: "warning",
                    title: "Access Token Missing",
                    text: "Please log in again.",
                    confirmButtonColor: "#785EFF",
                });
                return;
            }

            if (!ID) {
                Swal.fire({
                    icon: "warning",
                    title: "Employee ID Missing",
                    text: "Please select an employee.",
                    confirmButtonColor: "#785EFF",
                });
                return;
            }

            const bodyData = new URLSearchParams();
            bodyData.append("access_token", access_token);
            bodyData.append("people_id", ID);
            bodyData.append("airline_id", formData.airline_id);
            bodyData.append("loyalty_number", formData.loyalty_number || "");
            bodyData.append("frequent_flyer_no", formData.frequent_flyer_no);

            const response = await fetch(
                "https://demo.taxivaxi.com/api/flights/addEmployeeFrequentFlyer",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: bodyData.toString(),
                }
            );

            const data = await response.json();

            if (data.success === "1") {
                Swal.fire({

                    icon: 'success',
                    title: 'Added Successfully!',
                    html: '<p style="color: green; font-weight: 500;">Frequent flyer added successfully.</p>',
                    confirmButtonColor: '#785EFF',
                    customClass: 'sweet-alerts',
                }).then(() => {
                    setShowModal(false);
                });
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Failed!",

                    text: data.error || "Failed to add frequent flyer!",
                    confirmButtonColor: "#d33",
                    customClass: 'sweet-alerts',
                });
            }
        } catch (error) {
            console.error("Error adding frequent flyer:", error);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Something went wrong. Please try again later.",
                confirmButtonColor: "#d33",
                customClass: 'sweet-alerts,'

            });
        } finally {
            setLoading(false);
        }
    };


    const handleClose = () => {
        setShowModal(false);

        setFormData({
            airline_id: "",
            airline_name: "",
            loyalty_number: "",
            frequent_flyer_no: "",
        });

        setInputErrors({});
    };

  useEffect(() => {
    const fetchEmployeeData = async () => {
        try {
            const ID = localStorage.getItem("people_id");

            const formData = new URLSearchParams();
            formData.append("people_id", ID || "");

            const response = await fetch(
                "https://demo.taxivaxi.com/api/employee/getPeopleDetails",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: formData.toString(),
                }
            );

            const data = await response.json();

            // ✅ Check for correct structure
             if (data?.success === "1" && Array.isArray(data.response?.People)) {
                setEmployee(data.response.People[0]);
            } else {
                console.error("Unexpected response structure:", data);
            }
        } catch (error) {
            console.error("Error fetching employee data:", error);
        }
    };

    fetchEmployeeData();
}, []);


    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const ID = localStorage.getItem("people_id");

                const formData = new URLSearchParams();
                formData.append("request", "employeehome");
                formData.append("people_id", ID || "");

                const response = await fetch(`${API_BASE_URL}/employee/employeehome`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: formData.toString(),
                });

                const data = await response.json();

                // ✅ Check for correct structure
                if (data?.success === "1") {
                    setBookingData(data.response);
                } else {
                    console.error("Unexpected response structure:", data);
                }
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            }
        };


        fetchDashboardData();
    }, []);

const upcoming = bookingData?.UpcomingBookings || {};
const tomorrow = bookingData?.TomorrowBookings || {};
const pending = bookingData?.PendingInvoice || {};
const total = bookingData?.TotalBookings || {};


    // Destructure individual counts
    const { taxi_bookings_count, bus_bookings_count, train_bookings_count, hotel_bookings_count, flight_bookings_count } = upcoming;

    return (
        <div>
            <div className="pt-1">
 <div className="mt-1 flex justify-end pb-2   md:px-4">
                            <button
                                className="btn btn-success test2 button_color"
                                onClick={() => setShowModal(true)}
                            >
                                Add&nbsp;Frequent&nbsp;Flyer
                            </button>
                        </div>
                {/* <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 px-8 md:px-4 gap-8 mb-2 ">
                    <div className="panel bg-white shadow-md rounded-lg p-6 dark:bg-gray-800 h-[500px] overflow-y-auto">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">
                            Frequent Flyer Details
                        </h2>
                       
                        {loading ? (
                            <p className="text-gray-500">Loading...</p>
                        ) : error ? (
                            <p className="text-red-500">{error}</p>
                        ) : flyerDetails.length > 0 ? (
                            <div className="space-y-4">
                                {flyerDetails.map((item, index) => (
                                    <div
                                        key={index}
                                        className="p-4 border rounded-lg shadow-sm hover:shadow-md transition-all bg-gray-50"
                                    >
                                        <div className="space-y-3 text-sm">
                                            <div className="flex justify-between">
                                                <p className="text-gray-900 font-semibold">Airline Name</p>
                                                <p className="text-gray-700">{item.airline_name || "NA"}</p>
                                            </div>

                                            <div className="flex justify-between">
                                                <p className="text-gray-900 font-semibold">Loyalty Number</p>
                                                <p className="text-gray-700">{item.loyalty_number || "NA"}</p>
                                            </div>

                                            <div className="flex justify-between">
                                                <p className="text-gray-900 font-semibold">Frequent Flyer No</p>
                                                <p className="text-gray-700">{item.frequent_flyer_no || "NA"}</p>
                                            </div>
                                        </div>

                                    </div>

                                ))}
                            </div>
                        ) : (
                            <div className="flex justify-center items-center h-40">
                                <p className="text-gray-600 text-sm">No Data Found.</p>
                            </div>

                        )}



                    </div>

                    <div className="panel bg-white shadow-md rounded-lg p-6 dark:bg-gray-800">
                        <h2 className="text-xl font-semibold text-gray-800 mb-8">
                            Employee Details
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-1 gap-4 text-sm">
                            <div>
                                <span className="font-semibold text-gray-900">Employee Name:</span>{' '}
                                <span className="text-gray-700">{employee?.people_name || 'NA'}</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">Employee ID:</span>{' '}
                                <span className="text-gray-700">{employee?.id || 'NA'}</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">Email Address:</span>{' '}
                                <span className="text-gray-700">{employee?.people_email || 'NA'}</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">Contact No:</span>{' '}
                                <span className="text-gray-700">{employee?.people_contact || 'NA'}</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">Gender:</span>{' '}
                                <span className="text-gray-700">{employee?.gender || 'NA'}</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">Age:</span>{' '}
                                <span className="text-gray-700">{employee?.age || 'NA'}</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">Date of Birth:</span>{' '}
                                <span className="text-gray-700">{employee?.date_of_birth || 'NA'}</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">Designation:</span>{' '}
                                <span className="text-gray-700">{employee?.designation_name || 'NA'}</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">City:</span>{' '}
                                <span className="text-gray-700">{employee?.city || 'NA'}</span>
                            </div>
                        </div>

                    </div>

                  
                      <div className="panel lg:col-span-2 xl:col-span-2 bg-white shadow-md rounded-lg p-6 dark:bg-gray-800">
        <div className="mb-6">
          <h5 className="font-semibold text-xl text-gray-800 dark:text-white mb-4">
            Upcoming Bookings
          </h5>

          <div className="space-y-4">
            {[
              { type: "Taxi", count: taxi_bookings_count, color: "bg-red-500", icon: <FontAwesomeIcon icon={faCab} className="w-[30px]" /> },
              { type: "Bus", count: bus_bookings_count, color: "bg-blue-500", icon: <FontAwesomeIcon icon={faBusSimple} className="w-[30px]" /> },
              { type: "Train", count: train_bookings_count, color: "bg-yellow-500", icon: <FontAwesomeIcon icon={faTrainSubway} className="w-[30px]" /> },
              { type: "Hotel", count: hotel_bookings_count, color: "bg-green-500", icon: <FontAwesomeIcon icon={faHotel} className="w-[30px]" /> },
              { type: "Flight", count: flight_bookings_count, color: "bg-purple-500", icon: <FontAwesomeIcon icon={faPlaneDeparture} className="w-[30px]" /> },
            ].map(({ type, count, color, icon }) => (
              <div
                key={type}
                className="flex items-center justify-between p-2 bg-white dark:bg-gray-900 rounded-lg shadow-md"
              >
                <div className="flex items-center gap-4">
                
                  <div className="w-12 h-12 flex items-center justify-center text-xl rounded-lg bg-[#f4f0ff]">
  <div className="text-[#785EFF]">{icon}</div>
</div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-800 dark:text-white">
                      {type}
                    </h3>
                  </div>
                </div>
                <div className="w-2/5">
                  <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full">
                    <div
                      className={`h-full ${color} rounded-full`}
                      style={{ width: `${count > 0 ? (Number(count) / upcoming.total_bookings_count) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800 dark:text-white">
                    {count}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
                </div> */}

                <div
  className={`grid px-8 md:px-4 gap-8 mb-2 ${
    flyerDetails.length > 0
      ? "grid-cols-1 lg:grid-cols-3 xl:grid-cols-4"
      : "grid-cols-1 lg:grid-cols-2 xl:grid-cols-2"
  }`}
>
  {flyerDetails.length > 0 && (
    <div className="panel bg-white shadow-md rounded-lg p-6 dark:bg-gray-800 h-[500px] overflow-y-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Frequent Flyer Details
      </h2>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="space-y-4">
          {flyerDetails.map((item, index) => (
            <div
              key={index}
              className="p-4 border rounded-lg shadow-sm hover:shadow-md transition-all bg-gray-50"
            >
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <p className="text-gray-900 font-semibold">Airline Name</p>
                  <p className="text-gray-700">{item.airline_name || "NA"}</p>
                </div>

                <div className="flex justify-between">
                  <p className="text-gray-900 font-semibold">Loyalty Number</p>
                  <p className="text-gray-700">{item.loyalty_number || "NA"}</p>
                </div>

                <div className="flex justify-between">
                  <p className="text-gray-900 font-semibold">
                    Frequent Flyer No
                  </p>
                  <p className="text-gray-700">
                    {item.frequent_flyer_no || "NA"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )}

  <div className="panel bg-white shadow-md rounded-lg p-6 dark:bg-gray-800">
    <h2 className="text-xl font-semibold text-gray-800 mb-8">
      Employee Details
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-1 gap-4 text-sm">
      <div>
        <span className="font-semibold text-gray-900">Employee Name:</span>{" "}
        <span className="text-gray-700">{employee?.people_name || "NA"}</span>
      </div>
      <div>
        <span className="font-semibold text-gray-900">Employee ID:</span>{" "}
        <span className="text-gray-700">{employee?.id || "NA"}</span>
      </div>
      <div>
        <span className="font-semibold text-gray-900">Email Address:</span>{" "}
        <span className="text-gray-700">
          {employee?.people_email || "NA"}
        </span>
      </div>
      <div>
        <span className="font-semibold text-gray-900">Contact No:</span>{" "}
        <span className="text-gray-700">
          {employee?.people_contact || "NA"}
        </span>
      </div>
      <div>
        <span className="font-semibold text-gray-900">Gender:</span>{" "}
        <span className="text-gray-700">{employee?.gender || "NA"}</span>
      </div>
      <div>
        <span className="font-semibold text-gray-900">Age:</span>{" "}
        <span className="text-gray-700">{employee?.age || "NA"}</span>
      </div>
      <div>
        <span className="font-semibold text-gray-900">Date of Birth:</span>{" "}
        <span className="text-gray-700">
          {employee?.date_of_birth || "NA"}
        </span>
      </div>
      <div>
        <span className="font-semibold text-gray-900">Designation:</span>{" "}
        <span className="text-gray-700">
          {employee?.designation_name || "NA"}
        </span>
      </div>
      <div>
        <span className="font-semibold text-gray-900">City:</span>{" "}
        <span className="text-gray-700">{employee?.city || "NA"}</span>
      </div>
    </div>
  </div>

  <div
    className={`panel bg-white shadow-md rounded-lg p-6 dark:bg-gray-800 ${
      flyerDetails.length > 0
        ? "lg:col-span-2 xl:col-span-2"
        : "lg:col-span-1 xl:col-span-1"
    }`}
  >
    <div className="mb-6">
      <h5 className="font-semibold text-xl text-gray-800 dark:text-white mb-4">
        Upcoming Bookings
      </h5>

      <div className="space-y-4">
        {[
          {
            type: "Taxi",
            count: taxi_bookings_count,
            color: "bg-red-500",
            icon: <FontAwesomeIcon icon={faCab} className="w-[30px]" />,
          },
          {
            type: "Bus",
            count: bus_bookings_count,
            color: "bg-blue-500",
            icon: <FontAwesomeIcon icon={faBusSimple} className="w-[30px]" />,
          },
          {
            type: "Train",
            count: train_bookings_count,
            color: "bg-yellow-500",
            icon: <FontAwesomeIcon icon={faTrainSubway} className="w-[30px]" />,
          },
          {
            type: "Hotel",
            count: hotel_bookings_count,
            color: "bg-green-500",
            icon: <FontAwesomeIcon icon={faHotel} className="w-[30px]" />,
          },
          {
            type: "Flight",
            count: flight_bookings_count,
            color: "bg-purple-500",
            icon: (
              <FontAwesomeIcon icon={faPlaneDeparture} className="w-[30px]" />
            ),
          },
        ].map(({ type, count, color, icon }) => (
          <div
            key={type}
            className="flex items-center justify-between p-2 bg-white dark:bg-gray-900 rounded-lg shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center text-xl rounded-lg bg-[#f4f0ff]">
                <div className="text-[#785EFF]">{icon}</div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-800 dark:text-white">
                  {type}
                </h3>
              </div>
            </div>
            <div className="w-2/5">
              <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full">
                <div
                  className={`h-full ${color} rounded-full`}
                  style={{
                    width: `${
                      count > 0
                        ? (Number(count) / upcoming.total_bookings_count) * 100
                        : 0
                    }%`,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800 dark:text-white">
                {count}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>


                {(
                    <div className='px-5'>
                        <div className="panel">
                            <div className="mb-6">
                                <h5 className="font-semibold text-lg dark:text-white-light">Summary</h5>
                            </div>
                            <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">
                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-secondary ">
                                            <IconShoppingBag />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title">Total Upcoming Bookings</h6>
                                            <p className="text-white font-semibold">{upcoming.total_bookings_count || 0}</p>
                                        </div>

                                    </div>
                                </div>

                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-info ">
                                            <IconBook />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title">
                                                {userRole === 'employee' ? 'Total Tomorrow Bookings' : 'Total Active Users'}
                                            </h6>
                                            <p className="text-white font-semibold">{tomorrow.total_bookings_count || 0}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-info ">
                                            <IconTag />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title">Total Pending Bookings</h6>
                                            <p className="text-white font-semibold">{pending.total_bookings_count || 0}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border rounded-lg theme_color p-6 shadow-lg dark:border-0 dark:theme_color">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-lg bg-white text-warning ">
                                            <IconCreditCard />
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="text-white title">Total Bookings</h6>
                                            <p className="text-white font-semibold">{total.total_bookings_count || 0}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
                    <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-6 relative">
                                                <div className="flex items-center justify-between mb-4">
  <h4 className="text-sm font-bold text-gray-800">
    Add Frequent Flyer
  </h4>
  <button
    type="button"
    className="text-red-500 hover:text-red-700"
    onClick={handleClose}
  >
    <IconX className="w-5 h-5" />
  </button>
</div>


                        <div className="space-y-4">
                            <div>

                                <label htmlFor="horizontalCode_desc" className="w-1/3 sm:ltr:mr-2 rtl:ml-2">
                                    Airline Name<span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="airline_id"
                                    value={formData.airline_id}
                                    onChange={(e) => {
                                        setFormData({
                                            ...formData,
                                            airline_id: e.target.value,
                                        });

                                        if (inputErrors.airline_id) {
                                            setInputErrors((prev: any) => ({ ...prev, airline_id: "" }));
                                        }
                                    }}
                                    className="Select input text-white-dark w-full border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#785EFF] focus:outline-none focus:ring-1 focus:ring-[#785EFF] placeholder:text-gray-400 rounded-none"
                                >

                                    <option value="">Select Airline</option>

                                    {airlines.map((airline: any) => (
                                        <option key={airline.id} value={airline.id}>
                                            {airline.airline_short_name}
                                        </option>
                                    ))}
                                </select>{inputErrors.airline_id && (
                                    <p className="text-red-500 text-xs mt-1">{inputErrors.airline_id}</p>
                                )}

                            </div>



                            <div>
                                <label htmlFor="horizontalCode_desc" className="w-1/3 sm:ltr:mr-2 rtl:ml-2">
                                    Frequent Flyer No<span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="frequent_flyer_no"
                                    value={formData.frequent_flyer_no}
                                    onChange={handleChange}
                                    placeholder="Enter frequent flyer number"
                                    className="Select input text-white-dark w-full border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#785EFF] focus:outline-none focus:ring-1 focus:ring-[#785EFF] placeholder:text-gray-400 rounded-none"
                                />{inputErrors.frequent_flyer_no && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {inputErrors.frequent_flyer_no}
                                    </p>
                                )}


                            </div>
                            <div>
                                <label htmlFor="horizontalCode_desc" className="w-1/3 sm:ltr:mr-2 rtl:ml-2">
                                    Loyalty Number
                                </label>
                                <input
                                    type="text"
                                    name="loyalty_number"
                                    value={formData.loyalty_number}
                                    onChange={handleChange}
                                    placeholder="Enter loyalty number"
                                    className="Select input text-white-dark w-full border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#785EFF] focus:outline-none focus:ring-1 focus:ring-[#785EFF] placeholder:text-gray-400 rounded-none"
                                />
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end space-x-3">
                            <button type="button" className="btn btn-danger danger test2" onClick={handleClose}>
                                Close
                            </button>
                            <button type="submit" className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4" onClick={() => handleSave(formData)}>
                                Add Frequent Flyer
                            </button>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};


export default Details;
