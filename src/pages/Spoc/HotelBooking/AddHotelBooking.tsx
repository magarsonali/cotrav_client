import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { Navigate, useNavigate } from 'react-router-dom';
import { useForm , SubmitHandler} from 'react-hook-form';

interface InputState {
    From_city:string;
    Room_type1:string;
    Room_type2:string;
    pickupLocation: string;
    pickupDateTime: string;
    taxiType: string;
    bookingReason: string;
    numberOfEmployees: string;
    Location: string;
    nearby_location: string;
    employee: string;
    numberOfDays: string;
    check_in: string;
    check_out: string;
    pickupTo: string;
    Preferred: string;
    room_occupancy: string;
    boarding: string;
    assessment_code: string;
    assessment_city: string;
    card: string;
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

interface City {
    id: number;
    name: string;
    place_id: string;
}

const AddHotelBookings = () => {
    const navigate = useNavigate();
    const [numberOfEmployees, setNumberOfEmployees] = useState(0);
    const access_token = localStorage.getItem('access_token');
    const admin_id = localStorage.getItem('admin_id');
    const admin_id_1 = localStorage.getItem('admin_id')=='1';
    const subgroup_id = localStorage.getItem('subgroup_id');
    const group_id = localStorage.getItem('group_id');
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const [cities, setCities] = useState<City[]>([]);
    const has_auth_level = localStorage.getItem('has_auth_level') == '1';
    const has_auth_level2 = localStorage.getItem('has_auth_level') == '0';

    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);
    const { register, handleSubmit, formState: { errors } } = useForm();

    useEffect(() => {
        const value = localStorage.getItem('has_single_employee');
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);

    const handleNumberOfEmployeesChange = (e: any) => {
        setNumberOfEmployees(parseInt(e));
    };
    const [inputValues, setInputValues] = useState<InputState>({
        Location: '',
        From_city:'',
        Room_type1:'',
        Room_type2:'',
        pickupLocation: '',
        pickupDateTime: '',
        taxiType: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        nearby_location: '',
        numberOfDays: '',
        check_in: '',
        check_out: '',
        pickupTo: '',
        Preferred: '',
        room_occupancy: '',
        boarding: '',
        assessment_code: '',
        assessment_city: '',
        card: '',
    });

    // const [errors, setErrors] = useState({
    //     Location: '',
    //     pickupLocation: '',
    //     pickupDateTime: '',
    //     taxiType: '',
    //     Preferred: '',
    //     bookingReason: '',
    //     numberOfEmployees: '',
    //     employee: '',
    //     nearby_location: '',
    //     numberOfDays: '',
    //     check_in: '',
    //     check_out: '',
    //     pickupTo: '',
    //     room_occupancy: '',
    //     boarding: '',
    //     assessment_code: '',
    //     assessment_city: '',
    //     card: '',
    // });
    const handle = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };
    const [employeeOptions, setEmployeeOptions] = useState<number[]>([]);
    // Function to handle input field change
    const handleInputChange = (fieldName: string, value: string) => {
        setInputValues((prevValues) => ({ ...prevValues, [fieldName]: value }));
        if (fieldName === 'room_occupancy') {
            if (value === '1') {
                setEmployeeOptions([1]);
            } else {
                setEmployeeOptions([1, 2]);
            }
        }
    };

