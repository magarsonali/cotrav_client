import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { useForm, SubmitHandler } from 'react-hook-form';
import Select, { ActionMeta, SingleValue } from 'react-select';
import Assessment from '../../Admin/AssessmentCode';
interface InputState {
    from_station: string;
    to_station: string;
    people_contact: string;
    bookingReason: string;
    pickup_time_from: string;
    pickup_time_to: string;
    Preferred: string;
    boarding: string;
    assessment_city: string;
    assessment_code: string;
    coach_priority_1: string;
    coach_priority_2: string;
    coach_priority_3: string;
    numberOfEmployees: string;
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
interface Stations {
    id: number;
    station_name: string;
    station_code:string;
}
interface Employee {
    id:string;
    people_name: string;
    people_cid: string;
    people_contact: string;
    age: string;
    gender: string;
    id_proof_type: string;
    id_proof_no: string;
}
interface AssessmentOption {
    value: string;
    label: string;
  }
interface codeOption{
    value:string;
    label:string;
}
interface EmployeeOption{
    value:string;
    label:string;
}
interface StationOption{
    value: string;
    label:string;
}

const AddTrainBookings = () => {
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const access_token = localStorage.getItem('access_token');
    const admin_id = localStorage.getItem('admin_id');
    const subgroup_id = localStorage.getItem('subgroup_id');
    const group_id = localStorage.getItem('group_id');
    const user_type = localStorage.getItem('userRole');
    const navigate = useNavigate();
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const [station, setStations] = useState<Stations[]>([]);
    const has_auth_level = localStorage.getItem('has_auth_level') == '1';
    const has_auth_level2 = localStorage.getItem('has_auth_level') == '0';
    const Train = localStorage.getItem('is_train') == '0';
    // console.log(group_id);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();
    const handleSelect = (place: any) => {};
    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);

    useEffect(() => {
        const value = localStorage.getItem('has_single_employee');
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);

    // Function to handle change in the number of employees dropdown

    // Function to handle change in the number of employees dropdown
    
    const [inputValues, setInputValues] = useState({
        from_station: '',
        to_station: '',
        bookingReason: '',
        pickup_time_from: '',
        pickup_time_to: '',
        coach_priority_1: '',
        coach_priority_2: '',
        coach_priority_3: '',
        Preferred: '',
        boarding: '',
        assessment_city: '',
        assessment_code: '',
        people_contact: '',
        numberOfEmployees: '',
    });

    // const [errors, setErrors] = useState({
    //     from_station: '',
    //     to_station: '',
    //     Preferred: '',
    //     bookingReason: '',
    //     pickup_time_from: '',
    //     pickup_time_to: '',
    //     coach_priority_1: '',
    //     coach_priority_2: '',
    //     coach_priority_3: '',
    //     boarding: '',
    //     assessment_city: '',
    //     assessment_code: '',
    // });

    // Function to handle input field change
    const handleInputChange = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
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

    // Function to fetch codes
    const [codeoptions, setcodeOptions] = useState<codeOption[]>([])
    const fetchCode = async () => {
        try {
            if (access_token && admin_id && user_type) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user_type', user_type);
                formData.append('admin_id', admin_id);

                const response = await fetch(`${API_BASE_URL}/getAllCodesByServiceDate`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.AssCodes;
                const formatted :codeOption[] =data.response.AssCodes.map((Assessment: any) =>({
                    key: Assessment.id,
                    value: `${Assessment.assessment_code}  ${Assessment.code_desc}`,
                    label: `${Assessment.assessment_code}  ${Assessment.code_desc}`,
                }));
                setcodeOptions(formatted);
                // console.log(formatted);
                // setCode(data2);
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    const handleCodeChange = (selectedOption: SingleValue<codeOption>, actionMeta: ActionMeta<codeOption>) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_code: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_code: '' });
          }
    };
    useEffect(() => {
        fetchAssCities();
    }, []);

    // Function to fetch cities
    const [options, setOptions] = useState<AssessmentOption[]>([]);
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
                const formatted: AssessmentOption[]= data.response.Cities.map((Assessment_city:any)=> ({
                    key: Assessment_city.id,
                    value: Assessment_city.name,
                    label: Assessment_city.name,
                }));
                setOptions(formatted)
                // console.log(data2);
                // setAsseCity(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };


