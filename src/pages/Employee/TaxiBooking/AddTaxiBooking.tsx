import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
// import { GoogleComponent } from 'react-google-autocomplete';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import IconX from '../../../components/Icon/IconX';
import Swal from 'sweetalert2';
interface InputState {
    pickupLocation: string;
    pickupDateTime: string;
    taxiType: string;
    expectedHoursUsage: string;
    expectedKmsUsage: string;
    suggestedPackage: string;
    selectedPackage: string;
    assessmentCode: string;
    assessmentCity: string;
    bookingReason: string;
    numberOfEmployees: string;
    pickupCity: string;
    dropLocation: string;
    employee: string;
    numberOfDays: string;
    assess_code: string;
    assess_city: string;

    pickupLocation2: string;
    pickupDateTime2: string;
    taxiType2: string;
    suggestedPackage2: string;
    selectedPackage2: string;
    assessmentCode2: string;
    assessmentCity2: string;
    bookingReason2: string;
    numberOfEmployees2: string;
    pickupCity2: string;
    // dropLocation2: string;
    employee2: string;
    numberOfDays2: string;
    assess_code2: string;
    assess_city2: string;
}
interface Package {
    package_name: string;
    id: number;
}
interface City {
    id: number;
    name: string;
    place_id: string;
}
interface Taxi {
    id: number;
    name: string;
}
interface Employee {
    people_name: string;
    people_cid: string;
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
interface Prediction {
    description: string;
    place_id: string;
}

const AddTaxiBookings = () => {
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const access_token = sessionStorage.getItem('access_token');
    const admin_id = sessionStorage.getItem('admin_id');
    const subgroup_id = sessionStorage.getItem('subgroup_id');
    const group_id = sessionStorage.getItem('group_id');
    const user_type = sessionStorage.getItem('userRole');
    // const [pickupLocation , setPickupLocation]=useState(['']);
    // console.log(subgroup_id);
    // console.log(access_token);
    const handleSelect = (place: any) => {};

    // Function to handle change in the number of employees dropdown
    const handleNumberOfEmployeesChange = (e: any) => {
        setNumberOfEmployees(parseInt(e.target.value));
    };
    const [inputValues, setInputValues] = useState({
        pickupCity: '',
        pickupLocation: '',
        pickupDateTime: '',
        taxiType: '',
        expectedHoursUsage: '8',
        expectedKmsUsage: '80',
        suggestedPackage: '',
        selectedPackage: '',
        assessmentCode: '',
        assessmentCity: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        dropLocation: '',
        numberOfDays: '',
        assess_code: '',
        assess_city: '',

        pickupCity2: '',
        pickupLocation2: '',
        pickupDateTime2: '',
        taxiType2: '',
        suggestedPackage2: '',
        selectedPackage2: '',
        assessmentCode2: '',
        assessmentCity2: '',
        bookingReason2: '',
        numberOfEmployees2: '',
        employee2: '',
        // dropLocation2: '',
        numberOfDays2: '',
        assess_code2: '',
        assess_city2: '',
    });

    const [errors, setErrors] = useState({
        pickupCity: '',
        pickupLocation: '',
        pickupDateTime: '',
        taxiType: '',
        assess_code: '',
        assess_city: '',
        suggestedPackage: '',
        selectedPackage: '',
        assessmentCode: '',
        assessmentCity: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        dropLocation: '',
        numberOfDays: '',

        pickupCity2: '',
        pickupLocation2: '',
        pickupDateTime2: '',
        taxiType2: '',
        suggestedPackage2: '',
        selectedPackage2: '',
        assessmentCode2: '',
        assessmentCity2: '',
        bookingReason2: '',
        numberOfEmployees2: '',
        employee2: '',
        // dropLocation2: '',
        numberOfDays2: '',
        assess_code2: '',
        assess_city2: '',
    });

    // Function to handle input field change
    const handle = (fieldName: keyof InputState, value: string) => {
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
        handleLocalBookings();
    }, []);