    const handleSelect = (field: string, place: google.maps.places.PlaceResult) => {
        // console.log('Selected place:', place);
        let city = '';
        const addressComponents = place.address_components;

        if (addressComponents) {
            for (let i = 0; i < addressComponents.length; i++) {
                if (addressComponents[i].types.includes('locality')) {
                    city = addressComponents[i].long_name;
                    break;
                }
            }
        }

        console.log('Extracted city:', city);

        setInputValues((prevValues) => ({
            ...prevValues,
            [field]: place.formatted_address || '',
            nearby_location: place.formatted_address || '',
        }));
    };
    // Function to handle input field blur
    // const handleInputBlur = (fieldName: keyof InputState) => {
    //     if (!inputValues[fieldName].trim()) {
    //         setErrors((prevErrors) => ({
    //             ...prevErrors,
    //             [fieldName]: 'Please Put Something Here',
    //         }));
    //     } else {
    //         setErrors((prevErrors) => ({
    //             ...prevErrors,
    //             [fieldName]: '', // Clear error message if field is not empty
    //         }));
    //     }
    // };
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
        fetchCities();
    }, []);

    // Function to fetch cities
    const fetchCities = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/hotels/getAllCities`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.Cities;
                // console.log(data2);
                setCities(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching cities:', error);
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

    const OnSubmit = async () => {
        // e.preventDefault();

        try {
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id_1 && subgroup_id && group_id && user_type) {
                    const admin_id_1= '1';
                    // const token ='f1f3402b6adbcf051f458ade9733abbd';

                    // const user_type  ='userRole';
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id_1);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('room_occupancy', inputValues.room_occupancy);
                    formData.append('arrival_datetime', inputValues.check_in);
                    formData.append('dep_datetime', inputValues.check_out);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('nearby_location', inputValues.nearby_location);
                    formData.append('to_city', inputValues.Location);
                    formData.append('from_city', inputValues.From_city);
                    formData.append('room_type', inputValues.Room_type1);
                    formData.append('room_type_2', inputValues.Room_type2);
                    formData.append('no_of_seats', numberOfEmployees.toString());

                    Object.keys(employeeDetails).forEach((index) => {
                        const empIndex = parseInt(index, 10) + 1;
                        const emp = employeeDetails[parseInt(index, 10)];
                        if (emp) {
                            formData.append(`employee_id_${empIndex}`, emp.id); // Assuming people_cid is the id
                            formData.append(`employee_name_${empIndex}`, emp.people_name);
                            formData.append(`employee_contact_${empIndex}`, emp.people_contact);
                            formData.append(`age_${empIndex}`, emp.age);
                            formData.append(`gender_${empIndex}`, emp.gender);
                            formData.append(`id_proof_type_${empIndex}`, emp.id_proof_type);
                            formData.append(`id_proof_no_${empIndex}`, emp.id_proof_no);
                        }
                    });

                    // console.log(inputValues.pickupDateTime);
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        text: 'Are you sure you want to Add this booking?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#d33',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Yes!'
                    });
                    const response = await fetch(`${API_BASE_URL}/hotels/addHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    if (response.ok) {
                        // If the API call is successful, display the success message
                        Swal.fire({
                            title: 'Booking Added',
                            text: 'The booking has been successfully Added.',
                            icon: 'success',
                        }).then((result) => {
                            if (result.isConfirmed) {
                                navigate('/Spoc/Hotel');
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
                 else if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    // console.log(access_token);
                    // const token ='f1f3402b6adbcf051f458ade9733abbd';

                    // const user_type  ='userRole';
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('room_occupancy', inputValues.room_occupancy);
                    formData.append('arrival_datetime', inputValues.check_in);
                    formData.append('dep_datetime', inputValues.check_out);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('nearby_location', inputValues.nearby_location);
                    formData.append('to_city', inputValues.Location);
                    formData.append('no_of_seats', numberOfEmployees.toString());

                    Object.keys(employeeDetails).forEach((index) => {
                        const empIndex = parseInt(index, 10) + 1;
                        const emp = employeeDetails[parseInt(index, 10)];
                        if (emp) {
                            formData.append(`employee_id_${empIndex}`, emp.id); // Assuming people_cid is the id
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
                    // console.log(inputValues.pickupDateTime);
                    // console.log(formData.toString());
                    const response = await fetch(`${API_BASE_URL}/hotels/addHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    if (response.ok) {
                        // If the API call is successful, display the success message
                        Swal.fire({
                            title: 'Booking Added',
                            text: 'The booking has been successfully Added.',
                            icon: 'success',
                        }).then((result) => {
                            if (result.isConfirmed) {
                                navigate('/Spoc/Hotel');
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
           else if (hasSingleEmployee === 1) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('room_occupancy', inputValues.room_occupancy);
                    formData.append('arrival_datetime', inputValues.check_in);
                    formData.append('dep_datetime', inputValues.check_out);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('nearby_location', inputValues.nearby_location);
                    formData.append('to_city', inputValues.Location);
                    formData.append('employee_id_1', '');
                    formData.append('contact_1"', '');
                    formData.append('age_1', '');
                    formData.append('gender_1', '');
                    formData.append('id_proof_type_1', '');
                    formData.append('id_proof_no_1', '');

                    // console.log(inputValues.pickupDateTime);
                    const response = await fetch(`${API_BASE_URL}/hotels/addHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    if (response.ok) {
                        // If the API call is successful, display the success message
                        Swal.fire({
                            title: 'Coporate.taxivaxi.com Says ',
                            text: 'You have successfully submitted the form!',
                            padding: '2em',
                            customClass: 'sweet-alerts',
                        }).then((result) => {
                            if (result.isConfirmed) {
                                window.location.reload();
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
    // console.log(inputValues.room_occupancy);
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
                // console.log(data2);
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
    function getCurrentDateTimeWithOneSecondForward() {
        const currentDate = new Date();
        currentDate.setSeconds(currentDate.getSeconds() + 1);
        return currentDate.toISOString().slice(0, 16); // Format as 'YYYY-MM-DDTHH:mm'
    }

    return (
        <div className="panel" id="justify_pills">
            <h5 className="text-xs font-semibold dark:text-white-light ml-2 text-center">ADD HOTEL BOOKINGS</h5>

            <form className="space-y-2 p-5 center " onSubmit={handleSubmit(OnSubmit)}>
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Visiting City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handle('Location', e.target.value)}
                                // onBlur={() => handleInputBlur('Location')}
                                // onChange={(e)=> handle}
                                value={inputValues.Location}
                                required
                            >
                                <option value=''>Select a city</option>
                                {cities.length > 0 &&
                                    cities.map((city) => (
                                        <option key={city.id} value={city.name}>
                                            {city.name}
                                        </option>
                                    ))}
                            </select>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="room_occupancy" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Room Occupancy<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="room_occupancy"
                                className="form-select text-white-dark"
                                value={inputValues.room_occupancy}
                                onChange={(e) => handleInputChange('room_occupancy', e.target.value)}
                                // onBlur={() => handleInputBlur('room_occupancy')}
                                required
                            >
                                <option value=''>--select--</option>
                                <option value="1">Single</option>
                                <option value="2">Double</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Check-in Datetime<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="checking"
                                type="datetime-local"
                                className="form-input"
                                value={inputValues.check_in}
                                onChange={(e) => handleInputChange('check_in', e.target.value)}
                                // onBlur={() => handleInputBlur('check_in')}
                                required
                            />
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Assessment City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('assessment_city', e.target.value)}
                                // onBlur={() => handleInputBlur('assessment_city')}
                                required
                            >
                                <option value=''>--Select--</option>
                                {asseCity.length > 0 &&
                                    asseCity.map((Assessment_city) => (
                                        <option key={Assessment_city.id} value={Assessment_city.name}>
                                            {Assessment_city.name}
                                        </option>
                                    ))}
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Check-Out DateTime<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="preferredBus"
                                type="datetime-local"
                                placeholder="Preferred Bus (If Any)"
                                className="form-input"
                                value={inputValues.check_out}
                                onChange={(e) => handleInputChange('check_out', e.target.value)}
                                // onBlur={() => handleInputBlur('check_out')}
                                required
                            />
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Assessmet Code<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select id="ctnSelect1" className="form-select text-white-dark" onChange={(e) => handleInputChange('assessment_code', e.target.value)} required>
                                <option value=''>--Select--</option>
                                {code.length > 0 &&
                                    code.map((Assessment) => (
                                        <option key={Assessment.id} value={Assessment.assessment_code}>
                                            {Assessment.assessment_code} {Assessment.code_desc}
                                        </option>
                                    ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Nearby Location<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <ReactGoogleAutocomplete
                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                language="en"
                                className="form-input"
                                // componentRestrictions={{ country: ['in', 'ca'] }}
                                onPlaceSelected={(place) => handleSelect('nearby_location', place)}
                                required
                            />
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
                                // onBlur={() => handleInputBlur('bookingReason')}
                                required
                            />
                        </div>
                    </div>
                </div>
                {admin_id_1 && (
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            From City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handle('From_city', e.target.value)}
                                // onBlur={() => handleInputBlur('From_city')}
                                // onChange={(e)=> handle}
                                value={inputValues.From_city}
                                required
                            >
                                <option value=''>Select a city</option>
                                {cities.length > 0 &&
                                    cities.map((city) => (
                                        <option key={city.id} value={city.name}>
                                            {city.name}
                                        </option>
                                    ))}
                            </select>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Room Type 1<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                value={inputValues.Room_type1}
                                onChange={(e) => handleInputChange('Room_type1', e.target.value)}
                                // onBlur={() => handleInputBlur('Room_type1')}
                                required
                            >
                                <option value=''>--select--</option>
                                <option value="1">Bucket 0</option>
                                <option value="2">Bucket 1</option>
                            </select>
                        </div>
                    </div>
                </div>
                )}
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                
                        {hasSingleEmployee === 0 && inputValues.room_occupancy && (
                            <div className="flex sm:flex-row flex-col center">
                                <label htmlFor="numberOfEmployees" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                    Number Of Employee<span>*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <select
                                        id="numberOfEmployees"
                                        className="form-select text-white-dark"
                                        // value={inputValues.numberOfEmployees || ''}
                                        onChange={(e) => handleNumberOfEmployeesChange(e.target.value)}
                                        required
                                    >
                                        <option value=''>--select--</option>
                                        {employeeOptions.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}
                        {admin_id_1 && (
                         <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Room Type 2<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                value={inputValues.Room_type1}
                                onChange={(e) => handleInputChange('Room_type2', e.target.value)}
                                // onBlur={() => handleInputBlur('Room_type2')}
                                required
                            >
                                <option value=''>--select--</option>
                                <option value="1">Bucket 0</option>
                                <option value="2">Bucket 1</option>
                            </select>
                        </div>
                    </div>
                    )}
                </div>

                <hr></hr>
                <br></br>
               
                <div>
                
                {hasSingleEmployee === 0 && (
            <>
                <div>
                    <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                </div>
                <br />
                <div className="grid lg:grid-cols-1 p-2 Add_form">
                    {[...Array(numberOfEmployees)].map((_, index) => (
                        <div key={index} className="flex sm:flex-row flex-col center">
                            <label htmlFor={`horizontalEmail${index + 1}`} className="mb-0 sm:ltr:mr-2 rtl:ml-2">
                                Employee {index + 1}
                                <span>*</span>
                            </label>
                            <div className="grid lg:grid-cols-6 w-full">
                                <select
                                    id={`employee${index + 1}`}
                                    className="form-select text-white-dark"
                                    value={employeeDetails[index]?.people_name || ''}
                                    onChange={(e) => handleEvent(index, e.target.value)}
                                    required
                                >
                                    <option value="">--Select--</option>
                                    {employee.length > 0 &&
                                        employee.map((emp) => (
                                            <option key={emp.people_cid} value={emp.people_name}>
                                                {emp.people_name} | {emp.people_cid}
                                            </option>
                                        ))}
                                </select>
                                {employeeDetails[index] && (
                                    <div className="sm:flex-row flex-col center w-full">
                                        <input
                                            id={`contact_number${index + 1}`}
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
                                            required
                                        />
                                      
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
                                            id={`gender${index + 1}`}
                                            type="text"
                                            placeholder="Gender"
                                            className="form-input text-white-dark"
                                            value={employeeDetails[index]?.gender || ''}
                                            onChange={(e) =>
                                                setEmployeeDetails((prevDetails) => ({
                                                    ...prevDetails,
                                                    [index]: { ...prevDetails[index], gender: e.target.value } as Employee,
                                                }))
                                            }
                                        />
                                    </div>
                                )}
                                {employeeDetails[index] && (
                                    <div className="sm:flex-row flex-col center w-full">
                                        <input
                                            id={`idProofType${index + 1}`}
                                            placeholder="ID Proof Type"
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
                    <div className="flex justify-center mb-5 gap-20 mt-6">
                        <div >
                            <button type="submit" className="btn btn-primary mr-2" >
                                Apply For Approval And Book
                            </button>
                        </div>
                    </div>
                )}
                {has_auth_level2 && (
                    <div className="flex justify-center">
                        <div>
                            <button type="submit" className="btn btn-primary mr-2" >
                                Book Now
                            </button>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
};

export default AddHotelBookings;