    const handleCityChange = (selectedOption: SingleValue<AssessmentOption>, actionMeta: ActionMeta<AssessmentOption>) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_city: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_city: '' });
          }
    };
    
    const OnSubmit = async () => {
        // e.preventDefault();

        try {
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('from_city', inputValues.from_station);
                    formData.append('to_city', inputValues.to_station);
                    formData.append('boarding_point', inputValues.boarding);
                    formData.append('coach_type_priority_1', inputValues.coach_priority_1);
                    formData.append('coach_type_priority_2', inputValues.coach_priority_2);
                    formData.append('coach_type_priority_3', inputValues.coach_priority_3);
                    formData.append('preferred_trains', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('no_of_seats', numberOfEmployees.toString());

                    const pickupTimeFrom = new Date(inputValues.pickup_time_from);
                    const pickupTimeTo = new Date(inputValues.pickup_time_to);

                    const formattedPickupTimeFrom = pickupTimeFrom.toISOString().slice(0, 16).replace('T', ' ');
                    const formattedPickupTimeTo = pickupTimeTo.toISOString().slice(0, 16).replace('T', ' ');
                    const time_range = `${formattedPickupTimeTo}::${formattedPickupTimeFrom}`;
                    formData.append('time_range', time_range);


                    employeeDetails.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`employee_contact_${index + 1}`, (emp as Employee).people_contact);
                            formData.append(`age_${index + 1}`, (emp as Employee).age);
                            formData.append(`gender_${index + 1}`, (emp as Employee).gender);
                            formData.append(`id_proof_type_${index + 1}`, (emp as Employee).id_proof_type);
                            formData.append(`id_proof_no_${index + 1}`, (emp as Employee).id_proof_no);
                        }
                    });
                    
                        
                    console.log('Form Data:', formData.toString());
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        text: 'Are you sure you want to Add this booking?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#d33',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Yes!',
                        customClass:'sweet-alerts',
                    });

                    // console.log(inputValues.pickupDateTime);
                  
                    if (confirmation.isConfirmed) {
                        const response = await fetch(`${API_BASE_URL}/trains/addTrainBooking`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();
                        if (response.ok && data.success === "1") {
                           
                            const message = data.response.Message;
                
                           
                            navigate('/Spoc/Train', { state: { message } });
                        } else {
                            const message2 = data.error;
                             navigate('/Spoc/Train', { state: { message2 } });
                        }
                        //   console.log(data);
                    
                    }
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
                    formData.append('from_city', inputValues.from_station);
                    formData.append('to_city', inputValues.to_station);
                    formData.append('boarding_point', inputValues.boarding);
                    formData.append('coach_type_priority_1', inputValues.coach_priority_1);
                    formData.append('coach_type_priority_2', inputValues.coach_priority_2);
                    formData.append('coach_type_priority_3', inputValues.coach_priority_3);
                    formData.append('preferred_trains', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('employee_id_1', '');
                    formData.append('employee_name_1', '');
                    formData.append('contact_1"', '');
                    formData.append('age_1', '');
                    formData.append('gender_1', '');
                    formData.append('id_proof_type_1', '');
                    formData.append('id_proof_no_1', '');
                    
                   
                   
                    const response = await fetch(`${API_BASE_URL}/trains/addTrainBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    if (response.ok && data.success === "1") {
                           
                        const message = data.response.Message;
            
                       
                        navigate('/Spoc/Train', { state: { message } });
                    } else {
                        const message2 = data.error;
                         navigate('/Spoc/Train', { state: { message2 } });
                    }
                    //   console.log(data);
                }
            }
        } 
         catch (error) {
            console.error('Error adding booking:', error);
        }
    };
    useEffect(() => {
        fetchEmployee();
    }, []);

    // Function to fetch employee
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
                // console.log(data);
                // console.log(data2);
                setEmployee(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };

    useEffect(() => {
        fetchStation();
    }, []);

    // Function to fetch station
    const [Stationoption, setStationOptions]= useState<StationOption[]>([]);
    const fetchStation = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/trains/getAllStations`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                // console.log(data);
                const data2 = data.response.Stations;
                const formatted : StationOption[]= data2.map((Station: any)=> ({
                    key:Station.id,
                    value:`${Station.station_name}(${Station.station_code})`,
                    label:`${Station.station_name}(${Station.station_code})`
                }))
                //  console.log(data);
                // console.log(data2);
                setStationOptions(formatted);
                // setStations(data2);
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };

    const handleFromStationChange = (selectedOption: SingleValue<StationOption>, actionMeta: ActionMeta<StationOption>) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, from_station: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, from_station: '' });
          }
    };
    const handleToStationChange = (selectedOption: SingleValue<codeOption>, actionMeta: ActionMeta<codeOption>) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, to_station: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, to_station: '' });
          }
    };


   
    const [employeeDetails, setEmployeeDetails] = useState<Array<Employee | {}>>([]);
      const [selectedEmployees, setSelectedEmployees] = useState<Set<string>>(new Set());
    const [previousSelections, setPreviousSelections] = useState<Array<string | null>>([]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const handleNumberOfEmployeesChange = (value: any) => {
        const num = parseInt(value, 10);
        setNumberOfEmployees(num);
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = new Array(num).fill({}).map((_, index) => prevDetails[index] || {});
            setPreviousSelections(new Array(num).fill(null));
            return updatedDetails;
        });
    };

    const handleEvent = (employeeIndex: number, people_name: string) => {
        if (selectedEmployees.has(people_name) && previousSelections[employeeIndex] !== people_name) {
            setErrorMessage('Select another employee');
            return;
        } else {
            setErrorMessage(null);
        }

        const selectedEmployee = employee.find((emp) => emp.people_name === people_name) || {};

        setEmployeeDetails((prevDetails) => {
            const updatedDetails = [...prevDetails];
            updatedDetails[employeeIndex] = { ...updatedDetails[employeeIndex], ...selectedEmployee };
            return updatedDetails;
        });

        setSelectedEmployees((prevSelected) => {
            const updatedSelected = new Set(prevSelected);
            const previousSelection = previousSelections[employeeIndex];

            if (previousSelection) {
                updatedSelected.delete(previousSelection);
            }

            if (people_name) {
                updatedSelected.add(people_name);
            }

            const updatedSelections = [...previousSelections];
            updatedSelections[employeeIndex] = people_name;
            setPreviousSelections(updatedSelections);

            return updatedSelected;
        });
    };

   
    const handleChange = (index: number, field: string, value: string) => {
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = [...prevDetails];
            updatedDetails[index] = {
                ...updatedDetails[index],
                [field]: value,
            };
            return updatedDetails;
        });
    };

    
    const formatDate = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    };
    const getCurrentDateTime = () => {
        const date = new Date();
        return formatDate(date);
             }
    const currentDateTime = getCurrentDateTime();
    const [contactNumber, setContactNumber] = useState('');
    const [emperror, setError] = useState('')
    const handleKeypress = (e: React.KeyboardEvent<HTMLInputElement>) => {
       
        const charCode = e.charCode;

        // Allow only digits (0-9)
        if (charCode < 48 || charCode > 57) {
          e.preventDefault();
          return;
        }
      
        const inputTarget = e.target as HTMLInputElement;
        const value = inputTarget.value;
      
        // Limit input to 10 digits
        if (value.length >= 10) {
          e.preventDefault();
          return;
        }
        
};
const handleContact = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (value.length < 10) {
      setError('Contact number should be  10 digits');
    } else {
      setError('');
    }

    setContactNumber(value);
  };
  //Validation for Id proof

  const [idCardNumberError, setIdCardNumberError] = useState('');