    const handleLocalBookings = async () => {
        try {
            if (access_token) {
                // const access_token ='33ebf68a8b294b1f2b63c4e0e3bcd03a';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch('https://demo.taxivaxi.com/reactapi/taxis/addBooking', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const responseData = await response.json();
                // const data = responseData.response.Groups;
                // console.log(responseData);
                // if (responseData["success"]==1) {
                //     coloredToast(responseData["response"]["message"], ('success'));
                // } else if(responseData["success"]==0) {
                //     coloredToast(responseData["error"], ('danger'));
                // }
                // showNotification();
            }
        } catch (error) {
            console.error('Error fetching data');
        }
    };
    const [cities, setCities] = useState<City[]>([]);
    const [taxiType, setTaxiType] = useState<Taxi[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [packages2, setPackage2] = useState<Package[]>([]);

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        try {
            if (access_token && admin_id && subgroup_id && group_id && user_type) {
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
                formData.append('pickup_location', inputValues.pickupLocation);
                formData.append('pickup_datetime', inputValues.pickupDateTime);

                // console.log(inputValues.pickupDateTime);
                const response = await fetch('https://demo.taxivaxi.com/reactapi/taxis/addBooking', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();
                console.log(data);

                //   if (response.ok) {
                //     // Handle success, maybe show a success message
                //     console.log('Booking added successfully!');
                //   } else {
                //     // Handle errors, maybe show an error message
                //     console.error('Failed to add booking.');
                //   }
            }
        } catch (error) {
            console.error('Error adding booking:', error);
        }
    };

    const handleSubmit2 = async (e: any) => {
        e.preventDefault();

        try {
            if (access_token && admin_id && subgroup_id && group_id && user_type) {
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
                formData.append('pickup_location', inputValues.pickupLocation);
                formData.append('pickup_datetime', inputValues.pickupDateTime);

                // console.log(inputValues.pickupDateTime);
                const response = await fetch('https://demo.taxivaxi.com/reactapi/taxis/addBooking', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();
                // console.log(data);

                //   if (response.ok) {
                //     // Handle success, maybe show a success message
                //     console.log('Booking added successfully!');
                //   } else {
                //     // Handle errors, maybe show an error message
                //     console.error('Failed to add booking.');
                //   }
            }
        } catch (error) {
            console.error('Error adding booking:', error);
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

                const response = await fetch('https://demo.taxivaxi.com/reactapi/hotels/getAllCities', {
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
        fetchEmployee();
    }, []);

    // Function to fetch cities
    const fetchEmployee = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch('https://demo.taxivaxi.com/reactapi/employeeBySpoc', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.People;
                // console.log(data2);
                setEmployee(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    useEffect(() => {
        fetchPackage();
    }, []);

    // Function to fetch cities
    const fetchPackage = async () => {
        try {
            if (access_token && admin_id) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch('https://demo.taxivaxi.com/reactapi/taxis/getRateByCityAndTaxi', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                // const data2 = data.response.People;
                // console.log(data2);
                // setPackage(data); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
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

                const response = await fetch('https://demo.taxivaxi.com/reactapi/getAllCodesByServiceDate', {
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

                const response = await fetch('https://demo.taxivaxi.com/reactapi/getAllAssessmentCities', {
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

    useEffect(() => {
        fetchTaxiType();
    }, []);

    // Function to fetch cities
    const fetchTaxiType = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch('https://demo.taxivaxi.com/reactapi/taxis/getAllTaxiTypes', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.TaxiTypes;

                // console.log(data2);
                setTaxiType(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };
    const [packages, setPackage] = useState<Package[]>([]);
    // const [showAlert, setShowAlert] = useState(false); // State to control the visibility of the alert box

    // const [alertVisible, setAlertVisible] = useState(false); // State to control the visibility of the alert box

    const showAlert = async (type: number) => {
        if (type === 1) {
            await Swal.fire({
                // icon: 'success',
                title: 'Corporate.taxivaxi.com says',
                text: 'No Package of this city found. Please select another',
                padding: '2em',
                customClass: 'sweet-alerts',
            });
            // setAlertVisible(true);
        }
    };
    const handleInputChange = async (fieldName: any, value: any) => {
        setInputValues({
            ...inputValues,
            [fieldName]: value,
        });

        // Fetch data when pickupCity or taxiType changes
        try {
            if (fieldName === 'pickupCity' || fieldName === 'taxiType') {
                if (access_token && admin_id && user_type) {
                    // const user_type = 'spoc';

                    const tour_type = '1';
                    const formData = new URLSearchParams();
                    formData.append('city_id', fieldName === 'pickupCity' ? value : inputValues.pickupCity);
                    formData.append('taxi_type_id', fieldName === 'taxiType' ? value : inputValues.taxiType);
                    formData.append('tour_type', tour_type);
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('access_token', access_token);

                    const response = await fetch('https://demo.taxivaxi.com/reactapi/taxis/getRateByCityAndTaxi', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    console.log(data);

                    if (data.success === '1') {
                        const data2 = data.response.Pkages;
                        setPackage(data2);
                    } else {
                        setPackage([]);
                        await showAlert(1); // Call showAlert function to display the alert
                        // setPackage('false');
                    }

                    // console.log(inputValues.pickupCity);
                    // console.log(inputValues.taxiType);
                    if (!response.ok) {
                        throw new Error('Failed to fetch data from API');
                    }

                    // Update state or do something with the response data if needed
                } else {
                    console.error('Access token is not defined');
                }
            }
        } catch (error) {
            console.error('Error fetching:', error);
        }

        try {
            if (fieldName === 'pickupCity2' || fieldName === 'taxiType2') {
                if (access_token && admin_id && user_type) {
                    // const user_type = 'spoc';

                    const tour_type = '2';
                    const formData = new URLSearchParams();
                    formData.append('city_id', fieldName === 'pickupCity2' ? value : inputValues.pickupCity2);
                    formData.append('taxi_type_id', fieldName === 'taxiType2' ? value : inputValues.taxiType2);
                    formData.append('tour_type', tour_type);
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('access_token', access_token);

                    const response = await fetch('https://demo.taxivaxi.com/reactapi/taxis/getRateByCityAndTaxi', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    console.log(inputValues.pickupCity2);
                    console.log(inputValues.taxiType2);
                    const data = await response.json();
                    console.log(data);

                    if (data.success === '1') {
                        const data2 = data.response.Pkages;
                        setPackage2(data2);
                    } else {
                        setPackage2([]);
                        await showAlert(1); // Call showAlert function to display the alert
                        // setPackage('false');
                    }

                    // console.log(inputValues.pickupCity);
                    // console.log(inputValues.taxiType);
                    if (!response.ok) {
                        throw new Error('Failed to fetch data from API');
                    }

                    // Update state or do something with the response data if needed
                } else {
                    console.error('Access token is not defined');
                }
            }
        } catch (error) {
            console.error('Error fetching:', error);
        }
    };
    return (
        <div className="panel" id="justify_pills">
            <div className="text-center">
                <h5 className="text-xs font-semibold dark:text-white-light ml-2">ADD TAXI BOOKING</h5>
            </div>
            <div className="mb-5">
                <Tab.Group>
                    <Tab.List className="mt-3 flex flex-wrap justify-center border-b border-white-light dark:border-[#191e3a]">
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${
                                        selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                    } ' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a] dark:hover:border-b-black`}
                                >
                                    Local
                                </button>
                            )}
                        </Tab>
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${
                                        selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                    } dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a]`}
                                >
                                    Outstation
                                </button>
                            )}
                        </Tab>
                    </Tab.List>
                    <Tab.Panels>
                        <Tab.Panel>
                        <form className="space-y-0.5 p-5 Add_form" onSubmit={handleSubmit}>
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup City<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                onChange={(e) => handle('pickupCity', e.target.value)}
                                                onBlur={() => handleInputBlur('pickupCity')}
                                                // onChange={(e)=> handle}
                                                required
                                            >
                                                <option value="">Select a city</option>
                                                {cities.length > 0 &&
                                                    cities.map((city) => (
                                                        <option key={city.id} value={city.id}>
                                                            {city.name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Expected kms Usage<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="expectedKmsUsage"
                                                type="number"
                                                // placeholder="Pickup Location"
                                                className="form-input"
                                                value={inputValues.expectedKmsUsage}
                                                onChange={(e) => handleInputChange('expectedKmsUsage', e.target.value)}
                                                onBlur={() => handleInputBlur('expectedKmsUsage')}
                                            />
                                        </div>
                                    </div>
                                   
                                </div>
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                    
                                <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup Location<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <ReactGoogleAutocomplete
                                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                language="en"
                                                className="form-input"
                                                value={inputValues.pickupLocation}
                                                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('pickupLocation', e.target.value)}
                                                country="country:in|country:ca" // Limit to US and Canada (optional)
                                                onSelect={handleSelect}
                                                // onBlur={() => handleInputBlur('pickupLocation')}
                                            />
                                            {/* <ul>
                                                {predictions.map((prediction) => (
                                                    <li key={prediction.place_id}>{prediction.description}</li>
                                                ))}
                                            </ul> */}

                                            <div className="error test2 text-danger">{errors.pickupLocation}</div>
                                        </div>
                                    </div>

                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Expected Hours Usage<span>*</span>
                                        </label>

                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="expectedHoursUsage"
                                                type="number"
                                                // placeholder="Pickup Location"
                                                className="form-input"
                                                value={inputValues.expectedHoursUsage}
                                                onChange={(e) => handleInputChange('expectedHoursUsage', e.target.value)}
                                                onBlur={() => handleInputBlur('expectedHoursUsage')}
                                            />
                                        </div>
                                    </div>        
                                </div>
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup DateTime<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="pickupDateTime"
                                                type="datetime-local"
                                                placeholder="Pickup DateTime"
                                                className="form-input"
                                                value={inputValues.pickupDateTime}
                                                onChange={(e) => handleInputChange('pickupDateTime', e.target.value)}
                                                onBlur={() => handleInputBlur('pickupDateTime')}
                                            />
                                            <div className="error test2 text-danger">{errors.pickupDateTime}</div>
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Suggested Package<span>*</span>
                                        </label>

                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="suggestedPackage"
                                                type="text"
                                                // placeholder="Pickup Location"
                                                className="form-input"
                                                value={packages.length > 0 ? packages[0].package_name : ''}
                                                onChange={(e) => handleInputChange('suggestedPackage', e.target.value)}
                                                onBlur={() => handleInputBlur('suggestedPackage')}
                                            />
                                            <div className="error test2 text-danger">{errors.suggestedPackage}</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Taxi Type<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                value={inputValues.taxiType}
                                                onChange={(e) => handleInputChange('taxiType', e.target.value)}
                                                onBlur={() => handleInputBlur('taxiType')}
                                                onInput={(e) => handle}
                                                required
                                            >
                                                <option value="">--Select--</option>
                                                {taxiType.length > 0 &&
                                                    taxiType.map((Taxi) => (
                                                        <option key={Taxi.id} value={Taxi.id}>
                                                            {Taxi.name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Selected Package<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                onChange={(e) => handleInputChange('selectedPackage', e.target.value)}
                                                onBlur={() => handleInputBlur('selectedPackage')}
                                                required
                                            >
                                                {packages.map((Package) => (
                                                    <option key={Package.id} value={Package.package_name}>
                                                        {Package.package_name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    </div>
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                        <div className="flex sm:flex-row flex-col center">
                                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                Assessment City<span>*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <select
                                                    id="ctnSelect1"
                                                    className="form-select text-white-dark"
                                                    onChange={(e) => handleInputChange('assess_city', e.target.value)}
                                                    onBlur={() => handleInputBlur('assess_city')}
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
                                
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                <div className="flex sm:flex-row flex-col center">
                                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                Assessmet Code<span>*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <select
                                                    id="ctnSelect1"
                                                    className="form-select text-white-dark"
                                                    onChange={(e) => handleInputChange('assess_code', e.target.value)}
                                                    onBlur={() => handleInputBlur('assess_code')}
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
                                    <div className="flex sm:flex-row flex-col center ">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Number Of Employee<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                onBlur={() => handleInputBlur('numberOfEmployees')}
                                                onChange={handleNumberOfEmployeesChange}
                                                required
                                            >
                                                {/* <option></option> */}
                                                <option>1</option>
                                                <option>2</option>
                                                <option>3</option>
                                                <option>4</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                <h5 className="text-xs  dark:text-white-light text-center">EMPLOYEE DETAILS</h5>

                                    <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                        {[...Array(numberOfEmployees)].map((_, index) => (
                                            <div key={index} className="flex sm:flex-row flex-col center">
                                                <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                    Employee {index + 1}
                                                    <span>*</span>
                                                </label>
                                                {/* <div className='input-width'> */}
                                                <div className="grid lg:grid-cols-2 w-full">
                                                    <select id={`employee${index + 1}`} className="form-select text-white-dark" required>
                                                        <option value="">--Select--</option>
                                                        {employee.length > 0 &&
                                                            employee.map((Employee) => (
                                                                <option key={Employee.people_cid} value={Employee.people_name}>
                                                                    {Employee.people_name}| {Employee.people_cid}
                                                                </option>
                                                            ))}
                                                    </select>
                                                    <div className="sm:flex-row flex-col">
                                                        <input
                                                            id={`horizontalName${index + 1}`}
                                                            type="text"
                                                            placeholder="Contact Number"
                                                            className="form-input"
                                                            onChange={(e) => handleInputChange('employee', e.target.value)}
                                                            onBlur={() => handleInputBlur('employee')}
                                                        />
                                                        <div className="error test2 text-danger">{errors.employee}</div>
                                                    </div>
                                                </div>
                                            </div>
                                            //  </div>
                                        ))}
                                    </div>
                                    <div>
                                        <div className="grid lg:grid-cols-3 p-2 gap-5"></div>
                                    </div>
                                </div>

                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-20 mt-6">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <button type="submit" className="btn btn-primary mr-2">
                                            Apply For Approval And Book
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </Tab.Panel>
                        <Tab.Panel>
                            <form className="space-y-2 p-5 Add_form" onSubmit={handleSubmit2}>
                                <div className="grid lg:grid-cols-3 gap-5 p-2 mt-2">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup City<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                onChange={(e) => handleInputChange('pickupCity2', e.target.value)}
                                                onBlur={() => handleInputBlur('pickupCity2')}
                                                required
                                            >
                                                <option value="">Select a city</option>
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
                                            Pickup Location<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            {/* <div className="sm:flex-row flex-col center w-full"> */}
                                            <ReactGoogleAutocomplete
                                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                language="en"
                                                className="form-input"
                                                country="country:in|country:ca" // Limit to US and Canada (optional)
                                                onChange={handleSelect}
                                            />
                                            <div className="error test2 text-danger">{errors.pickupLocation2}</div>
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Drop Location<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <ReactGoogleAutocomplete
                                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                language="en"
                                                className="form-input"
                                                country="country:in|country:ca" // Limit to US and Canada (optional)
                                                onChange={handleSelect}
                                            />
                                            <div className="error test2 text-danger">{errors.dropLocation}</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="grid lg:grid-cols-3 gap-5 p-2">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup DateTime<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="pickupDateTime"
                                                type="date"
                                                placeholder="Pickup DateTime"
                                                className="form-input"
                                                value={inputValues.pickupDateTime}
                                                onChange={(e) => handleInputChange('pickupDateTime2', e.target.value)}
                                                onBlur={() => handleInputBlur('pickupDateTime2')}
                                            />
                                            <div className="error test2 text-danger">{errors.pickupDateTime2}</div>
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Number Of Days<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="numberOfDays"
                                                type="number"
                                                placeholder="Pickup DateTime"
                                                className="form-input"
                                                value={inputValues.numberOfDays}
                                                onChange={(e) => handleInputChange('numberOfDays2', e.target.value)}
                                                onBlur={() => handleInputBlur('numberOfDays2')}
                                            />
                                            <div className="error test2 text-danger">{errors.numberOfDays2}</div>
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Taxi Type<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                value={inputValues.taxiType}
                                                onChange={(e) => handleInputChange('taxiType2', e.target.value)}
                                                onBlur={() => handleInputBlur('taxiType2')}
                                                onInput={(e) => handle}
                                                required
                                            >
                                                <option value="">--Select--</option>
                                                {taxiType.length > 0 &&
                                                    taxiType.map((Taxi) => (
                                                        <option key={Taxi.id} value={Taxi.name}>
                                                            {Taxi.name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="grid lg:grid-cols-3 gap-5 p-2">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Selected Package<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                onChange={(e) => handleInputChange('selectedPackage2', e.target.value)}
                                                onBlur={() => handleInputBlur('selectedPackage2')}
                                                required
                                            >
                                                {packages.map((Package) => (
                                                    <option key={Package.id} value={Package.package_name}>
                                                        {Package.package_name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Assessmet Code<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                onChange={(e) => handleInputChange('assess_code2', e.target.value)}
                                                onBlur={() => handleInputBlur('assess_code2')}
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
                                            Assessment City<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                onChange={(e) => handleInputChange('assess_city2', e.target.value)}
                                                onBlur={() => handleInputBlur('assess_city2')}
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
                                </div>
                                <div className="grid lg:grid-cols-3 gap-5 p-2">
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
                                                onChange={(e) => handleInputChange('bookingReason2', e.target.value)}
                                                onBlur={() => handleInputBlur('bookingReason2')}
                                            />
                                            <div className="error test2 text-danger">{errors.bookingReason2}</div>
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Number Of Employee<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                onBlur={() => handleInputBlur('numberOfEmployees2')}
                                                onChange={handleNumberOfEmployeesChange}
                                                required
                                            >
                                                {/* <option></option> */}
                                                <option>1</option>
                                                <option>2</option>
                                                <option>3</option>
                                                <option>4</option>
                                            </select>
                                        </div>
                                    </div>
                                    {[...Array(numberOfEmployees)].map((_, index) => (
                                        <div key={index} className="flex sm:flex-row flex-col center">
                                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                Employee {index + 1}
                                                <span>*</span>
                                            </label>
                                            {/* <div className='input-width'> */}
                                            <div className="grid lg:grid-cols-2 w-full">
                                                <select id={`employee${index + 1}`} className="form-select text-white-dark" required>
                                                    <option>--Select--</option>
                                                    {employee.length > 0 &&
                                                        employee.map((Employee) => (
                                                            <option key={Employee.people_cid} value={Employee.people_name}>
                                                                {Employee.people_name}| {Employee.people_cid}
                                                            </option>
                                                        ))}
                                                </select>
                                                <div className="sm:flex-row flex-col center w-full ">
                                                    <input
                                                        id={`horizontalName${index + 1}`}
                                                        type="text"
                                                        placeholder="Contact Number"
                                                        className="form-input"
                                                        onChange={(e) => handleInputChange('employee2', e.target.value)}
                                                        onBlur={() => handleInputBlur('employee2')}
                                                    />
                                                    <div className="error test2 text-danger">{errors.employee2}</div>
                                                </div>
                                            </div>
                                        </div>
                                        //  </div>
                                    ))}
                                </div>
                                <div>
                                    <div className="grid lg:grid-cols-3 p-2 gap-5"></div>
                                </div>

                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-20 mt-6">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <button type="submit" className="btn btn-primary mr-2">
                                            Apply For Approval And Book
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </Tab.Panel>
                    </Tab.Panels>
                </Tab.Group>
            </div>
        </div>
    );
};

export default AddTaxiBookings;
