import { Fragment, useEffect, useState } from "react";
import { API_BASE_URL } from "../../API";
import { Controller, useForm } from "react-hook-form";
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useSelector } from "react-redux";
import { IRootState } from "../../../store";
import Select from "react-select";
import { Dialog, Transition } from "@headlessui/react";
import IconX from "../../../components/Icon/IconX";
import React from "react";
import Swal from "sweetalert2";


interface FormData {
    from_city: string;
    to_city: string;
    departure_date: string;
    Preferred: string;
    class: string;
    Trip_Type: string;
    Return_DateTime: string;
    Flight_Type: string;
    // employeeDetails: Employee[];
    remark: string;
    Is_editable: string;
}
interface Airport {
    airport_municipality: string;
    airport_name: string;
    airport_iata_code: string;
}
interface StationOption {
    value: string;
    label: string;
}
type FLightFormProps = {
    OnSave: (name: string, data: FormData, step: number) => void;
    defaultData?: FormData;
    currentStep: number;

};
const Flightform = React.memo(({ OnSave, defaultData, currentStep }: FLightFormProps) => {
    const access_token = localStorage.getItem('access_token');
    const [Return, setReturn] = useState(false);
    const [selectClass, setSelectClass] = useState('');
    const [FromCity, setFromCity] = useState<string>('');
    const [ToCity, setToCity] = useState<string>('');
    const [fromCityInput, setFromCityInput] = useState('');
    const [DepartureDate,setDepartureDate]=useState('');
    const [Previewmodal, setPreviewModal] = useState(false);
    const [InputError, setInputError] = useState<Partial<FormData>>({});
    const [Isdisabled, setIsdisabled] = useState(false);
    const [Isedit, setIsedit] = useState(false);
    const [Showadd, Setshowadd] = useState(true);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;


    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        control,
        watch,
        clearErrors,
    } = useForm<FormData>();
    const [formData, setFormData] = useState<FormData>(defaultData || {
        // spoc_comment: '',
        Return_DateTime: '',
        from_city: '',
        to_city: '',
        departure_date: '',
        Preferred: '',
        class: '',
        Trip_Type: '',
        Flight_Type: '',
        remark: '',
        Is_editable: '',
    });

    //share data to parent
    const handleSave = () => {
        localStorage.removeItem('Flight_formData');
        // localStorage.setItem('Journey_Date',formData.departure_date.toString());
        const formName = `Flight`;
        const ActiveStep = currentStep;
        OnSave(formName, formData, ActiveStep); // send data to parent
    };
    useEffect(() => {
        if (defaultData) {
            setFormData(defaultData);
            if (defaultData?.Is_editable == '1') {
                setIsdisabled(true);
                setIsedit(true);
                Setshowadd(false);
            }
            setFromCityInput(defaultData.from_city); // React state
            setFromCity(defaultData.from_city);
            setValue('from_city', defaultData.from_city);
            setValue('to_city', defaultData.to_city);
            setDepartureDate(defaultData.departure_date)


        }
    }, [defaultData]);

    const Validate = () => {
        let valid = true;
        const error: Partial<FormData> = {};
        if (!formData.Trip_Type) {
            error.Trip_Type = 'Select Trip Type';
            valid = false;
        }
        if (!formData.class) {
            error.class = 'Select Class';
            valid = false;
        }
        if (!formData.from_city) {
            error.from_city = 'Select From City';
            valid = false;
        }
        if (!formData.to_city) {
            error.to_city = 'Select To City';
            valid = false;
        }
        if (!formData.departure_date) {
            error.departure_date = 'Select Departure Date';
            valid = false;
        }
        if (!formData.Preferred) {
            error.Preferred = 'Preferred Flight / Time';
            valid = false;
        }
        if (!formData.remark) {
            error.remark = 'Enter Remark';
            valid = false;
        }
        handleInputChange('Is_editable', '1')
        setInputError(error);
        if (formData.from_city == formData.to_city) {
            Swal.fire({
                // icon: 'warning',
                title: 'Invalid Selection',
                text: 'From City and To City cannot be the same. Please select different locations.',
                confirmButtonText: 'OK',
                customClass: 'sweet-alerts',
            });
            return;
        }
        if (valid) {
            setPreviewModal(true);
        }

    }

    //Inputvalues

    const handleInputChange = (fieldName: string, value: string) => {
        setFormData((prevData) => {
            const updatedData = { ...prevData, [fieldName]: value };
            // Save to localStorage
            localStorage.setItem('Flight_formData', JSON.stringify(updatedData));
            return updatedData;
        });
        setInputError((prev) => ({ ...prev, [fieldName]: '' }))
    };
    useEffect(() => {
        const savedData = localStorage.getItem('Flight_formData');
        if (savedData) {
            setFormData(JSON.parse(savedData));
        }
    }, []);
    //CLass Type
    const handleSelectClass = (e: any) => {
        handleInputChange('class', e)
        setSelectClass(e);
    };

    //Airport options
    useEffect(() => {
        fetchStation();
    }, []);
    const [rowAirport, setRowAirport] = useState<Airport[]>([]);
    const [allAirports, setAllAirports] = useState<any[]>([]); // Store all the fetched airport data
    const [Stationoption, setStationOptions] = useState<StationOption[]>([]);
    const fetchStation = async () => {
        try {
            if (allAirports.length === 0 && access_token) {

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/flights/getAllAirports`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();

                // Check for expected data structure
                const airportData = data.response || []; // Assuming response contains airport data
                const formattedOptions: StationOption[] = airportData.map((station: any) => ({
                    key: station.id,
                    value: `${station.airport_municipality} - ${station.airport_name} (${station.airport_iata_code})`,
                    label: `${station.airport_municipality} - ${station.airport_name} (${station.airport_iata_code})`,
                }));

                setRowAirport(airportData); // Set the array of airport data
                setAllAirports(formattedOptions); // Store all airport data

            }
        } catch (error) {
            // console.error('Error fetching airports:', error);
            // setLoading(false);
        }
    };

    // console.log(rowAirport);


    const [fromCityIsoCountry, setFromCityIsoCountry] = useState(''); // Add this state for ISO country
    const [ToCityIsoCountry, setToCityIsoCountry] = useState(''); // Add this state for ISO country
    const SortAirport = (searchQuery: string, setFromCity: (value: string) => void) => {
        const autocompleteList = document.getElementById('autocomplete-list');
        const searchInput = document.getElementById('searchInput');

        if (!autocompleteList || !searchInput) {
            console.error('Autocomplete list or search input element not found');
            return;
        }

        // Clear previous autocomplete results
        autocompleteList.innerHTML = '';
        const query = String(searchQuery).trim();

        // Return if the search query is empty
        if (!query) {
            autocompleteList.style.display = 'none'; // Hide the dropdown
            return;
        }

        // Ensure rowAirport is defined and is an array
        if (!Array.isArray(rowAirport) || rowAirport.length === 0) {
            console.error('rowAirport is not an array or is undefined:', rowAirport);
            return;
        }

        // Filter the airport data based on the search query
        const filteredData = rowAirport.filter(
            (airport: Airport) =>
                airport.airport_municipality?.toLowerCase().includes(query.toLowerCase()) ||
                airport.airport_iata_code?.toLowerCase().includes(query.toLowerCase())
        );

        // Handle no matching results
        if (filteredData.length === 0) {
            const noResultDiv = document.createElement('div');
            noResultDiv.textContent = 'No results found';
            autocompleteList.appendChild(noResultDiv);
            autocompleteList.style.display = 'block'; // Show the list for "no results"
            return;
        }
        filteredData.forEach((airport: any) => {
            const optionDiv = document.createElement('div');
            optionDiv.textContent = `${airport.airport_municipality} - ${airport.airport_name} (${airport.airport_iata_code})`;

            // Add click event to select the option
            optionDiv.addEventListener('click', () => {
                const selectedText = optionDiv.textContent || '';
                const selectedIsoCountry = airport.airport_iso_country; // Capture the airport_iso_country

                setFromCityInput(selectedText); // React state
                setFromCity(selectedText); // Your external handler
                setValue('from_city', selectedText);
                setFromCityIsoCountry(selectedIsoCountry); // Update state with the selected airport's ISO country
                handleInputChange('from_city', selectedText)
                autocompleteList.innerHTML = ''; // Clear the list after selection
                autocompleteList.style.display = 'none'; // Hide the dropdown
            });

            autocompleteList.appendChild(optionDiv); // Add the option to the list
        });

        autocompleteList.style.display = 'block'; // Show the list if there are results
    };
    const SortAirport2 = (searchQuery: string, setToCity: (value: string) => void) => {
        const autocompleteList2 = document.getElementById('autocomplete-list2');
        const searchInput2 = document.getElementById('searchInput2');

        if (!autocompleteList2 || !searchInput2) {
            console.error('Autocomplete list or search input element not found');
            return;
        }

        // Clear previous autocomplete results
        autocompleteList2.innerHTML = '';
        const query = String(searchQuery).trim();

        // Return if the search query is empty
        if (!query) {
            autocompleteList2.style.display = 'none'; // Hide the dropdown
            return;
        }

        // Ensure rowAirport is defined and is an array
        if (!Array.isArray(rowAirport) || rowAirport.length === 0) {
            console.error('rowAirport is not an array or is undefined:', rowAirport);
            return;
        }

        // Filter the airport data based on the search query
        const filteredData = rowAirport.filter(
            (airport: Airport) =>
                airport.airport_municipality?.toLowerCase().includes(query.toLowerCase()) ||
                airport.airport_iata_code?.toLowerCase().includes(query.toLowerCase())
        );

        // Handle no matching results
        if (filteredData.length === 0) {
            const noResultDiv = document.createElement('div');
            noResultDiv.textContent = 'No results found';
            autocompleteList2.appendChild(noResultDiv);
            autocompleteList2.style.display = 'block'; // Show the list for "no results"
            return;
        }

        // Populate the dropdown with filtered data
        filteredData.forEach((airport: any) => {
            const optionDiv = document.createElement('div');
            optionDiv.textContent = `${airport.airport_municipality} - ${airport.airport_name} (${airport.airport_iata_code})`;

            // Add click event to select the option
            optionDiv.addEventListener('click', () => {
                const selectedText = optionDiv.textContent || '';
                const selectedIsoCountry = airport.airport_iso_country; // Capture the airport_iso_country

                (searchInput2 as HTMLInputElement).value = selectedText; // Set input value
                setToCity(selectedText); // Update state with the selected airport
                setToCityIsoCountry(selectedIsoCountry); // Update state with the selected airport's ISO country
                handleInputChange('to_city', selectedText)
                autocompleteList2.innerHTML = ''; // Clear the list after selection
                autocompleteList2.style.display = 'none'; // Hide the dropdown
            });

            autocompleteList2.appendChild(optionDiv); // Add the option to the list
        });

        autocompleteList2.style.display = 'block'; // Show the list if there are results
    };

    useEffect(() => {
        if (fromCityIsoCountry && ToCityIsoCountry) {
            const flightType = fromCityIsoCountry === 'IN' && ToCityIsoCountry === 'IN' ? 'Domestic' : 'International';
            setFormData((prevValues) => {
                const updatedValues = {
                    ...prevValues,
                    Flight_Type: flightType,
                };
                // Save updated form data in localStorage
                localStorage.setItem('Flight_formData', JSON.stringify(updatedValues));
                return updatedValues;
            });
        } else {
            setFormData((prevValues) => {
                const updatedValues = {
                    ...prevValues,
                    Flight_Type: prevValues.Flight_Type || '', // Default if no flight type
                };
                // Save updated form data in localStorage
                localStorage.setItem('Flight_formData', JSON.stringify(updatedValues));
                return updatedValues;
            });
        }
    }, [fromCityIsoCountry, ToCityIsoCountry]);


    //Departure date
    const convertToISOString = (dateStr: string) => {
        const localDateStr = dateStr.replace(" ", "T") + ":00";
        const localDate = new Date(localDateStr);
        return localDate.toISOString();
    };
    const getCurrentDateTime = () => {
        // const storedDateStr = localStorage.getItem('Journey_Date');
        // if (storedDateStr) {
        //     const journeyDate = new Date(storedDateStr);
        //     journeyDate.setHours(journeyDate.getHours() + 1); // Add 1 hour
        //     return journeyDate.toISOString(); // Return ISO string
        // }
        console.log(new Date().toISOString())
        if (defaultData?.departure_date != null) {
            return convertToISOString(defaultData.departure_date)
        } else {
            return new Date().toISOString(); // Default to now if nothing stored
        }
    };
    const formatDate = (date: any) => {
        // Function to format date as 'Y-m-d H:i'
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    };
    // const onDateChange = (dates: any, dateStr: any, instance: any, field: any) => {
    //     if (dates.length) {
    //         const date = dates[0];
    //         const now = new Date();

    //         // Round minutes to the nearest 5
    //         const roundMinutes = (minutes: number) => Math.ceil(minutes / 5) * 5;

    //         let minTime: Date;

    //         const storedJourneyDateStr = localStorage.getItem('Journey_Date');
    //         if (storedJourneyDateStr) {
    //             const journeyDate = new Date(storedJourneyDateStr);
    //             minTime = new Date(journeyDate.getTime() + 1 * 60 * 60 * 1000); // 1 hour after journey date
    //         } else {
    //             minTime = new Date(now.getTime() + 6 * 60 * 60 * 1000); // default to 6 hours from now
    //         }


    //         const isSameDay = (
    //             date.getDate() === minTime.getDate() &&
    //             date.getMonth() === minTime.getMonth() &&
    //             date.getFullYear() === minTime.getFullYear()
    //         );

    //         let roundedMinutes = roundMinutes(minTime.getMinutes());

    //         // If rounded minutes are 60, increment hour and reset minutes
    //         if (roundedMinutes === 60) {
    //             minTime.setHours(minTime.getHours() + 1);
    //             roundedMinutes = 0;
    //         }
    //         minTime.setMinutes(roundedMinutes);

    //         const minTimeString = `${minTime.getHours()}:${minTime.getMinutes().toString().padStart(2, '0')}`;

    //         // Allow selecting the same date if the time is after or exactly 1 hour after the journey date
    //         if (isSameDay && date.getTime() < minTime.getTime()) {
    //             // If it's the same day and the selected time is before minTime, adjust the time to minTime
    //             date.setHours(minTime.getHours());
    //             date.setMinutes(minTime.getMinutes());
    //             instance.setDate(date, false);
    //         }

    //         instance.set('minTime', isSameDay ? minTimeString : '00:00');

    //         // Round selected date minutes
    //         let selectedMinutes = roundMinutes(date.getMinutes());
    //         if (selectedMinutes === 60) {
    //             date.setHours(date.getHours() + 1);
    //             selectedMinutes = 0;
    //         }
    //         date.setMinutes(selectedMinutes);

    //         const formattedDate = date;
    //         handleInputChange('departure_date', formattedDate);
    //         field.onChange(formattedDate);
    //     }
    // };
    const onDateChange = (dates: any, dateStr: any, instance: any, field: any) => {
        if (dates.length) {
            const date = dates[0];

            // Round minutes to the nearest 5
            const roundMinutes = (minutes: number) => {
                return Math.ceil(minutes / 5) * 5;
            };

            let selectedMinutes = roundMinutes(date.getMinutes());

            // If rounded minutes are 60, increment the hour
            if (selectedMinutes === 60) {
                date.setHours(date.getHours() + 1);
                selectedMinutes = 0;
            }

            date.setMinutes(selectedMinutes);

            // Format and update the field value
            const formattedDate = formatDate(date);
            handleInputChange('departure_date', formattedDate);
            field.onChange(formattedDate);
        }
    };


    const [minDateTo, setMinDateTo] = useState<any | null>(null);

    useEffect(() => {
        if (formData.departure_date) {
            const minDate = formatDateTime(formData.departure_date);
            // Set the minDate to the same day as pickup_time_from
            // minDate.setHours(0, 0, 0, 0);
            setMinDateTo(minDate);
            // console.log(minDate);
        } else {
            setMinDateTo(null); // No min date if pickup_time_from is not set
        }
    }, [formData.departure_date]);
    const formatDateTime = (dateTime: any) => {
        const [date, time] = dateTime.split(' ');
        const [year, month, day] = date.split('-');
        return `${day}-${month}-${year} ${time}`;
    };
    function formatDatePreivew(dateString: any) {
        const date = new Date(dateString);

        const day = date.getDate().toString().padStart(2, '0'); // 01, 02, 03...
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const month = monthNames[date.getMonth()];
        const year = date.getFullYear();

        let hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';

        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'

        return `${day} ${month} ${year}`;
    }


    const handleClear = () => {
        setPreviewModal(false);
    }
    const pickup_dateformat = (dateString: any) => {
        const date = new Date(dateString);

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
        const year = date.getFullYear();

        let hours = date.getHours();
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12; // Convert 0 to 12 for 12-hour clock

        return `${day}-${month}-${year}`;
    }
    return (
        <>
            <div className="mb-5">
                <Transition appear show={Previewmodal} as={Fragment}>
                    <Dialog as="div" open={Previewmodal} onClose={() => { }}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: "50%", margin: "auto" }}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel
                                        as="div"
                                        className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark"
                                    >
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Preview Booking Details</div>
                                            <button
                                                type="button"
                                                className="text-white-dark hover:text-dark"
                                                style={{ color: 'red' }}
                                                onClick={() => { handleClear() }}
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-4">
                                            <>
                                                <div className='mb-2 flex justify-center'>
                                                    <span style={{ fontSize: '12px', color: "green" }}>Please review the booking details before proceeding</span>
                                                </div>
                                                <table>
                                                    <tbody>
                                                        {/* {Employee_admin_id && (
                                                                            <tr>
                                                                                <td className='mb-2 mr-2 preview text-xs title'> Select Booking Reason </td>
                                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.selectReason}</td>
                                                                            </tr>
                                                                        )} */}
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Trip Type</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{formData.Trip_Type}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Select Class</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{formData.class}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>From City</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{formData.from_city}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>To City</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{formData.to_city}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Flight Type</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{formData.Flight_Type}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Departure Date</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{formatDatePreivew(formData.departure_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Preferred Flight / Time</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{formData.Preferred}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </>



                                            <div className="mt-4 flex items-center justify-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-danger danger test2 mr-2"
                                                    onClick={() => { handleClear() }}

                                                >
                                                    Back
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-success button_color test2"
                                                    onClick={(handleSave)}
                                                // disabled={buttonDisabled}
                                                >
                                                    Add
                                                </button>

                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
            <div className="p-2">

                <div className=" bg-white space-y-6">
                    <div className="grid lg:grid-cols-3 gap-1">
                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label htmlFor="horizontalEmail" className="w-1/4 ">
                                Trip Type<span className='text-red-500'>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <div className="autocomplete-container" style={{ position: 'relative' }}>
                                    <select
                                        id="Trip_Type"
                                        className={`form-select input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                        value={formData.Trip_Type}
                                        {...register('Trip_Type', { required: 'Select the Trip type' })}
                                        onChange={(e) => {
                                            handleInputChange('Trip_Type', e.target.value);
                                            clearErrors('Trip_Type');
                                        }}
                                        disabled={Isdisabled}
                                    >
                                        <option value="">--Select--</option>
                                        <option value="One Way">One Way</option>
                                    </select>
                                </div>
                                {InputError.Trip_Type && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.Trip_Type}</div>}
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label htmlFor="horizontalEmail" className="w-1/4 ">
                                Select Class<span className='text-red-500'>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <div className="autocomplete-container" style={{ position: 'relative' }}>
                                    <select
                                        id="class"
                                        className={`form-select input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                        value={formData.class}
                                        {...register('class', { required: 'Select the Class' })}
                                        onChange={(e) => {
                                            handleSelectClass(e.target.value);
                                            clearErrors('class');
                                        }}
                                        disabled={Isdisabled}
                                    >
                                        <option value="">--Select--</option>
                                        <option value="Economy">Economy</option>
                                        <option value="Premium Economy">Premium Economy</option>
                                        <option value="Business">Business</option>
                                    </select>

                                </div>
                                {InputError.class && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.class}</div>}
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label htmlFor="horizontalEmail" className="w-1/4 ">
                                From City<span className='text-red-500'>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <div className="autocomplete-container" style={{ position: 'relative' }}>
                                    <input
                                        type="text"
                                        id="searchInput"
                                        value={formData.from_city} // Set the input's value to the state
                                        placeholder="Enter City"
                                        className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                        {...register('from_city', { required: 'Enter From City' })}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setFromCityInput(val);
                                            // handleInputChange('from_city', e.target.value);
                                            clearErrors('from_city');
                                        }}
                                        autoComplete="off"
                                        // onKeyUp={SortAirport}
                                        disabled={Isdisabled}
                                        onKeyUp={(e) => SortAirport((e.target as HTMLInputElement).value, setFromCity)} />

                                    <div id="autocomplete-list" className="autocomplete-items text-xs"></div>
                                </div>
                                {InputError.from_city && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.from_city}</div>}
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label htmlFor="horizontalEmail" className="w-1/4 ">
                                To City<span className='text-red-500'>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <div className="autocomplete-container" style={{ position: 'relative' }}>
                                    <input
                                        type="text"
                                        id="searchInput2"
                                        // value={FromCity} // Set the input's value to the state
                                        placeholder="Enter City"
                                        className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                        value={formData.to_city}
                                        {...register('to_city', { required: 'Enter To City' })}
                                        onChange={(e) => {
                                            handleInputChange('to_city', e.target.value);
                                            clearErrors('to_city');
                                        }}
                                        autoComplete="off"
                                        disabled={Isdisabled}
                                        onKeyUp={(e) => SortAirport2((e.target as HTMLInputElement).value, setToCity)} />

                                    <div id="autocomplete-list2" className="autocomplete-items text-xs"></div>
                                </div>
                                {InputError.to_city && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.to_city}</div>}
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label htmlFor="horizontalEmail" className="w-1/4 ">
                                Flight Type<span className='text-red-500'>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <div className="autocomplete-container" style={{ position: 'relative' }}>
                                    <input
                                        type='text'
                                        id="Flight_Type"
                                        placeholder="Select Flight Type"
                                        className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                        value={formData.Flight_Type}
                                        readOnly

                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label htmlFor="horizontalEmail" className="w-1/4 ">
                                Departure Date<span className='text-red-500'>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <div className="autocomplete-container" style={{ position: 'relative' }}>
                                    {!Isdisabled ? (
                                        <Controller
                                            name="departure_date"
                                            control={control}
                                            defaultValue="" // Default value
                                            rules={{ required: 'Choose the Pickup Date' }}
                                            render={({ field }) => {
                                                const { onChange, onBlur, name, ref, value } = field;

                                                return (
                                                    <Flatpickr
                                                        options={{
                                                            // enableTime: true,
                                                            dateFormat: 'd-m-Y', // Use DD-MM-YYYY format
                                                            // time_24hr: true, // Use 24-hour format
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            // minDate: getCurrentDateTime(),
                                                            minDate: "today",
                                                            onChange: (dates, dateStr, instance) => onDateChange(dates, dateStr, instance, field),
                                                        }}
                                                        value={formData.departure_date} // Set value once
                                                        placeholder="DD-MM-YYYY"
                                                        className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                                        onChange={onChange} // Set onChange
                                                        onBlur={onBlur} // Set onBlur
                                                        name={name} // Set name
                                                        ref={ref} // Set ref
                                                    />
                                                );
                                            }} />
                                    ) : (
                                        <div className="form-input input-length pt-1 text-gray-500">{pickup_dateformat(defaultData?.departure_date)}</div>
                                    )}

                                </div>
                                {InputError.departure_date && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.departure_date}</div>}
                            </div>
                        </div>



                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label htmlFor="horizontalEmail" className="w-1/4 ">
                                Preferred Flight / Time<span className='text-red-500'>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <div className="autocomplete-container" style={{ position: 'relative' }}>
                                    <input
                                        id="Preferred"
                                        type="text"
                                        placeholder="Preferred Flight"
                                        className={`textarea input-length ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                        value={formData.Preferred}
                                        {...register('Preferred', { required: 'Enter the Preferred Flight' })}
                                        onChange={(e) => {
                                            // const value = e.target.value;
                                            // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                            handleInputChange('Preferred', e.target.value);
                                            // handleInputChange('Preferred', e.target.value);
                                            clearErrors('Preferred');
                                        }}
                                        autoComplete='off'
                                        disabled={Isdisabled}
                                    />
                                </div>
                                {InputError.Preferred && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.Preferred}</div>}
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label htmlFor="horizontalEmail" className="w-1/4 ">
                                Remark<span className='text-red-500'>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <div className="autocomplete-container" style={{ position: 'relative' }}>
                                    <input
                                        id="Remark"
                                        type="text"
                                        placeholder="Remark"
                                        className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                        value={formData.remark}
                                        {...register('remark', { required: 'Enter the preferred Bus' })}
                                        onChange={(e) => {
                                            const value = e.target.value;
                                            const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                            handleInputChange('remark', alphanumericValue);
                                            clearErrors('remark');
                                        }}
                                        autoComplete='off'
                                        disabled={Isdisabled}
                                    />
                                </div>
                                {InputError.remark && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.remark}</div>}
                            </div>
                        </div>
                    </div>
                    {Isedit && !Showadd && (
                        <div className="flex justify-end mt-1">

                            <button
                                type="button"
                                onClick={() => { setIsdisabled(false), Setshowadd(true) }}
                                className="btn btn-primary button_color text-white px-4 py-2 rounded"
                            >
                                Edit
                            </button>
                        </div>
                    )}

                    {Showadd && (
                        <div className="flex justify-end mt-1">

                            <button
                                type="button"
                                onClick={Validate}
                                className="btn btn-primary button_color text-white px-4 py-2 rounded"
                            >
                                Add
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
});
export default Flightform