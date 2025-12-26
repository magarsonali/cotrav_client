import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Fragment, useEffect, useMemo, useState } from 'react';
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
import { Dialog, Transition } from '@headlessui/react';




interface FlyerDetail {
  airline_name: string;
  loyalty_number: string;
  frequent_flyer_no: string;
}

interface AccessIconProps {
  label: string;
  color: string;
  icon: string;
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
 const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        // document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }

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
      // setLoading(true);

      const errors: any = {};

      if (!formData.airline_id?.trim()) errors.airline_id = "Airline is required";
      if (!formData.frequent_flyer_no?.trim()) errors.frequent_flyer_no = "Number is required";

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


const AccessIcon: React.FC<AccessIconProps> = ({ label, color, icon }) => (
  <div className="flex flex-col items-center text-center">
    <div
      className={`flex items-center justify-center w-12 h-12 bg-${color}-100 text-${color}-500 rounded-full shadow-md hover:scale-110 transition-transform`}
      title={label}
    >
      <i className={`${icon} text-xl`}></i>
    </div>
    <span className="mt-2 text-xs font-semibold text-gray-700">{label}</span>
  </div>
);

  return (
    <div>
      <div className="pt-1">
        <div className="mt-1 flex justify-end pb-2 md:px-4">
          <button
            className="btn btn-success test2 button_color"
            onClick={() => setShowModal(true)}
          >
            Add&nbsp;Frequent&nbsp;Flyer&nbsp;/&nbsp;Loyalty&nbsp;No&nbsp;
          </button>
        </div>
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-4 px-8 md:px-4 gap-8 mb-2">

<div className="panel !bg-white bg-[#785EFF] shadow-lg rounded-xl p-6 dark:bg-gray-800 lg:col-span-1">
 <h5 className="font-semibold text-xl text-gray-800 dark:text-white mb-4">
                    Employee Details
                  </h5>
  <div className="flex flex-col gap-4">
    {[
      { label: "Employee Name", value: employee?.people_name },
      { label: "Employee ID", value: employee?.id },
      { label: "Designation", value: employee?.designation_name },
      // { label: "Base Location City", value: employee?.city },
      { label: "Contact Number", value: employee?.people_contact },
      { label: "Employee Email", value: employee?.people_email },
      { label: "SPOC Name", value: employee?.spoc_name },
      { label: "Date of Birth", value: employee?.date_of_birth },
      { label: "Gender", value: employee?.gender },
      // { label: "Age", value: employee?.age },
    ].map((info, idx) => (
      <div
        key={idx}
        className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-[11px] flex justify-between items-center"
      >
        <span className="text-gray-500 font-semibold text-[12px]">{info.label}</span>
        <span className="text-gray-800 dark:text-gray-100 font-medium text-[12px]">{info.value || "NA"}</span>
      </div>
    ))}
  </div>

  {/* Access / Role Section */}
  {userRole === "employee" && (
    <div className="mt-6">
      <h6 className="font-medium text-center text-gray-800 mb-4">
        {userRole?.charAt(0).toUpperCase() + userRole.slice(1)} Access
      </h6>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 justify-center">
        {is_bus && <AccessIcon label="Bus" color="blue" icon="fas fa-bus" />}
        {is_flight && <AccessIcon label="Flight" color="green" icon="fas fa-plane" />}
        {is_hotel && <AccessIcon label="Hotel" color="purple" icon="fas fa-hotel" />}
        {is_train && <AccessIcon label="Train" color="indigo" icon="fas fa-train" />}
        {is_outstation && <AccessIcon label="Outstation" color="red" icon="fas fa-car" />}
        {is_local && <AccessIcon label="Local" color="yellow" icon="fas fa-car" />}
        {is_radio && <AccessIcon label="Radio" color="pink" icon="fas fa-car" />}
      </div>
    </div>
  )}
</div>



            {flyerDetails.length > 0 ? (
              <>
                {/* Upcoming Bookings: 1 column */}
                <div className="panel bg-white shadow-md rounded-lg p-6 dark:bg-gray-800 lg:col-span-2">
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
                      <div key={type} className="flex items-center justify-between p-2 bg-white dark:bg-gray-900 rounded-lg shadow-md">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 flex items-center justify-center text-xl rounded-lg bg-[#f4f0ff] bg-white">
                            <div className="text-[#785EFF]">{icon}</div>
                          </div>
                          <div>
                            <h3 className="text-sm font-medium text-gray-800 dark:text-white">{type}</h3>
                          </div>
                        </div>
                        <div className="w-2/5">
                          <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full">
                            <div className={`h-full ${color} rounded-full`} style={{ width: count > 0 ? (Number(count) / upcoming.total_bookings_count) * 100 + "%" : "0%" }}></div>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-800 dark:text-white">{count}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="panel bg-white shadow-lg rounded-xl p-6 border border-gray-200 lg:col-span-1 h-[500px] overflow-y-auto">
  <h2 className="text-xl font-semibold text-gray-700 mb-4">
    Frequent Flyer Details / Loyalty Number
  </h2>

  <div className="space-y-4">
    {flyerDetails.map((item, index) => (
      <div
        key={index}
 className="p-4 rounded-lg bg-gray-50 shadow-sm hover:shadow-md transition border-r-4"
  style={{ borderRightColor: "#785eff" }}      >
        <div className="space-y-2 text-[12px]">
          <div className="flex justify-between">
            <span className="font-semibold text-gray-800">Airline Name</span>
            <span className="text-gray-700">{item.airline_name || "NA"}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold text-gray-800">Frequent Flyer No</span>
            <span className="text-gray-700">{item.frequent_flyer_no || "NA"}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold text-gray-800">Loyalty Number</span>
            <span className="text-gray-700">{item.loyalty_number || "NA"}</span>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

              </>
            ) : (
              <div className="panel bg-white shadow-md rounded-lg p-6 dark:bg-gray-800 lg:col-span-3">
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
                    <div key={type} className="flex items-center justify-between p-2 bg-white dark:bg-gray-900 rounded-lg shadow-md">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 flex items-center justify-center text-xl rounded-lg bg-[#f4f0ff] bg-white">
                          <div className="text-[#785EFF]">{icon}</div>
                        </div>
                        <div>
                          <h3 className="text-sm font-medium text-gray-800 dark:text-white">{type}</h3>
                        </div>
                      </div>
                      <div className="w-2/5">
                        <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full">
                          <div className={`h-full ${color} rounded-full`} style={{ width: count > 0 ? (Number(count) / upcoming.total_bookings_count) * 100 + "%" : "0%" }}></div>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{count}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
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

      <div className="mb-5">
        <Transition appear show={showModal} as={Fragment}>
          <Dialog as="div" open={showModal} onClose={() => setShowModal(true)}>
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
              <div className="flex min-h-screen items-start justify-center px-4" style={{ width: '30%', margin: 'auto' }}>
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
                      <div className="text-sm  font-bold">Add Frequent Flyer / Loyalty No</div>
                      <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleClose}
                      >
                        <IconX />
                      </button>
                    </div>
                  

                    <div className="p-5">

                      <form className="space-y-4 center">
                        <div className="w-full">
                          <div className="flex items-center">
                            <label htmlFor="serviceType" className="w-2/3 sm:ltr:mr-2 rtl:ml-2">
                              Airline Name<span className="text-red-500">*</span>
                            </label>

                            <div className="w-full">
                              <select
                                name="airline_id"
                                value={formData.airline_id}
                                onChange={(e) => {
                                  setFormData({ ...formData, airline_id: e.target.value });
                                  if (inputErrors.airline_id) {
                                    setInputErrors((prev: any) => ({ ...prev, airline_id: "" }));
                                  }
                                }}
                                // required
                                className="Select input text-white-dark w-full border border-gray-300 bg-white px-3 py-2 text-sm 
        focus:border-[#785EFF] focus:outline-none focus:ring-1 focus:ring-[#785EFF] 
        placeholder:text-gray-400 rounded-none"
                              >
                                <option value="">Select Airline</option>
                                {airlines.map((airline: any) => (
                                  <option key={airline.id} value={airline.id}>
                                    {airline.airline_short_name}
                                  </option>
                                ))}
                              </select>

                              {inputErrors.airline_id && (
                                <p className="text-red-500 text-xs mt-1">{inputErrors.airline_id}</p>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center">
                          <label className="w-2/3 sm:ltr:mr-2 rtl:ml-2">
                            Frequent Flyer No<span className="text-red-500">*</span>
                          </label>
                          <div className="w-full">

                            <input
                              type="text"
                              name="frequent_flyer_no"
                              value={formData.frequent_flyer_no}
                              onChange={handleChange}
                              placeholder="Enter frequent flyer number"
                              // required
                              className="Select input text-white-dark w-full border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#785EFF] focus:outline-none focus:ring-1 focus:ring-[#785EFF] placeholder:text-gray-400 rounded-none"
                            />
                            {inputErrors.frequent_flyer_no && (
                              <p className="text-red-500 text-xs mt-1">{inputErrors.frequent_flyer_no}</p>
                            )}</div>
                        </div>

                        <div className="flex items-center">
                          <label className="w-2/3 sm:ltr:mr-2 rtl:ml-2">Loyalty Number</label>    <div className="w-full">

                            <input
                              type="text"
                              name="loyalty_number"
                              value={formData.loyalty_number}
                              onChange={handleChange}
                              placeholder="Enter loyalty number"
                              className="Select input text-white-dark w-full border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#785EFF] focus:outline-none focus:ring-1 focus:ring-[#785EFF] placeholder:text-gray-400 rounded-none"
                            /></div>
                        </div>


                        <div className="mt-9 pt-4 flex justify-end space-x-3">
                          <button
                            type="button"
                            className="btn btn-danger danger test2"
                            onClick={handleClose}
                          >
                            Close
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4"
                            onClick={() => handleSave(formData)}
                          >
                            Add
                          </button>
                        </div>

                      </form>
                    </div>
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </div>
          </Dialog>
        </Transition>
      </div>

    </div>
  );
};


export default Details;
