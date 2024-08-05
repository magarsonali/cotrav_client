import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
interface InputState {
    pickupLocation: string;
    pickupDateTime: string;
    taxiType: string;
    bookingReason: string;
    numberOfEmployees: string;
    pickupCity: string;
    dropLocation: string;
    employee: string;
    numberOfDays: string;
    pickupFrom: string;
    pickupTo: string;
    Preferred: string;
    busPriority: string;
    boarding: string;
    assessment: string;
    card:string;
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
    people_name: string;
    people_cid: string;
}
const AddTrainBookings = () => {
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const access_token = sessionStorage.getItem('access_token');
    const admin_id = sessionStorage.getItem('admin_id');
    const subgroup_id = sessionStorage.getItem('subgroup_id');
    const group_id = sessionStorage.getItem('group_id');
    const user_type = sessionStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    // console.log(group_id);
    
    const handleSelect = (place: any) => {};

    // Function to handle change in the number of employees dropdown
    
    // Function to handle change in the number of employees dropdown
    const handleNumberOfEmployeesChange = (e: any) => {
        setNumberOfEmployees(parseInt(e.target.value));
    };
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
        pickupFrom: '',
        pickupTo: '',
        Preferred: '',
        busPriority: '',
        boarding: '',
        assessment: '',
        card:'',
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
        pickupFrom: '',
        pickupTo: '',
        busPriority: '',
        boarding: '',
        assessment: '',
        card:'',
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
                formData.append('pickup_location', inputValues.pickupCity);
                formData.append('pickup_datetime', inputValues.pickupDateTime);

                // console.log(inputValues.pickupDateTime);
                const response = await fetch('https://demo.taxivaxi.com/reactapi/bus/addBusBooking', {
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
                console.log(data);
                // console.log(data2);
                setEmployee(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };

   
       return (
        <div className="panel" id="justify_pills">
            <div className="text-center">
            <h5 className="text-xs font-semibold dark:text-white-light text-center">ADD TRAIN BOOKINGS</h5>
            </div>
            <form className="space-y-2 p-0.5 center " onClick={handleSubmit}>
            <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Form Station<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('busPriority', e.target.value)}
                                onBlur={() => handleInputBlur('busPriority')}
                                required
                            >
                                <option>--Select--</option>
                            </select>
                               
                            
                            <div className="error test2 text-danger">{errors.pickupCity}</div>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Coach Type Priority 1<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('busPriority', e.target.value)}
                                onBlur={() => handleInputBlur('busPriority')}
                                required
                            >
                                <option>First AC (1A)</option>
                                <option>Executive Class(EC)</option>
                                <option>First Class (FC)</option>
                                <option>Third AC (3A)</option>
                                <option>Third AC Economy(3E)</option>
                                <option>Second AC (2A)</option>
                                <option>Sleeper (SL)</option>
                                <option>Chair Car (CC)</option>
                                <option>Second Sitting(2S)</option>
                            </select>
                        </div>
                    </div>
                    </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            To Station<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('busPriority', e.target.value)}
                                onBlur={() => handleInputBlur('busPriority')}
                                required
                            >
                                <option>--Select--</option>
                            </select>
                            <div className="error test2 text-danger">{errors.dropLocation}</div>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Coach Type Priority 2<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('busPriority', e.target.value)}
                                onBlur={() => handleInputBlur('busPriority')}
                                required
                            >
                                 <option>First AC (1A)</option>
                                <option>Executive Class(EC)</option>
                                <option>First Class (FC)</option>
                                <option>Third AC (3A)</option>
                                <option>Third AC Economy(3E)</option>
                                <option>Second AC (2A)</option>
                                <option>Sleeper (SL)</option>
                                <option>Chair Car (CC)</option>
                                <option>Second Sitting(2S)</option>
                            </select>
                        </div>
                    </div>
               </div>
               <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
               <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Pickup Time Form<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="preferredBus"
                                type="date"
                                placeholder="Preferred Bus (If Any)"
                                className="form-input"
                                value={inputValues.pickupFrom}
                                onChange={(e) => handleInputChange('pickupFrom', e.target.value)}
                                onBlur={() => handleInputBlur('pickupFrom')}
                            />
                            <div className="error test2 text-danger">{errors.pickupFrom}</div>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Coach Type Priority 3<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('busPriority', e.target.value)}
                                onBlur={() => handleInputBlur('busPriority')}
                                required
                            >
                                <option>First AC (1A)</option>
                                <option>Executive Class(EC)</option>
                                <option>First Class (FC)</option>
                                <option>Third AC (3A)</option>
                                <option>Third AC Economy(3E)</option>
                                <option>Second AC (2A)</option>
                                <option>Sleeper (SL)</option>
                                <option>Chair Car (CC)</option>
                                <option>Second Sitting(2S)</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Pickup Time To<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="pickupTo"
                                type="date"
                                placeholder="Pickup Time To"
                                className="form-input"
                                value={inputValues.pickupTo}
                                onChange={(e) => handleInputChange('pickupTo', e.target.value)}
                                onBlur={() => handleInputBlur('pickupTo')}
                            />
                            <div className="error test2 text-danger">{errors.pickupTo}</div>
                        </div>
                    </div>  
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Preferred Trains Name/Number <span>*</span>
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
                    <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Assessment City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('assessment', e.target.value)}
                                onBlur={() => handleInputBlur('assessment')}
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
                            Boarding Stations<span>*</span>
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
                            Assessmet Code<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('assessment', e.target.value)}
                                onBlur={() => handleInputBlur('assessment')}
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
                    <div className="flex sm:flex-row flex-col center ">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Number Of Employee<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                // onBlur={() => handleInputBlur('suggestedPackage')}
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
                <h5 className="text-xs font-semibold text-center">EMPLOYEE DETAILS</h5>
                <div>
                
                    <div className="grid lg:grid-cols-1 p-2 Add_form">
                        {[...Array(numberOfEmployees)].map((_, index) => (
                            <div key={index} className="flex sm:flex-row flex-col center">
                                <label htmlFor="horizontalEmail" className="mb-0  sm:ltr:mr-2 rtl:ml-2">
                                    Employee {index + 1}
                                    <span>*</span>
                                </label>
                                {/* <div className='input-width'> */}
                                <div className="grid lg:grid-cols-6 w-full">
                                    <select id={`employee${index + 1}`} className="form-select text-white-dark" required>
                                    <option value="">--Select--</option>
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
                                            onChange={(e) => handleInputChange('employee', e.target.value)}
                                            onBlur={() => handleInputBlur('employee')}
                                        />
                                        <div className="error test2 text-danger">{errors.employee}</div>
                                        
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full ">
                                        <input
                                            id={`horizontalName${index + 1}`}
                                            type="text"
                                            placeholder="Age Of Passenger"
                                            className="form-input"
                                            onChange={(e) => handleInputChange('employee', e.target.value)}
                                            onBlur={() => handleInputBlur('employee')}
                                        />
                                        <div className="error test2 text-danger">{errors.employee}</div>
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <select
                                            id="ctnSelect1"
                                            className="form-select text-white-dark"
                                            // onBlur={() => handleInputBlur('suggestedPackage')}
                                            onChange={handleNumberOfEmployeesChange}
                                            required
                                        >
                                            <option>Gender</option>
                                            <option>Male</option>
                                            <option>Female</option>
                                        </select>
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <select
                                            id="ctnSelect1"
                                            className="form-select text-white-dark"
                                            // onBlur={() => handleInputBlur('suggestedPackage')}
                                            onChange={handleNumberOfEmployeesChange}
                                            required
                                        >
                                            {/* <option></option> */}
                                            <option>ID Proof Type</option>
                                            <option>Aadhar Card</option>
                                            <option>Voter ID</option>
                                            <option>Driving License</option>
                                            <option>PAN Card</option>
                                        </select>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                        
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="card"
                                // type="text"
                                placeholder="ID Card Number"
                                className="form-textarea"
                                value={inputValues.card}
                                onChange={(e) => handleInputChange('card', e.target.value)}
                                onBlur={() => handleInputBlur('card')}
                            />
                            <div className="error test2 text-danger">{errors.card}</div>
                        </div>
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
        </div>
    );
};

export default AddTrainBookings;
