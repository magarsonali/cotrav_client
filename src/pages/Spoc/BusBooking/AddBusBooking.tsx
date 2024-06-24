import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { RefObject } from '@fullcalendar/core/preact';
import { useNavigate } from 'react-router-dom';
interface InputState {
    pickupLocation: string;
    people_contact: string;
    pickupDateTime: string;
    taxiType: string;
    bookingReason: string;
    numberOfEmployees: string;
    pickupCity: string;
    dropLocation: string;
    employee: string;
    numberOfDays: string;
    pickup_time_from: string;
    pickup_time_to: string;
    Preferred: string;
    busPriority_1: string;
    busPriority_2: string;
    busPriority_3: string;
    boarding: string;
    assessment_city: string;
    assessment_code: string;
}
interface Assessment {
    id: number;
    assessment_code: string;
    code_desc: string;
}
interface Assessment_city {
    id: number;
    name: string;
}
interface Employee {
    id: string;
    people_name: string;
    people_cid: string;
    people_contact: string;
    age: string;
    gender: string;
    id_proof_type: string;
    id_proof_no: string;
}
interface PlaceResult {
    formatted_address?: string;
}

const AddBusBookings = () => {
    const [numberOfEmployees, setNumberOfEmployees] = useState(0);
    const navigate = useNavigate();
    const access_token = localStorage.getItem('access_token');
    const admin_id = localStorage.getItem('admin_id');
    const subgroup_id = localStorage.getItem('subgroup_id');
    const group_id = localStorage.getItem('group_id');
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const has_auth_level = localStorage.getItem('has_auth_level') == '1';
    const has_auth_level2 = localStorage.getItem('has_auth_level') == '0';
    // console.log(group_id);

    const createHandleSelect = (field: 'pickupLocation' | 'dropLocation') => (place: PlaceResult, ref: RefObject<HTMLInputElement>) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [field]: place.formatted_address || '',
        }));
    };
    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);

    useEffect(() => {
        const value = localStorage.getItem('has_single_employee');
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);

    // Function to handle change in the number of employees dropdown

    // Function to handle change in the number of employees dropdown
    const handleNumberOfEmployeesChange = (e: any) => {
        setNumberOfEmployees(parseInt(e));
    };
    // console.log(numberOfEmployees);
    const [inputValues, setInputValues] = useState({
        pickupCity: '',
        pickupLocation: '',
        pickupDateTime: '',
        taxiType: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        dropLocation: '',
        numberOfDays: '',
        pickup_time_from: '',
        pickup_time_to: '',
        Preferred: '',
        busPriority_1: '',
        busPriority_2: '',
        busPriority_3: '',
        boarding: '',
        assessment_city: '',
        assessment_code: '',
        people_contact: '',
    });

    const [errors, setErrors] = useState({
        pickupCity: '',
        pickupLocation: '',
        pickupDateTime: '',
        taxiType: '',
        Preferred: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        dropLocation: '',
        numberOfDays: '',
        pickup_time_from: '',
        pickup_time_to: '',
        busPriority_1: '',
        busPriority_2: '',
        busPriority_3: '',
        boarding: '',
        assessment_city: '',
        assessment_code: '',
    });

    // Function to handle input field change
    const handleInputChange = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };

    // Function to handle input field blur
    const handleInputBlur = (fieldName: keyof InputState) => {
        if (!inputValues[fieldName].trim()) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: 'Please Put Something Here',
            }));
        } else {
            setErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '', // Clear error message if field is not empty
            }));
        }
    };
    useEffect(() => {
        fetchCode();
    }, []);

    // Function to fetch cities
    const fetchCode = async () => {
        try {
            if (access_token && admin_id && user_type) {
                // const user_type = 'spoc';
                // const admin_id='admin_id';
                // const show_all_assessment_codes='1';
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
                // console.log(data2);
                setCode(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    useEffect(() => {
        fetchAssCities();
    }, []);

    // Function to fetch cities
    const fetchAssCities = async () => {
        try {
            if (access_token && admin_id) {
                // const admin_id='admin_id';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('admin_id', admin_id);

                const response = await fetch(`${API_BASE_URL}/getAllAssessmentCities`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.Cities;
                // console.log(data2);
                setAsseCity(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    // console.log(inputValues.pickupCity);
    const handleSubmit = async (e: any) => {
        e.preventDefault();

        try {
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const formData = new URLSearchParams();
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('pickup_city', inputValues.pickupLocation);
                    formData.append('drop_city', inputValues.dropLocation);
                    formData.append('boarding_point', inputValues.boarding);
                    formData.append('bus_type_priority_1', inputValues.busPriority_1);
                    formData.append('bus_type_priority_2', inputValues.busPriority_2);
                    formData.append('bus_type_priority_3', inputValues.busPriority_3);
                    formData.append('preferred_bus', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('no_of_seats', numberOfEmployees.toString());
                    const pickupTimeFrom = new Date(inputValues.pickup_time_from);
                    const pickupTimeTo = new Date(inputValues.pickup_time_to);

                    const formattedPickupTimeFrom = pickupTimeFrom.toISOString().slice(0, 16).replace('T', ' ');
                    const formattedPickupTimeTo = pickupTimeTo.toISOString().slice(0, 16).replace('T', ' ');

                    const time_range = `${formattedPickupTimeFrom}::${formattedPickupTimeTo}`;
                    formData.append('time_range', time_range);

                    Object.keys(employeeDetails).forEach((index) => {
                        const empIndex = parseInt(index, 10) + 1;
                        const emp = employeeDetails[empIndex - 1];
                        if (emp) {
                            formData.append(`employee_id_${empIndex}`, emp.id);
                            formData.append(`employee_name_${empIndex}`, emp.people_name);
                            formData.append(`employee_contact_${empIndex}`, emp.people_contact);
                            formData.append(`age_${empIndex}`, emp.age);
                            formData.append(`gender_${empIndex}`, emp.gender);
                            formData.append(`id_proof_type_${empIndex}`, emp.id_proof_type);
                            formData.append(`id_proof_no_${empIndex}`, emp.id_proof_no);
                        }
                    });
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        text: 'Are you sure you want to Add this booking?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#d33',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Yes!'
                    });

                    // console.log('Form Data:', formData.toString());

                    const response = await fetch(`${API_BASE_URL}/bus/addBusBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    

                    const data = await response.json();
                    if (response.ok) {
                        // If the API call is successful, display the success message
                        // Display success message
                        Swal.fire({
                            title: 'Booking Cancelled',
                            text: 'The booking has been successfully cancelled.',
                            icon: 'success',
    
                        }).then((result) => {
                            if (result.isConfirmed) {
                                navigate('/SPOC/BUS');
                            }
                        });
                    } else {
                        // Handle other response status codes if needed
                        // For example, display an error message
                        Swal.fire({
                            icon: 'error',
                            title: 'Oops...',
                            text: 'Something went wrong!',
                            padding: '2em',
                            customClass: 'sweet-alerts',
                        });
                    }
                    //   console.log(data);
                }
            }
            if (hasSingleEmployee === 1) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('pickup_city', inputValues.pickupLocation);
                    formData.append('drop_city', inputValues.dropLocation);
                    formData.append('boarding_point', inputValues.boarding);
                    formData.append('bus_type_priority_1', inputValues.busPriority_1);
                    formData.append('bus_type_priority_2', inputValues.busPriority_2);
                    formData.append('bus_type_priority_3', inputValues.busPriority_3);
                    formData.append('preferred_bus', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('employee_id_1', '');
                    formData.append('employee_name_1', '');
                    formData.append('contact_1"', '');
                    formData.append('age_1', '');
                    formData.append('gender_1', '');
                    formData.append('id_proof_type_1', '');
                    formData.append('id_proof_no_1', '');
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        text: 'Are you sure you want to Add this booking?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#d33',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Yes!'
                    });

                    const response = await fetch(`${API_BASE_URL}/bus/addBusBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                   
                    const data = await response.json();
                    if (response.ok) {
                        // If the API call is successful, display the success message
                        // Display success message
                        Swal.fire({
                            title: 'Booking Cancelled',
                            text: 'The booking has been successfully cancelled.',
                            icon: 'success',
    
                        }).then((result) => {
                            if (result.isConfirmed) {
                                navigate('/SPOC/BUS');
                            }
                        });
                    } else {
                        // Handle other response status codes if needed
                        // For example, display an error message
                        Swal.fire({
                            icon: 'error',
                            title: 'Oops...',
                            text: 'Something went wrong!',
                            padding: '2em',
                            customClass: 'sweet-alerts',
                        });
                    }
                    //   console.log(data);
                }
                
            }
        } catch (error) {
            console.error('Error adding booking:', error);
        }
    };
    useEffect(() => {
        fetchEmployee();
    }, []);

    const fetchEmployee = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/employeeBySpoc`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.People;
                // const data3 = data2.people_cid();
                // console.log(data);
                setEmployee(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    const [employeeDetails, setEmployeeDetails] = useState<{ [key: number]: Employee | null }>({});

    const handleEvent = (employeeIndex: number, people_name: string) => {
        const selectedEmployee = employee.find((emp) => emp.people_name === people_name) || null;
        setEmployeeDetails((prevDetails) => ({
            ...prevDetails,
            [employeeIndex]: selectedEmployee,
        }));
    };
    return (
        <div className="panel" id="justify_pills">
            <div className="text-center">
                <h5 className="text-sm font-semibold dark:text-white-light text-center">ADD BUS BOOKINGS</h5>
            </div>
            <form className="space-y-0.5 p-5 center ">
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Pickup City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <ReactGoogleAutocomplete
                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                language="en"
                                className="form-input"
                                value={inputValues.pickupLocation}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('pickupLocation', e.target.value)}
                                country="country:in|country:ca" // Limit to India and Canada (optional)
                                onPlaceSelected={createHandleSelect('pickupLocation')}
                            />

                            <div className="error test2 text-danger">{errors.pickupCity}</div>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Bus Type Priority 1<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                value={inputValues.busPriority_1}
                                onChange={(e) => handleInputChange('busPriority_1', e.target.value)}
                                onBlur={() => handleInputBlur('busPriority_1')}
                                required
                            >
                                <option>--Select--</option>
                                <option>AC Seater</option>
                                <option>AC Sleeper</option>
                                <option>NON AC Seater</option>
                                <option>NON AC Sleeper</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Drop City/Location<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <ReactGoogleAutocomplete
                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                language="en"
                                className="form-input"
                                value={inputValues.dropLocation}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('dropLocation', e.target.value)}
                                country="country:in|country:ca" // Limit to India and Canada (optional)
                                onPlaceSelected={createHandleSelect('dropLocation')}
                            />

                            <div className="error test2 text-danger">{errors.dropLocation}</div>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Bus Type Priority 2<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                value={inputValues.busPriority_2}
                                onChange={(e) => handleInputChange('busPriority_2', e.target.value)}
                                onBlur={() => handleInputBlur('busPriority_2')}
                                required
                            >
                                <option>--Select--</option>
                                <option>AC Seater</option>
                                <option>AC Sleeper</option>
                                <option>NON AC Seater</option>
                                <option>NON AC Sleeper</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Pickup Time From<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="preferredBus"
                                type="datetime-local"
                                placeholder="Preferred Bus (If Any)"
                                className="form-input"
                                value={inputValues.pickup_time_from}
                                onChange={(e) => handleInputChange('pickup_time_from', e.target.value)}
                                onBlur={() => handleInputBlur('pickup_time_from')}
                            />
                            <div className="error test2 text-danger">{errors.pickup_time_from}</div>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Bus Type Priority 3<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                value={inputValues.busPriority_3}
                                onChange={(e) => handleInputChange('busPriority_3', e.target.value)}
                                onBlur={() => handleInputBlur('busPriority_3')}
                                required
                            >
                                <option>--Select--</option>
                                <option>AC Seater</option>
                                <option>AC Sleeper</option>
                                <option>NON AC Seater</option>
                                <option>NON AC Sleeper</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Pickup Time To<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="pickup_date_to"
                                type="datetime-local"
                                placeholder="Pickup Time To"
                                className="form-input"
                                value={inputValues.pickup_time_to}
                                onChange={(e) => handleInputChange('pickup_time_to', e.target.value)}
                                onBlur={() => handleInputBlur('pickup_time_to')}
                            />
                            <div className="error test2 text-danger">{errors.pickup_time_to}</div>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Preferred Bus (If Any)<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="Preferred"
                                type="text"
                                placeholder="Preferred Bus"
                                className="form-input"
                                value={inputValues.Preferred}
                                onChange={(e) => handleInputChange('Preferred', e.target.value)}
                                onBlur={() => handleInputBlur('Preferred')}
                            />
                            <div className="error test2 text-danger">{errors.Preferred}</div>
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Assessment City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                value={inputValues.assessment_city}
                                onChange={(e) => handleInputChange('assessment_city', e.target.value)}
                                onBlur={() => handleInputBlur('assessment_city')}
                                required
                            >
                                <option>--Select--</option>
                                {asseCity.length > 0 &&
                                    asseCity.map((Assessment_city) => (
                                        <option key={Assessment_city.id} value={Assessment_city.name}>
                                            {Assessment_city.name}
                                        </option>
                                    ))}
                            </select>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Boarding Point<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="Boarding"
                                type="text"
                                placeholder="Boarding Point"
                                className="form-input"
                                value={inputValues.boarding}
                                onChange={(e) => handleInputChange('boarding', e.target.value)}
                                onBlur={() => handleInputBlur('boarding')}
                            />
                            <div className="error test2 text-danger">{errors.boarding}</div>
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Assessment Code<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                value={inputValues.assessment_code}
                                onChange={(e) => handleInputChange('assessment_code', e.target.value)}
                                onBlur={() => handleInputBlur('assessment_code')}
                                required
                            >
                                <option value="">--Select--</option>
                                {code.length > 0 &&
                                    code.map((Assessment) => (
                                        <option key={Assessment.id} value={Assessment.assessment_code}>
                                            {Assessment.assessment_code} {Assessment.code_desc}
                                        </option>
                                    ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Booking Reason/ Comment<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <textarea
                                id="bookingReason"
                                // type="text"
                                placeholder="Reason/Comment For Booking"
                                className="form-textarea"
                                value={inputValues.bookingReason}
                                onChange={(e) => handleInputChange('bookingReason', e.target.value)}
                                onBlur={() => handleInputBlur('bookingReason')}
                            />
                            <div className="error test2 text-danger">{errors.bookingReason}</div>
                        </div>
                    </div>
                </div>
                {hasSingleEmployee === 0 && (
                    <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                        <div className="flex sm:flex-row flex-col center ">
                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                Number Of Employee<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <select
                                    id="ctnSelect1"
                                    className="form-select text-white-dark"
                                    // value={inputValues.numberOfEmployees}
                                    // onBlur={() => handleInputBlur('suggestedPackage')}
                                    onChange={(e) => handleNumberOfEmployeesChange(e.target.value)}
                                    required
                                >
                                    <option>--select--</option>
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                    <option value="4">4</option>
                                    <option value="5">5</option>
                                    <option value="6">6</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}
                <hr></hr>
                <br></br>
                <div>{hasSingleEmployee === 0 && <h5 className="text-xs font-semibold dark:text-white-light ml-2 text-center mb-2">EMPLOYEE DETAILS</h5>}</div>
                <div>
                    {hasSingleEmployee === 0 && (
                        <>
                            <div className="grid lg:grid-cols-1 p-2 Add_form">
                                {[...Array(numberOfEmployees)].map((_, index) => (
                                    <div key={index} className="flex sm:flex-row flex-col center">
                                        <label htmlFor={`horizontalEmail${index + 1}`} className="mb-0 sm:ltr:mr-2 rtl:ml-2">
                                            Employee {index + 1}
                                            <span>*</span>
                                        </label>
                                        <div className="grid lg:grid-cols-6 w-full">
                                            <select id={`employee${index + 1}`} className="form-select text-white-dark" onChange={(e) => handleEvent(index, e.target.value)} required>
                                                <option value="">--Select--</option>
                                                {employee.length > 0 &&
                                                    employee.map((Employee) => (
                                                        <option key={Employee.people_cid} value={Employee.people_name}>
                                                            {Employee.people_name} | {Employee.people_cid}
                                                        </option>
                                                    ))}
                                            </select>
                                            {employeeDetails[index] && (
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <input
                                                        id="contact_number"
                                                        type="text"
                                                        placeholder="Contact Number"
                                                        className="form-input"
                                                        value={employeeDetails[index]?.people_contact || ''}
                                                        onChange={(e) =>
                                                            setEmployeeDetails((prevDetails) => ({
                                                                ...prevDetails,
                                                                [index]: { ...prevDetails[index], people_contact: e.target.value } as Employee,
                                                            }))
                                                        }
                                                    />
                                                    <div className="error test2 text-danger">{errors.employee}</div>
                                                </div>
                                            )}
                                            {employeeDetails[index] && (
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <input
                                                        id={`Age${index + 1}`}
                                                        type="text"
                                                        placeholder="Age Of Passenger"
                                                        className="form-input"
                                                        value={employeeDetails[index]?.age || ''}
                                                        onChange={(e) =>
                                                            setEmployeeDetails((prevDetails) => ({
                                                                ...prevDetails,
                                                                [index]: { ...prevDetails[index], age: e.target.value } as Employee,
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            )}
                                            {employeeDetails[index] && (
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <input
                                                        id={`genderSelect${index + 1}`}
                                                        type="text"
                                                        className="form-input text-white-dark"
                                                        value={employeeDetails[index]?.gender || ''}
                                                        onChange={(e) =>
                                                            setEmployeeDetails((prevDetails) => ({
                                                                ...prevDetails,
                                                                [index]: { ...prevDetails[index], gender: e.target.value } as Employee,
                                                            }))
                                                        }

                                                        // onChange={handleNumberOfEmployeesChange}
                                                    />
                                                </div>
                                            )}
                                            {employeeDetails[index] && (
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <input
                                                        id={`genderSelect${index + 1}`}
                                                        className="form-input text-white-dark"
                                                        value={employeeDetails[index]?.id_proof_type || ''}
                                                        onChange={(e) =>
                                                            setEmployeeDetails((prevDetails) => ({
                                                                ...prevDetails,
                                                                [index]: { ...prevDetails[index], id_proof_type: e.target.value } as Employee,
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            )}
                                            {employeeDetails[index] && (
                                                <div className="flex sm:flex-row flex-col center w-full">
                                                    <input
                                                        id={`idCardNumber${index + 1}`}
                                                        type="text"
                                                        placeholder="ID Card Number"
                                                        className="form-textarea"
                                                        value={employeeDetails[index]?.id_proof_no || ''}
                                                        onChange={(e) =>
                                                            setEmployeeDetails((prevDetails) => ({
                                                                ...prevDetails,
                                                                [index]: { ...prevDetails[index], id_proof_no: e.target.value } as Employee,
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="grid lg:grid-cols-3 p-2 gap-5"></div>
                        </>
                    )}
                </div>

                {has_auth_level && (
                    <div className="flex md:items-center md:flex-row flex-col mb-5 gap-20 mt-6">
                        <div className="ltr:ml-auto rtl:mr-auto">
                            <button type="button" className="btn btn-primary mr-2" onClick={handleSubmit}>
                                Apply For Approval And Book
                            </button>
                        </div>
                    </div>
                )}
                {has_auth_level2 && (
                    <div className="flex md:items-center md:flex-row flex-col mb-5 gap-20 mt-6">
                        <div className="ltr:ml-auto rtl:mr-auto">
                            <button type="submit" className="btn btn-primary mr-2" onClick={handleSubmit}>
                                Book Now
                            </button>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
};

export default AddBusBookings;