const idProofTypeValidation = (idProofType: string, idCardNumber: string) => {
  switch (idProofType) {
    case 'Adhar Card':
      // Adhar Card number validation (12 digits)
      return /^[0-9]{12}$/.test(idCardNumber);
    case 'Pan Card':
      // Pan Card number validation (10 characters, alphanumeric)
      return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(idCardNumber);
    case 'Voter ID':
      // Voter ID number validation (10 digits)
      return /^[0-9]{10}$/.test(idCardNumber);
    case 'Driving License':
      // Driving License number validation (15-20 characters, alphanumeric)
      return /^[A-Z]{2}[0-9]{13}[A-Z]{1}$/.test(idCardNumber);
    default:
      return true; // no validation for other ID proof types
  }
};

const handleIdCardNumberChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
  const idProofType = (employeeDetails[index] as Employee)?.id_proof_type;
  const idCardNumber = e.target.value;
  const isValid = idProofTypeValidation(idProofType, idCardNumber);

  if (!isValid) {
    // show error message or alert
    setIdCardNumberError(`Invalid ID Card Number for ${idProofType}`);
  } else {
    setIdCardNumberError('');
    // update employeeDetails state
    handleChange(index, 'id_proof_no', idCardNumber);
  }
};
    return (
        <div className="panel" id="justify_pills">
            <div className="text-center">
                <h5 className="text-xs font-semibold dark:text-white-light text-center">ADD TRAIN BOOKINGS</h5>
            </div>
            <form className="space-y-2 p-0.5 center " onSubmit={handleSubmit(OnSubmit)}>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Form Station<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <Select
                            id="from_city"
                            className="Select input text-white-dark"
                         
                            value={options.find(option => option.value === inputValues.from_station) }
                            onChange={handleFromStationChange}
                            options={Stationoption}
                            isClearable
                            placeholder="--Select--"
                            classNamePrefix="select"
                            required
                            
                            // styles={customStyles}
                            />
                            {/* <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('from_station', e.target.value)}
                                // onBlur={() => handleInputBlur('from_station')}
                                required
                            >
                                <option value=''>--Select--</option>
                                {station.length > 0 &&
                                    station.map((Stations) => (
                                        <option key={Stations.id} value={`${Stations.station_name} (${Stations.station_code})`}>
                                            {Stations.station_name} ({Stations.station_code})
                                        </option>
                                    ))}
                            </select> */}

                            {/* <div className="error test2 text-danger">{errors.from_station}</div> */}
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
                                value={inputValues.coach_priority_1}
                                onChange={(e) => handleInputChange('coach_priority_1', e.target.value)}
                                // onBlur={() => handleInputBlur('coach_priority_1')}
                                required
                            >
                               <option value=''>--Select--</option>
                                <option value='First AC (1A)'>First AC (1A)</option>
                                <option value='Executive Class(EC)'>Executive Class(EC)</option>
                                <option value='First Class (FC)'>First Class (FC)</option>
                                <option value='Third AC (3A)'>Third AC (3A)</option>
                                <option value='Third AC Economy(3E)'>Third AC Economy(3E)</option>
                                <option value='Second AC (2A)'>Second AC (2A)</option>
                                <option value='Sleeper (SL)'>Sleeper (SL)</option>
                                <option value='Chair Car (CC)'>Chair Car (CC)</option>
                                <option value='Second Sitting(2S)'>Second Sitting(2S)</option>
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
                        <Select
                            id="from_city"
                            className="Select input text-white-dark"
                         
                            value={options.find(option => option.value === inputValues.to_station) }
                            onChange={handleToStationChange}
                            options={Stationoption}
                            isClearable
                            placeholder="--Select--"
                            classNamePrefix="select"
                            required
                            
                            // styles={customStyles}
                            />
                            {/* <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('to_station', e.target.value)}
                                // onBlur={() => handleInputBlur('to_station')}
                                required
                            >
                                <option value=''>--Select--</option>
                                {station.length > 0 &&
                                    station.map((Stations) => (
                                        <option key={Stations.id} value={`${Stations.station_name} (${Stations.station_code})`}>
                                             {Stations.station_name} ({Stations.station_code})
                                        </option>
                                    ))}
                            </select> */}
                            {/* <div className="error test2 text-danger">{errors.to_station}</div> */}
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
                                value={inputValues.coach_priority_2}
                                onChange={(e) => handleInputChange('coach_priority_2', e.target.value)}
                                // onBlur={() => handleInputBlur('coach_priority_2')}
                                required
                            >
                                <option value=''>--Select--</option>
                                <option value='First AC (1A)'>First AC (1A)</option>
                                <option value='Executive Class(EC)'>Executive Class(EC)</option>
                                <option value='First Class (FC)'>First Class (FC)</option>
                                <option value='Third AC (3A)'>Third AC (3A)</option>
                                <option value='Third AC Economy(3E)'>Third AC Economy(3E)</option>
                                <option value='Second AC (2A)'>Second AC (2A)</option>
                                <option value='Sleeper (SL)'>Sleeper (SL)</option>
                                <option value='Chair Car (CC)'>Chair Car (CC)</option>
                                <option value='Second Sitting(2S)'>Second Sitting(2S)</option>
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
                                id="pickup_time_from"
                                type="datetime-local"
                                placeholder="pickup_time_from"
                                className="form-input"
                                value={inputValues.pickup_time_from}
                                onChange={(e) => handleInputChange('pickup_time_from', e.target.value)}
                                min={currentDateTime}
                                // onBlur={() => handleInputBlur('pickup_time_from')}
                                required
                            />
                            {/* <div className="error test2 text-danger">{errors.pickup_time_from}</div> */}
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
                                value={inputValues.coach_priority_3}
                                onChange={(e) => handleInputChange('coach_priority_3', e.target.value)}
                                // onBlur={() => handleInputBlur('coach_priority_3')}
                                required
                            >
                              
                                <option value=''>--Select--</option>
                                <option value='First AC (1A)'>First AC (1A)</option>
                                <option value='Executive Class(EC)'>Executive Class(EC)</option>
                                <option value='First Class (FC)'>First Class (FC)</option>
                                <option value='Third AC (3A)'>Third AC (3A)</option>
                                <option value='Third AC Economy(3E)'>Third AC Economy(3E)</option>
                                <option value='Second AC (2A)'>Second AC (2A)</option>
                                <option value='Sleeper (SL)'>Sleeper (SL)</option>
                                <option value='Chair Car (CC)'>Chair Car (CC)</option>
                                <option value='Second Sitting(2S)'>Second Sitting(2S)</option>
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
                                id="pickup_time_to"
                                type="datetime-local"
                                placeholder="Pickup Time To"
                                className="form-input"
                                value={inputValues.pickup_time_to}
                                onChange={(e) => handleInputChange('pickup_time_to', e.target.value)}
                                min={currentDateTime}
                                // onBlur={() => handleInputBlur('pickup_time_to')}
                                required
                            />
                            {/* <div className="error test2 text-danger">{errors.pickup_time_to}</div> */}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Assessment City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <Select
                            id="assessment_code"
                            className="Select input text-white-dark"
                            value={options.find(option => option.value === inputValues.assessment_city) }
                            onChange={handleCityChange}
                            options={options}
                            isClearable
                            placeholder="--Select--"
                            classNamePrefix="select"
                            required
                            
                            />
                            {/* <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                value={inputValues.assessment_city}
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
                            </select> */}
                        </div>
                    </div>
                    
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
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
                                // onBlur={() => handleInputBlur('boarding')}
                                required
                            />
                            {/* <div className="error test2 text-danger">{errors.boarding}</div> */}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Assessmet Code<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <Select
                            id="assessment_code"
                            className="Select input text-white-dark"
                         
                            value={options.find(option => option.value === inputValues.assessment_code) }
                            onChange={handleCodeChange}
                            options={codeoptions}
                            isClearable
                            placeholder="--Select--"
                            classNamePrefix="select"
                            required
                            // styles={customStyles}
                            />
                            {/* <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                value={inputValues.assessment_code}
                                onChange={(e) => handleInputChange('assessment_code', e.target.value)}
                                // onBlur={() => handleInputBlur('assessment_code')}
                                required
                            >
                                <option value="">--Select--</option>
                                {code.length > 0 &&
                                    code.map((Assessment) => (
                                        <option key={Assessment.id} value={Assessment.assessment_code}>
                                            {Assessment.assessment_code} {Assessment.code_desc}
                                        </option>
                                    ))}
                            </select> */}
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Preferred Trains Name/Number <span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="Preferred"
                                type="text"
                                placeholder="Preferred Train"
                                className="form-input"
                                value={inputValues.Preferred}
                                onChange={(e) => handleInputChange('Preferred', e.target.value)}
                                // onBlur={() => handleInputBlur('Preferred')}
                                required
                            />
                            {/* <div className="error test2 text-danger">{errors.Preferred}</div> */}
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
                                className="textarea"
                                value={inputValues.bookingReason}
                                onChange={(e) => handleInputChange('bookingReason', e.target.value)}
                                // onBlur={() => handleInputBlur('bookingReason')}
                            />
                            {/* <div className="error test2 text-danger">{errors.bookingReason}</div> */}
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
                                    onChange={(e)=>handleNumberOfEmployeesChange(e.target.value)}
                                    required
                                >
                                   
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
                <hr></hr><br></br>
               
                <div>
                {hasSingleEmployee === 0 && numberOfEmployees > 0 && (
                <>
                    <div>
                        <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                    </div>
                    {/* {errorMessage && (
                        <div style={{ color: 'red', fontSize: '14px', textAlign: 'center' }}>{errorMessage}</div>
                    )} */}
                    <br />
                    <div className="grid lg:grid-cols-1 p-2 Add_form space-y-2">
                        {[...Array(numberOfEmployees)].map((_, index) => (
                            <div key={index} className="flex sm:flex-row flex-col center">
                                <label htmlFor={`horizontalEmail${index + 1}`} className="mb-0 label_width_employee sm:ltr:mr-2 rtl:ml-2">
                                    Employee {index + 1}
                                    <span>*</span>
                                </label>
                                <div className="grid lg:grid-cols-6 w-full">
                                    <select
                                        id={`employee${index + 1}`}
                                        className="form-select text-white-dark"
                                        value={(employeeDetails[index] as Employee)?.people_name || ''}
                                        onChange={(e) => handleEvent(index, e.target.value)}
                                        required
                                    >
                                        <option value="">--Select--</option>
                                        {employee.map((emp) => (
                                            <option
                                                key={emp.people_cid}
                                                value={emp.people_name}
                                                className={selectedEmployees.has(emp.people_name) && (employeeDetails[index] as Employee)?.people_name !== emp.people_name ? 'option-faded' : 'option-dark'}
                                                disabled={selectedEmployees.has(emp.people_name) && (employeeDetails[index] as Employee)?.people_name !== emp.people_name}
                                            >
                                                {emp.people_name} | {emp.people_cid}
                                            </option>
                                        ))}
                                    </select>

                                    <div className="sm:flex-row flex-col center w-full">
                                        <input
                                            id={`contact_number${index + 1}`}
                                            type="text"
                                            placeholder="Contact Number"
                                            className="form-input"
                                            value={(employeeDetails[index] as Employee)?.people_contact || ''}
                                            onChange={(e) => { handleChange(index, 'people_contact', e.target.value); handleContact(e); }}
                                            onKeyPress={handleKeypress}
                                            required
                                        />
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <input
                                            id={`Age${index + 1}`}
                                            type="text"
                                            placeholder="Age Of Passenger"
                                            className="form-input"
                                            value={(employeeDetails[index] as Employee)?.age || ''}
                                            onChange={(e) => handleChange(index, 'age', e.target.value)}
                                        />
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <select
                                            id={`gender${index + 1}`}
                                            className="form-select text-white-dark"
                                            value={(employeeDetails[index] as Employee)?.gender || ''}
                                            onChange={(e) => handleChange(index, 'gender', e.target.value)}
                                            required
                                        >
                                            <option value="">Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <select
                                            id={`idProofType${index + 1}`}
                                            className="form-select text-white-dark"
                                            value={(employeeDetails[index] as Employee)?.id_proof_type || ''}
                                            onChange={(e) => handleChange(index, 'id_proof_type', e.target.value)}
                                        >
                                            <option value="ID Proof Type">ID Proof Type</option>
                                            <option value="Adhar Card">Adhar Card</option>
                                            <option value="Pan Card">Pan Card</option>
                                            <option value="Voter ID">Voter ID</option>
                                            <option value="Driving License">Driving License</option>
                                        </select>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center w-full">
                                        <input
                                            id={`idCardNumber${index + 1}`}
                                            type="text"
                                            placeholder="ID Card Number"
                                            className="form-textarea"
                                            value={(employeeDetails[index] as Employee)?.id_proof_no || ''}
                                            onChange={(e) => { handleChange(index, 'id_proof_no', e.target.value); handleIdCardNumberChange(index, e); }}
                                        />
                                        
                                        {idCardNumberError && (
                                            <div style={{color: 'red', fontSize: '9px'}}>{idCardNumberError}</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="grid lg:grid-cols-3 p-2 gap-5"></div>
                </>
            )}
                </div>

                {Train ? (
        <div className="text-center text-danger">
          <p>You do not have access to add Train Booking..</p>
        </div>
      ) : (
        <>
          {has_auth_level && (
            <div className="flex justify-center">
              <div>
                <button type="submit" className="btn btn-primary mr-2">
                  Apply For Approval And Book
                </button>
              </div>
            </div>
          )}
          {has_auth_level2 && (
            <div className="flex justify-center">
              <div>
                <button type="submit" className="btn btn-primary mr-2">
                  Book Now
                </button>
              </div>
            </div>
          )}
        </>
      )}
            </form>
        </div>
    );
}


export default AddTrainBookings;
