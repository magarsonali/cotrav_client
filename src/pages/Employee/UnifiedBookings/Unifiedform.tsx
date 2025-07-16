import React, { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { API_BASE_URL } from '../../API';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
import Select, { SingleValue } from 'react-select';
import LocalForm from './LocalBookingform';
import Outstation from './Outstationbookingform';
import Busform from './BusBookingform';
import { faAngleLeft, faAngleRight, faCheck, faDeleteLeft, faLeftLong, faPen, faRightLong, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Trainform from './TrainBookingform';
import Hotelform from './HotelBookingform';
import Flightform from './FlightBookingform';
import { Controller, useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import { ReactSortable } from 'react-sortablejs';

interface Travelpolicy {
    taxi_budget: string;
    bus_budget: string;
    flight_budget: string;
    hotel_budget: string;
    train_budget: string;
    hotel_eligibility_meal: string;
    hotel_eligibility_tier: string;
    flight_eligibility: string;
    taxi_eligibility: string;
    train_eligibility: string;
    bus_eligibilty: string;
    taxi_city_names: string;
    hotel_categories: string;
    hotel_city_names: string;
    train_support_email: string;
    bus_support_email: string;
    cab_support_email: string;
    flight_support_email: string;
    hotel_support_email: string;
    band_remark: string;
    hotel_travelpolicy: string;
    flight_travelpolicy: string;
    taxi_travelpolicy: string;
    train_travelpolicy: string;
    bus_travelpolicy: string;
}
interface codeOption {
    value: string;
    label: string;
}
interface FormData {
    reason_booking: string;
    ass_code: string;
}
interface ItemInterface {
    id: string;
    name: string;
}
const Masterbookingform = React.memo(() => {
    const navigate = useNavigate();
    const access_token = localStorage.getItem('access_token');
    const currentRole = localStorage.getItem('currentRole');
    const user_type = localStorage.getItem('userRole');
    const admin_id = localStorage.getItem(`${currentRole}_admin_id`) || '';
    const subgroup_id = localStorage.getItem('employee_subgroup_id') || '';
    const group_id = localStorage.getItem('employee_group_id') || '';
    const employee_mail = localStorage.getItem('userEmail') || '';
    const employee_id = localStorage.getItem(`${currentRole}_userID`) || '';
    const userName = localStorage.getItem(`${currentRole}_userName`) || '';
    const employee_contact = localStorage.getItem('contact') || '';
    const employee_is_bus = localStorage.getItem('employee_is_bus') || '';
    const employee_is_flight = localStorage.getItem('employee_is_flight') || '';
    const employee_is_hotel = localStorage.getItem('employee_is_hotel') || '';
    const employee_is_local = localStorage.getItem('employee_is_local') || '';
    const employee_is_outstation = localStorage.getItem('employee_is_outstation') || '';
    const employee_is_radio = localStorage.getItem('employee_is_radio') || '';
    const employee_is_train = localStorage.getItem('employee_is_train') || '';
    const company_name = localStorage.getItem(`${currentRole}_company_name`) || '';
    const has_assessment_codes = localStorage.getItem(`${currentRole}_has_assessment_code`) || '';
    const has_project_code = localStorage.getItem(`${currentRole}_has_project_code`) || '';
    const [travelpolicy, setTravelpolicy] = useState<Travelpolicy>();
    const [selectedServiceTypes, setSelectedServiceType] = useState<any[]>([]);
    const [Modal1, setModal1] = useState(false);
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const Employee_Band = localStorage.getItem('band') || '';
    const Employee_designation = localStorage.getItem(`${currentRole}_designation`) || '';
    const employee_department = localStorage.getItem(`${currentRole}_department`) || '';
    const Gender = localStorage.getItem(`${currentRole}_gender`) || '';
    const has_auth_level = localStorage.getItem('employee_has_auth_level');
    const [currentStep, setCurrentStep] = useState(0);
    const selectRef = useRef<HTMLSelectElement | null>(null);
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
    const [editIndex, setEditIndex] = useState<number | null>(null);
    const [editedValue, setEditedValue] = useState('');
    const [InputError, setInputError] = useState<Partial<FormData>>({});
    const [Previewmodal, setPreviewModal] = useState(false);
    const [completedSteps, setCompletedSteps] = useState<{ [key: number]: boolean }>({});
    const [savedstep, setSavedstep] = useState<{ [key: number]: boolean }>({});
    const [formsData, setFormsData] = useState<{ formName: string; data: any }[]>([]);

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        control,
        watch,
        clearErrors,
    } = useForm();
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body["main color"]);

        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body["Hover-color"]);
        document.documentElement.style.setProperty('--variable--fontFamily',font_family);
    }


    //Input 
    const [inputValues, setInputValues] = useState({
        ass_code: '',
        reason_booking: '',
    })
    const handleInputChange = (name: keyof FormData, value: string) => {
        setInputValues({
            ...inputValues,
            [name]: value,
        });
        setInputError((prev) => ({
            ...prev,
            [name]: '',
        }))
    };

    // SELECT TRAVEL PROCESS DROPDOWN
    const serviceTypeOptions: any = [
        { label: 'Local', value: 'Local' },
        { label: 'Outstation', value: 'Outstation' },
        { label: 'Bus', value: 'Bus' },
        { label: 'Train', value: 'Train' },
        { label: 'Hotel', value: 'Hotel' },
        { label: 'Flight', value: 'Flight' },
    ]

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        if (value) {
            setSelectedOptions((prev) => {
                const updatedOptions = [...prev, value];

                // After adding the new option, check if all previous steps are completed
                const allPreviousCompleted = updatedOptions
                    .slice(0, updatedOptions.length - 1)
                    .every((_, idx) => completedSteps[idx]);

                if (allPreviousCompleted) {
                    // Jump directly to the new form step (last index)
                    setCurrentStep(updatedOptions.length - 1);
                }

                return updatedOptions;
            });

            // Reset the select dropdown
            e.target.value = "";
        }
    };

    const handleRemove = (indexToRemove: number) => {
        setSelectedOptions((prevOptions) => {
            const removedOption = prevOptions[indexToRemove];
            localStorage.removeItem(`${removedOption}_formData`);

            // Filter out the removed option
            const newOptions = prevOptions.filter((_, index) => index !== indexToRemove);

            // Determine the new current step after removal
            setCurrentStep((prevStep) => {
                // If we're removing the last option, reset to 0
                if (newOptions.length === 0) {
                    return 0;  // No options left, reset to the first step
                }

                // If the current step is the one removed, adjust it
                if (prevStep === indexToRemove) {
                    // If there are remaining options, set the step to the last option, else first option
                    return newOptions.length === 0 ? 0 : Math.min(indexToRemove, newOptions.length - 1);
                }

                // If the removed option was before the current step, decrement the step
                if (indexToRemove < prevStep) {
                    return prevStep - 1;
                }

                return prevStep; // If step is unaffected, keep it as is
            });

            setSavedstep((prev) => {
                const updated = { ...prev };
                delete updated[indexToRemove];
                return updated;
            });

            setCompletedSteps((prev) => {
                const updated = { ...prev };
                delete updated[indexToRemove];
                return updated;
            });

            return newOptions;
        });

        setFormsData((prev) => prev.filter((_, index) => index !== indexToRemove));
    };




    //Data fromchild to parent

    useEffect(() => {
        if (
            selectedOptions.length > 0 &&
            currentStep >= 0 &&
            currentStep < selectedOptions.length
        ) {
            return;
        }

        if (selectedOptions.length === 0) {
            setCurrentStep(-1);
        } else {
            setCurrentStep(0);
        }
    }, [selectedOptions, currentStep]);

    const moveLeft = (index: number) => {
        if (index === 0) return;
        const newOptions = [...selectedOptions];
        [newOptions[index - 1], newOptions[index]] = [newOptions[index], newOptions[index - 1]];
        setSelectedOptions(newOptions);
    };

    const moveRight = (index: number) => {
        if (index === selectedOptions.length - 1) return;
        const newOptions = [...selectedOptions];
        [newOptions[index + 1], newOptions[index]] = [newOptions[index], newOptions[index + 1]];
        setSelectedOptions(newOptions);
    };

    const getFormName = (option: string, index: number): string => {
        // Count how many times this option appears before the current index
        const sameOptionsBefore = selectedOptions.slice(0, index).filter(opt => opt === option).length;
        return `${option}_${sameOptionsBefore + 1}`;
    };

 const handleFormSave = useCallback((formName: any, data: any, activeStep: number) => {
    setFormsData((prevFormsData) => {
        const updated = [...prevFormsData];

        // Check if there's already a form saved at activeStep
        if (updated[activeStep]) {
            updated[activeStep] = {
                formName: updated[activeStep].formName, // Keep existing form name
                data,
            };
        } else {
            // Count existing forms with the same formName prefix
            const count = prevFormsData.filter(form => form.formName.startsWith(formName)).length + 1;
            const numberedFormName = `${formName}_${currentStep}`;

            // Insert new entry at the correct step index
            updated[activeStep] = {
                formName: numberedFormName,
                data,
            };
        }

        return updated;
    });

    setSavedstep((prev) => ({
        ...prev,
        [activeStep]: true,
    }));

    setCompletedSteps((prev) => ({
        ...prev,
        [activeStep]: true,
    }));

    const isLastStep = activeStep === selectedOptions.length - 1;

    if (isLastStep) {
        validate(); // Submit
    } else {
        const nextUncompletedStep = selectedOptions.findIndex(
            (_, index) => !completedSteps[index] && index > activeStep
        );

        if (nextUncompletedStep !== -1) {
            setCurrentStep(nextUncompletedStep);
        } else {
            setCurrentStep(activeStep + 1);
        }
    }
},  [formsData, currentStep, selectedOptions, completedSteps]);

    console.log(formsData)
    const currentFormKey = selectedOptions[currentStep]?.toLowerCase();

    const currentFormEntry = formsData[currentStep];
    const currentFormData = currentFormEntry?.data || {};
    const BookingForms: any = {
        Local: () => <LocalForm OnSave={handleFormSave} defaultData={currentFormData} currentStep={currentStep}/>,
        Outstation: () => <Outstation OnSave={handleFormSave} defaultData={currentFormData} currentStep={currentStep}/>,
        Bus: () => <Busform OnSave={handleFormSave} defaultData={currentFormData} currentStep={currentStep}/>,
        Train: () => <Trainform OnSave={handleFormSave} defaultData={currentFormData} currentStep={currentStep}/>,
        Hotel: () => <Hotelform OnSave={handleFormSave} defaultData={currentFormData} currentStep={currentStep}/>,
        Flight: () => <Flightform OnSave={handleFormSave} defaultData={currentFormData} currentStep={currentStep}/>,
    };



    //Project Code
    useEffect(() => {
        fetchCode();
    }, []);
    const [codeoptions, setcodeOptions] = useState<codeOption[]>([]);
    const fetchCode = async () => {
        try {
            if (access_token && admin_id && user_type) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user_type', user_type);
                formData.append('admin_id', admin_id);
                // formData.append('show_all_assessment_codes',show_all_assessment_codes);

                const response = await fetch(`${API_BASE_URL}/getAllCodesByServiceDate`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.AssCodes;
                const formatted: codeOption[] = data.response.AssCodes.map((Assessment: any) => ({
                    key: Assessment.id,
                    value: `${Assessment.assessment_code}`,
                    label: `${Assessment.assessment_code}`,
                }));
                setcodeOptions(formatted); // Set the fetched cities to state
            }
        } catch (error) {
            // console.error('Error fetching :', error);
        }
    };
    const handleCodeChange = (selectedOption: SingleValue<codeOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, ass_code: selectedOption.value });
            setInputError((prev) => ({ ...prev, ass_code: '' }))
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, ass_code: '' });
        }
    };


    const formatToYYYYMMDD_HHMMSS = (dateInput: string) => {
        const date = new Date(dateInput);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');

        return `${year}-${month}-${day} ${hours}:${minutes}`;

    };

    const hotelDateFormat = (dateInput: string) => {
        return moment(dateInput, 'DD-MM-YYYY hh:mm A').format('YYYY-MM-DD HH:mm ');
    };

    const FlightdateFormat = (dateInput: string) => {
        const date = new Date(dateInput);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0'); // months are 0-based
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }

    const formatDatesInFormData = (formDataArray: any[]) => {
        return formDataArray.map((entry) => {

            const newEntry = { ...entry };
            if (newEntry.formName && newEntry.formName.includes("Hotel") && newEntry.data) {
                const fields = ['check_in', 'check_out'];
                // console.log()
                fields.forEach((field) => {
                    if (newEntry.data[field]) {
                        try {
                            newEntry.data[field] = hotelDateFormat(newEntry.data[field]);
                        } catch (e) {
                            console.warn('Could not format departure_date', e);
                        }
                    }
                })
            }
            if (newEntry.formName && newEntry.formName.includes("Flight") && newEntry.data) {
                if (newEntry.data.departure_date) {
                    try {
                        newEntry.data.departure_date = FlightdateFormat(newEntry.data.departure_date);
                    } catch (e) {
                        console.warn('Could not format departure_date', e);
                    }
                }
            }

            if (newEntry.data) {
                const fieldsToFormat = ['pickup_time_from', 'pickup_time_to', 'pickupDateTime'];

                fieldsToFormat.forEach((field) => {
                    if (newEntry.data[field]) {
                        try {
                            newEntry.data[field] = formatToYYYYMMDD_HHMMSS(newEntry.data[field]);
                        } catch (e) {
                            console.warn(`Could not format field "${field}"`, e);
                        }
                    }
                });
            }

            return newEntry;
        });
    };

    //validation
    const validate = () => {
        let valid = true;
        const error: Partial<FormData> = {};
        if (!inputValues.reason_booking) {
            error.reason_booking = 'Enter Remark',
                valid = false
        }
        if (has_assessment_codes == '1' || has_project_code == '1') {
            if (!inputValues.ass_code) {
                error.ass_code = " Select Project Code",
                    valid = false
            }
        } else {
            if (!inputValues.ass_code) {
                error.ass_code = " Enter Project Code",
                    valid = false
            }
        }
        setInputError(error);
        if (valid) {
            setPreviewModal(true);
        }
    }
    const Submit = async () => {

        if (access_token) {
            const updatedFormData = formatDatesInFormData(formsData);
            // console.log(updatedFormData);

            const FormData = new URLSearchParams();
            // console.log(access_token)
            FormData.append('access_token', access_token);
            FormData.append('admin_id', admin_id);
            FormData.append('user', 'Employee');
            FormData.append('group_id', group_id);
            FormData.append('subgroup_id', subgroup_id);
            FormData.append('reason_booking', inputValues.reason_booking);
            FormData.append('ass_code', inputValues.ass_code);
            FormData.append('has_single_employee', '1');
            FormData.append('no_of_seats', '1');
            FormData.append('send_sms', '1');
            FormData.append('send_email', '1');
            FormData.append('is_cotrav_taxivaxi', '1');
            FormData.append('travel_plan', JSON.stringify(selectedOptions))
            FormData.append('Booking_details', JSON.stringify(updatedFormData));
            console.log(FormData.toString())
            // FormData.forEach((val, key) => {

            //     console.log(key + ":" + val)
            // })
            // console.log(formsData)
            const confirmation = await Swal.fire({
                title: 'Confirm Booking',
                html: '<span style="color: green;">Are you sure you want to add the booking?</span>',
                // text: 'Are you sure you want to add the flight booking?',
                // icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#008000',
                cancelButtonColor: '#d33',
                cancelButtonText: 'No, cancel!',
                confirmButtonText: 'Yes, confirm!',
                customClass: 'sweet-alerts',
            });
            setPreviewModal(false);
            if (confirmation.isConfirmed) {
                const response = await fetch(`${API_BASE_URL}/masterbookings/addMasterBooking`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: FormData.toString(),
                });

                const data = await response.json();
                // console.log(data)
                if (response.ok && data.success === '1') {
                    const message = data.response.Message;
                    // console.log(message);
                    // localStorage.removeItem('Journey_Date')
                    navigate('/Employee/UnifiedBooking', { state: { message, selectedIndex: 1 } });
                } else {
                    const message2 = data.error;
                    alert(message2);
                    //  navigate('/Spoc/Bus', { state: { message2 } });
                }
            }
        }
    }

    // TRAVEL POLICY
    useEffect(() => {

        fetchData3();
    }, []);
    const fetchData3 = async () => {
        try {

            if (access_token) {

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('admin_id', admin_id)
                const response = await fetch(`${API_BASE_URL}/policies/allTravelPolicy`, {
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
                const data = responseData.result;
                setTravelpolicy(data);
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };


    const handleservicetype = (selectedoptions: any) => {
        setSelectedServiceType(selectedoptions);
        // console.log("Selected immediately:", selectedServiceTypes);
    }

    const handleClear = () => {
        setModal1(false)
        setPreviewModal(false)
    }
    const handleTrvaelPolicy = () => {
        setModal1(true);
    }

    function formatDatePreivew(input: any) {
        const date = new Date(input);

        // Format day, month, year
        const day = date.getDate();
        const month = date.toLocaleString('en-US', { month: 'short' });
        const year = date.getFullYear();

        // Format time
        const hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const period = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12; // Convert 24-hour to 12-hour format

        return `${day} ${month} ${year} | ${formattedHours}:${minutes} ${period}`;
    }
    function formatFlightPreivew(input: any) {
        const date = new Date(input);

        // Format day, month, year
        const day = date.getDate();
        const month = date.toLocaleString('en-US', { month: 'short' });
        const year = date.getFullYear();

        // Format time
        const hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const period = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12; // Convert 24-hour to 12-hour format

        return `${day} ${month} ${year} `;
    }

    function formatHotelDateTime(dateTimeString: any) {
        const [datePart, timePart, ampm] = dateTimeString.split(' ');

        const [day, month, year] = datePart.split('-');
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const monthName = monthNames[parseInt(month, 10) - 1];

        return `${day} ${monthName} ${year} | ${timePart} ${ampm}`;
    }

    const capitalizeFirstLetter = (text: string | null | undefined) => {
        if (!text) return 'NA'; // Handle null/undefined cases
        return text.charAt(0).toUpperCase() + text.slice(1);
    }


    //Project code styling
    const selectStyles = {
        option: (styles: any, { isSelected }: any) => ({
            ...styles,
            fontSize: 10, // Change font size
            color: isSelected ? 'black' : 'black', // Change text color
            backgroundColor: isSelected ? 'lightgray' : 'white', // Change background color
        }),
        singleValue: (styles: any) => ({
            ...styles,
            fontSize: 10,
            color: 'black', // Change text color of selected option in input box
        }),

    };
    // console.log(selectedOptions)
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
                                                <table className='w-full'>
                                                    <tbody>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Employee details</td>
                                                            <td colSpan={2} className='mb-2 mr-2 preview text-xs'>{userName}({employee_contact})</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'> Project Code</td>
                                                            <td colSpan={2} className='mb-2 mr-2 preview text-xs'>{inputValues.ass_code}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Remark</td>
                                                            <td colSpan={2} className='mb-2 mr-2 preview text-xs'>{inputValues.reason_booking}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Travel</td>
                                                            <td colSpan={2} className='mb-2 mr-2 preview text-xs'>{selectedOptions.join(', ')}</td>
                                                        </tr>

                                                        {formsData.map((Data, index) => (
                                                            <React.Fragment key={index}>
                                                                <tr>
                                                                    <td colSpan={3} className="mb-2 mr-2 p-0 preview text-xs title" style={{ textAlign: 'center' }}>
                                                                        <span>
                                                                            {capitalizeFirstLetter(Data.formName
                                                                                .split(/[\d_]+/)
                                                                                .filter(Boolean)
                                                                                .filter((item, index, arr) => arr.indexOf(item) === index)
                                                                                .join(' '))}
                                                                        </span>
                                                                    </td>
                                                                </tr>
                                                                {Data.formName.includes('Local') && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>Pickup Location :</strong> {Data.data.pickupLocation}</td>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>Drop Location :</strong> {Data.data.dropLocation||'NA'}</td>
                                                                        <td colSpan={2} className="mb-2 mr-2 preview text-xs "><strong>Pickup Date :</strong> {formatDatePreivew(Data.data.pickupDateTime)}</td>
                                                                    </tr>
                                                                )}
                                                                {Data.formName.includes('Outstation') && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>Pickup Location :</strong> {Data.data.pickupLocation}</td>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>Drop Location :</strong> {Data.data.dropLocation}</td>
                                                                        <td colSpan={2} className="mb-2 mr-2 preview text-xs "><strong>Pickup Date :</strong> {formatDatePreivew(Data.data.pickupDateTime)}</td>
                                                                    </tr>
                                                                )}
                                                                {Data.formName.includes('Bus') && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>Pickup City :</strong> {Data.data.pickupLocation}</td>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>Drop City :</strong> {Data.data.dropLocation}</td>
                                                                        <td className="mb-2 mr-2 preview text-xs "><strong>Pickup Date :</strong> {formatDatePreivew(Data.data.pickup_time_from)}</td>
                                                                    </tr>
                                                                )}
                                                                {Data.formName.includes('Train') && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>From Station :</strong> {Data.data.from_station}</td>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>To Station :</strong> {Data.data.to_station}</td>
                                                                        <td className="mb-2 mr-2 preview text-xs "><strong>Pickup Date :</strong> {formatDatePreivew(Data.data.pickup_time_from)}</td>
                                                                    </tr>
                                                                )}
                                                                {Data.formName.includes('Hotel') && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>Visiting City :</strong> {Data.data.Location}</td>
                                                                        <td className="mb-2 mr-2 preview text-xs "><strong>Check-In Date :</strong> {formatHotelDateTime(Data.data.check_in)}</td>
                                                                        <td className="mb-2 mr-2 preview text-xs "><strong>Check-Out Date :</strong> {formatHotelDateTime(Data.data.check_out)}</td>
                                                                    </tr>
                                                                )}
                                                                {Data.formName.includes('Flight') && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>From City :</strong> {Data.data.from_city}</td>
                                                                        <td className="mb-2 mr-2 preview text-xs "> <strong>To City :</strong> {Data.data.to_city}</td>
                                                                        <td className="mb-2 mr-2 preview text-xs "><strong>Departure Date :</strong> {formatFlightPreivew(Data.data.departure_date)}</td>
                                                                    </tr>
                                                                )}
                                                            </React.Fragment>
                                                        ))}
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
                                                    onClick={(Submit)}
                                                // disabled={buttonDisabled}
                                                >
                                                    Submit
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
            <div className="mb-5">
                <Transition appear show={Modal1} as={Fragment}>
                    <Dialog as="div" open={Modal1} onClose={() => { }}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4">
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
                                            <div className="text-sm font-bold">Travel Policy Overview</div>
                                            <button
                                                type="button"
                                                className="text-white-dark hover:text-dark"
                                                style={{ color: 'red' }}
                                                onClick={() => {
                                                    handleClear();
                                                }}
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-4">
                                            <p className="text-sm font-semibold">Welcome, {userName}!</p>
                                            <p className="text-xs font-medium">
                                                Band: <span className="font-bold">{Employee_Band}</span> |
                                                Designation: <span className="font-bold">{Employee_designation}</span>
                                            </p>
                                            {travelpolicy && (
                                                < p className='text-xs'>
                                                    Remark :  <span className='text-xs'>{travelpolicy.band_remark}</span>
                                                </p>
                                            )}
                                            <p className="text-xs">
                                                Here’s a snapshot of your travel policy as defined by <span className="font-bold">{company_name}</span>. These guidelines ensure your travel bookings
                                                comply with your organization’s policies while leveraging the seamless booking experience powered by <span className="font-bold">{company_name}</span>
                                            </p>

                                            <h6 className="font-semibold text-sm mt-2">Your Travel Policy Details</h6>
                                            {/* <br></br> */}
                                            <table className="table-auto w-full">
                                                {travelpolicy && (
                                                    <tbody className="">
                                                        <tr className="">
                                                            <th className="border border-gray-300 text-xs text-white theme_color px-4 py-2 align-left">Booking Type</th>
                                                            <th className="border border-gray-300 text-xs text-white theme_color px-4 py-2 align-right">Maximum Budget Allowed</th>
                                                            <th className="border border-gray-300 text-xs text-white theme_color px-2 py-2 align-left">Eligibility/Details</th>
                                                        </tr>
                                                        {employee_is_hotel && (
                                                            <tr>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">Accommodation</td>
                                                                <td className="border border-gray-300 text-xs px-4 py-2 align-right">{travelpolicy.hotel_budget || "NA"}</td>
                                                                <td className="border border-gray-300 text-xs px-2 py-2">{travelpolicy.hotel_eligibility_tier || "NA"} : {travelpolicy.hotel_city_names || "NA"}<br /> {travelpolicy.hotel_categories || "NA"} <br /> Meal : {travelpolicy.hotel_eligibility_meal || "NA"}</td>
                                                            </tr>
                                                        )}
                                                        {employee_is_flight && (
                                                            <tr>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">Flights</td>
                                                                <td className="border border-gray-300 text-xs px-4 py-2 align-right">{travelpolicy.flight_budget || "NA"}</td>
                                                                <td className="border border-gray-300 text-xs px-2 py-2">{travelpolicy.flight_eligibility || "NA"}</td>
                                                            </tr>
                                                        )}
                                                        {(employee_is_local || employee_is_outstation || employee_is_radio) && (
                                                            <tr>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">Cab/Car Rentals</td>
                                                                <td className="border border-gray-300 text-xs px-4 py-2 align-right">{travelpolicy.taxi_budget || "NA"}</td>
                                                                <td className="border border-gray-300 text-xs px-2 py-2">{travelpolicy.taxi_eligibility || "NA"} ({travelpolicy.taxi_city_names || "NA"})</td>
                                                            </tr>
                                                        )}
                                                        {employee_is_train && (
                                                            <tr>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">Train Travel</td>
                                                                <td className="border border-gray-300 text-xs px-4 py-2 align-right">{travelpolicy.train_budget || "NA"}</td>
                                                                <td className="border border-gray-300 text-xs px-2 py-2">{travelpolicy.train_eligibility || "NA"}</td>
                                                            </tr>
                                                        )}
                                                        {employee_is_bus && (
                                                            <tr>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">Bus Travel</td>
                                                                <td className="border border-gray-300 text-xs px-4 py-2 align-right">{travelpolicy.bus_budget || "NA"}</td>
                                                                <td className="border border-gray-300 text-xs px-2 py-2">{travelpolicy.bus_eligibilty || "NA"}</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                )}
                                            </table>

                                            <h6 className="font-semibold mt-2">Important Notes</h6>
                                            <ul className="text-xs list-disc pl-5">
                                                <li>
                                                    These policies are set by <span className="font-bold">{company_name}</span> and enforced through <span className="font-bold">{company_name}</span> to ensure
                                                    compliance and convenience.
                                                </li>
                                                <li>
                                                    For exceptions or special approvals, kindly contact your Travel Manager or the Approvals Team at <span className="font-bold">{company_name}</span>.
                                                </li>
                                                <li>
                                                    All bookings made through the portal are monitored for alignment with your company policy to enable smooth
                                                    approvals and reimbursements.
                                                </li>
                                            </ul>
                                            <h6 className="font-semibold mt-2">Need Help?</h6>
                                            <p className="text-xs">
                                                For support with booking or understanding your travel policy, feel free to reach out to your{' '}
                                                <span className="font-bold"> {company_name} Relationship Manage</span> or <span className="font-bold">Support Team at </span>:
                                            </p>
                                            <table className="table-auto w-full mt-2">
                                                {travelpolicy && (
                                                    <>
                                                        {employee_is_flight && (
                                                            <tr className="">
                                                                <th className="border border-gray-300 text-xs px-4 py-2">Flight</th>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">{travelpolicy.flight_support_email}</td>

                                                            </tr>
                                                        )}
                                                        {employee_is_hotel && (
                                                            <tr className="">
                                                                <th className="border border-gray-300 text-xs px-4 py-2">Hotel</th>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">{travelpolicy.hotel_support_email}</td>

                                                            </tr>
                                                        )}
                                                        {(employee_is_local || employee_is_outstation || employee_is_radio) && (
                                                            <tr className="">
                                                                <th className="border border-gray-300 text-xs px-4 py-2">Cab</th>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">{travelpolicy.cab_support_email}</td>

                                                            </tr>
                                                        )}
                                                        {(employee_is_bus || employee_is_train) && (
                                                            <tr className="">
                                                                <th className="border border-gray-300 text-xs px-4 py-2">Bus/Train</th>
                                                                {travelpolicy.bus_support_email === travelpolicy.train_support_email ? (
                                                                    <td className="border border-gray-300 text-xs px-4 py-2">{travelpolicy.bus_support_email}</td>
                                                                ) : (
                                                                    <td className="border border-gray-300 text-xs px-4 py-2">{travelpolicy.bus_support_email}<br />{travelpolicy.train_support_email}</td>
                                                                )}

                                                            </tr>
                                                        )}
                                                    </>
                                                )}
                                            </table>

                                            <p className='text-xs text-center mt-2'>Travel responsibly and enjoy your journey!</p>

                                            <div className="mt-4 flex items-center justify-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-danger danger test2 mr-2"
                                                    onClick={() => {
                                                        handleClear();
                                                    }}
                                                >
                                                    Close
                                                </button>
                                                {/* <button type="button" className="btn btn-success success test2" onClick={OnSubmit} disabled={buttonDisabled}>
                                                            Confirm
                                                        </button> */}
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
            <div className='panel'>
                <>
                    <div className='flex justify-center '>
                        <h5 className="heading_text font-bold dark:text-white-light ml-2">ADD UNIFIED BOOKING</h5>
                    </div>
                    <form className="p-6 bg-white space-y-6">

                        <div className="grid lg:grid-cols-2 gap-1">

                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Employee ID
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <div className="autocomplete-container" style={{ position: 'relative' }}>
                                        <input
                                            type="text"
                                            id="searchInput"
                                            placeholder="Employee Id"
                                            className="form-input "
                                            value={employee_id}
                                            readOnly
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Employee Name
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <div className="autocomplete-container" style={{ position: 'relative' }}>
                                        <input
                                            type="text"
                                            id="searchInput"
                                            value={userName || "NA"} // Set the input's value to the state
                                            placeholder="Employee Name"
                                            className="form-input "
                                            autoComplete='off'
                                            readOnly
                                        />
                                    </div>


                                </div>
                            </div>

                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Employee Email
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <div className="autocomplete-container" style={{ position: 'relative' }}>
                                        <input
                                            type="text"
                                            id="searchInput"
                                            value={employee_mail || 'NA'} // Set the input's value to the state
                                            placeholder="Employee Email"
                                            className="form-input "
                                            autoComplete='off'
                                            readOnly
                                        />
                                    </div>


                                </div>
                            </div>

                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Employee Contact
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <div className="autocomplete-container" style={{ position: 'relative' }}>
                                        <input
                                            type="text"
                                            id="searchInput"
                                            value={employee_contact || 'NA'} // Set the input's value to the state
                                            placeholder="Employee Contact"
                                            className="form-input "
                                            autoComplete='off'
                                            readOnly
                                        />
                                    </div>


                                </div>
                            </div>
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Employee Department
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <div className="autocomplete-container" style={{ position: 'relative' }}>
                                        <input
                                            type="text"
                                            id="searchInput"
                                            value={employee_department || "NA"} // Set the input's value to the state
                                            placeholder="Employee Department"
                                            className="form-input "
                                            autoComplete='off'
                                            readOnly
                                        />
                                    </div>


                                </div>
                            </div>
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Employee Gender
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <div className="autocomplete-container" style={{ position: 'relative' }}>
                                        <input
                                            type="text"
                                            id="searchInput"
                                            value={Gender || 'NA'} // Set the input's value to the state
                                            placeholder="Employee Gender"
                                            className="form-input "
                                            autoComplete='off'
                                            readOnly
                                        />
                                    </div>


                                </div>
                            </div>
                        </div>


                        <div className="grid lg:grid-cols-2 gap-1">

                            {has_assessment_codes ? (
                                <div className="flex flex-row items-center w-full gap-4 ">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Assessment Code<span className='text-red-500'>*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                            name="assessment_code"
                                            control={control}
                                            rules={{ required: 'Select the Assessment Code' }}
                                            render={({ field }) => (
                                                <Select
                                                    id="assessment_code"
                                                    className="Select input text-white-dark"
                                                    value={codeoptions.find(option => option.value === inputValues.ass_code)}
                                                    onChange={(selectedOption: any) => { handleCodeChange(selectedOption, 'ass_code'), field.onChange(selectedOption); clearErrors('ass_code') }}
                                                    options={codeoptions}
                                                    isClearable
                                                    isSearchable
                                                    placeholder="--Select--"
                                                    classNamePrefix="select"

                                                    styles={selectStyles}
                                                />
                                            )}
                                        />
                                        {InputError.ass_code && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.ass_code}</div>}
                                    </div>
                                </div>
                            ) : has_project_code == '1' ? (
                                <div className="flex flex-row items-center w-full gap-4 ">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Project Code<span className='text-red-500'>*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                            name="assessment_code"
                                            control={control}
                                            rules={{ required: 'Select the Project Code' }}
                                            render={({ field }) => (
                                                <Select
                                                    id="assessment_code"
                                                    className="Select input text-white-dark"
                                                    value={codeoptions.find(option => option.value === inputValues.ass_code)}
                                                    onChange={(selectedOption: any) => { handleCodeChange(selectedOption, 'ass_code'), field.onChange(selectedOption); clearErrors('ass_code') }}
                                                    options={codeoptions}
                                                    isClearable
                                                    placeholder="--Select--"
                                                    classNamePrefix="select"
                                                    isSearchable
                                                    styles={selectStyles}
                                                />
                                            )}
                                        />
                                        {InputError.ass_code && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.ass_code}</div>}
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-row items-center w-full gap-4 ">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Project Code<span className='text-red-500'>*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <input
                                            id="assessment_code"
                                            type='text'
                                            placeholder='Enter the project code'
                                            className=" form-input text-white-dark"
                                            value={inputValues.ass_code}
                                            // {...register('assessment_code', { required: 'Enter the Project Code' })}
                                            onChange={(e) => {
                                                // const value = e.target.value;
                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                handleInputChange('ass_code', e.target.value);
                                                // handleInputChange('bookingReason', e.target.value);
                                                clearErrors('ass_code');
                                            }}
                                            autoComplete='off'
                                        />
                                        {InputError.ass_code && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.ass_code}</div>}
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-row items-center w-full gap-4 ">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Remark<span className='text-red-500'>*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <div className="autocomplete-container" style={{ position: 'relative' }}>
                                        <textarea
                                            id="bookingReason"
                                            // type="text"
                                            placeholder="Remark"
                                            className="textarea text-white-dark "
                                            value={inputValues.reason_booking}
                                            // {...register('reason_booking', { required: 'Enter the Remark' })}
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                handleInputChange('reason_booking', alphanumericValue);
                                                // handleInputChange('bookingReason', e.target.value);
                                                // clearErrors('reason_booking');
                                            }}
                                        />
                                        {InputError.reason_booking && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.reason_booking}</div>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center w-full gap-4 mt-5">
                            <label htmlFor="horizontalEmail" className="w-auto">
                                Travel Plan<span className="text-red-500">*</span>
                            </label>

                            <div className="flex items-center w-auto gap-5 ml-9 pl-12">
                                <select
                                    onChange={handleSelectChange}
                                    defaultValue=""
                                    className="appearance-none bg-white text-xs px-4 py-2 rounded border border-gray-500 cursor-pointer w-auto focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    style={{ width: '90px' }} // Adjust width as needed
                                >
                                    <option value="" disabled>
                                        Add +
                                    </option>
                                    {serviceTypeOptions.map((option: any) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>

                                <div className="flex items-center ml-6 gap-2">
                                    {/* {selectedOptions.map((opt, index) => (
                                        <div
                                            key={index}
                                            className={`flex items-center border border-gray-500 text-gray-800 px-1 rounded-full shadow-sm ${currentStep === index ? 'bg-blue-100 border-blue-500 font-semibold' : 'bg-white'
                                                }`}
                                        >
                                           
                                            {index > 0 && (
                                                <div className="flex items-center">
                                                    <button
                                                        type="button"
                                                        onClick={() => moveLeft(index)}
                                                        className="p-1  hover:text-blue-800 text-blue-600"
                                                        title="Move Left"
                                                    >
                                                        <FontAwesomeIcon icon={faAngleLeft} style={{ height: '13px' }} />
                                                    </button>
                                                    <div className="h-5 w-px bg-gray-300 mx-1" />
                                                </div>
                                            )}

                                            <div className='px-1'>
                                                <span className="cursor-pointer text-xs">{opt}</span>

                                                <button
                                                    type="button"
                                                    onClick={() => handleRemove(index)}
                                                    className="ml-2 text-red-500 font-bold hover:text-red-700"
                                                    title="Remove"
                                                >
                                                    <FontAwesomeIcon icon={faXmark} style={{ height: '13px' }} />
                                                </button>
                                            </div>
                                            {index < selectedOptions.length - 1 && (
                                                <div className="flex items-center ml-2">
                                                    <div className="h-5 w-px bg-gray-300 mx-1" />
                                                    <button
                                                        type="button"
                                                        onClick={() => moveRight(index)}
                                                        className="p-1  hover:text-blue-800 text-blue-600"
                                                        title="Move Right"
                                                    >
                                                        <FontAwesomeIcon icon={faAngleRight} style={{ height: '13px' }} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    ))} */}
                                    <ReactSortable
                                        list={selectedOptions.map((name, idx) => ({ id: String(idx), name }))}
                                        setList={(newList) => {
                                            const newNames = newList.map((item) => item.name);
                                            const prevNames = [...selectedOptions];

                                            setSelectedOptions(newNames);

                                            setFormsData((prevData) => {
                                                // Step 1: Build a map of previous formNames => data
                                                const prevCountMap: Record<string, number> = {};
                                                const formDataMap: Record<string, { formName: string; data: any }> = {};

                                                prevNames.forEach((name, idx) => {
                                                    prevCountMap[name] = (prevCountMap[name] || 0) + 1;
                                                    const formName = `${name}_${prevCountMap[name]}`;
                                                    formDataMap[formName] = prevData[idx];
                                                });

                                                // Step 2: Reorder based on newNames with correct suffix (_1, _2, etc.)
                                                const newCountMap: Record<string, number> = {};
                                                const reorderedData: { formName: string; data: any }[] = [];

                                                newNames.forEach((name) => {
                                                    newCountMap[name] = (newCountMap[name] || 0) + 1;
                                                    const formName = `${name}_${newCountMap[name]}`;
                                                    const data = formDataMap[formName];
                                                    if (data) {
                                                        reorderedData.push(data);
                                                    }
                                                });

                                                return reorderedData;
                                            });
                                        }}
                                        animation={150}
                                        className="flex items-center ml-6 gap-2"
                                    >

                                        {selectedOptions.map((opt, index) => (
                                            <div
                                                key={index}
                                                className={`flex items-center border border-gray-500  text-gray-800 px-1 rounded-full ${currentStep === index
                                                    ? 'bg-blue-100 border border-blue-500 font-semibold'
                                                    : ''
                                                    }`}
                                            >
                                                {index > 0 && (
                                                    <div className="flex items-center">
                                                        <button
                                                            type="button"
                                                            onClick={() => moveLeft(index)}
                                                            className="p-1  hover:text-blue-800 text-blue-600"
                                                            title="Move Left"
                                                        >
                                                            <FontAwesomeIcon icon={faAngleLeft} style={{ height: '13px' }} />
                                                        </button>
                                                        <div className="h-5 w-px bg-gray-300 mx-1" />
                                                    </div>
                                                )}

                                                <div className='px-1'>
                                                    <span className="cursor-pointer text-xs">{opt}</span>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleRemove(index)}
                                                        className="ml-2 text-red-500 font-bold hover:text-red-700"
                                                        title="Remove"
                                                    >
                                                        <FontAwesomeIcon icon={faXmark} style={{ height: '13px' }} />
                                                    </button>
                                                </div>
                                                {index < selectedOptions.length - 1 && (
                                                    <div className="flex items-center ml-2">
                                                        <div className="h-5 w-px bg-gray-300 mx-1" />
                                                        <button
                                                            type="button"
                                                            onClick={() => moveRight(index)}
                                                            className="p-1  hover:text-blue-800 text-blue-600"
                                                            title="Move Right"
                                                        >
                                                            <FontAwesomeIcon icon={faAngleRight} style={{ height: '13px' }} />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </ReactSortable>

                                </div>

                            </div>
                        </div>


                        {selectedOptions.length > 0 && currentStep !== -1 && (
                            <div className="w-full bg-white card_shadow rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                <div className="p-2">
                                    <div className='flex items-center justify-between'>
                                        {(currentStep < selectedOptions.length && currentStep >= 0) && (
                                            <><center></center><div className="text-xl font-semibold mb-1">{selectedOptions[currentStep]?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Booking Form</div>

                                                <button type='button'
                                                    onClick={() => handleRemove(currentStep)}
                                                >
                                                    <FontAwesomeIcon icon={faXmark} style={{ color: 'red' }} />
                                                </button>
                                            </>
                                        )}

                                    </div>

                                    {(currentStep < selectedOptions.length) && (() => {
                                        const FormComponent = BookingForms[selectedOptions[currentStep]];
                                        return FormComponent ? (
                                            <FormComponent
                                                onSave={(formName: string, data: any) => {
                                                    setFormsData(prev => {
                                                        const updated = [...prev];
                                                        const existingIndex = updated.findIndex(entry =>
                                                            entry.formName.toLowerCase().includes(formName.toLowerCase())
                                                        );
                                                        if (existingIndex !== -1) {
                                                            updated[existingIndex] = { formName, data };
                                                        } else {
                                                            updated.push({ formName, data });
                                                        }
                                                        return updated;
                                                    });
                                                }}
                                                defaultData={formsData[currentStep]}
                                                 currentStep={currentStep}
                                            />
                                        ) : null;
                                    })()}
                                    <div className="mt-4 flex justify-between">
                                        {currentStep > 0 && (
                                            <button
                                                type="button"
                                                className="p-2 me-2 hover:text-blue-600"
                                                onClick={() => { setCurrentStep(prev => prev - 1) }}
                                                title='Back'
                                            >
                                                <FontAwesomeIcon icon={faAngleLeft} style={{ height: '18px' }} />
                                            </button>
                                        )}


                                        <div>
                                            {selectedOptions.length > 0 &&
                                                savedstep[selectedOptions.length - 1] &&
                                                currentStep === selectedOptions.length - 1 && (
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary button_color"
                                                        onClick={validate}
                                                    >
                                                        Submit
                                                    </button>
                                                )}

                                        </div>

                                        {savedstep[currentStep] && currentStep < selectedOptions.length - 1 && (
                                            <button
                                                type="button"
                                                className=" p-2 me-2 hover:text-blue-600" // Tailwind: add margin-right if using Bootstrap, or use Tailwind classes
                                                onClick={() => { setCurrentStep(prev => prev + 1) }}
                                                title='Next'
                                            >
                                                <FontAwesomeIcon icon={faAngleRight} style={{ height: '18px' }} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}




                    </form>



                </>
            </div>
        </>
    )
});

export default Masterbookingform