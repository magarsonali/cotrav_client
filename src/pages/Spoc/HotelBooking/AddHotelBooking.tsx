import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { Navigate, useNavigate } from 'react-router-dom';
import { useForm, SubmitHandler } from 'react-hook-form';
import Select, { ActionMeta, SingleValue } from 'react-select';

interface InputState {
    From_city: string;
    Room_type1: string;
    Room_type2: string;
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
interface AssessmentOption {
    value: string;
    label: string;
  }
interface codeOption{
    value:string;
    label:string;
}
interface CityOption{
    value:string;
    label:string;
}
const AddHotelBookings = () => {
    const navigate = useNavigate();
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const access_token = localStorage.getItem('access_token');
    const admin_id = localStorage.getItem('admin_id');
    const admin_id_1 = localStorage.getItem('admin_id') == '1';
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
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    useEffect(() => {
        const value = localStorage.getItem('has_single_employee');
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);

   
    const [inputValues, setInputValues] = useState<InputState>({
        Location: '',
        From_city: '',
        Room_type1: '',
        Room_type2: '',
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

    const handle = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };
    const [employeeOptions, setEmployeeOptions] = useState<number[]>([]);
    const [hotelTime, setHotelTime] = useState<InputState>({
        Location: '',
        From_city: '',
        Room_type1: '',
        Room_type2: '',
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
        // Initialize other properties here...
    });

    const formatDate = (date:Date) => {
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
    };

    const roundToNearest15Minutes = (date : Date) => {
        const minutes = date.getMinutes();
        const roundedMinutes = Math.ceil(minutes / 15) * 15;
        date.setMinutes(roundedMinutes);
        return date;
    };

    useEffect(() => {
        // Get current time and round to the nearest 15 minutes
        const now = new Date();
        const checkInDate = roundToNearest15Minutes(now);

        // Set check-out time to check-in time + 1 hour
        const checkOutDate = new Date(checkInDate);
        checkOutDate.setHours(checkOutDate.getHours() + 1);

        const formattedCheckInDate = formatDate(checkInDate);
        const formattedCheckOutDate = formatDate(checkOutDate);

        setInputValues((prevValues) => ({
            ...prevValues,
            check_in: formattedCheckInDate,
            check_out: formattedCheckOutDate
        }));

        // Also set hotelTime to the same initial values
        setHotelTime((prevValues) => ({
            ...prevValues,
            check_in: formattedCheckInDate,
            check_out: formattedCheckOutDate
        }));
    }, []);

    const handleInputChange = (fieldName : string, value: string | Date) => {
        let newInputValues = { ...inputValues, [fieldName]: value };

        // If check_in is changed, update check_out to be one hour later
        if (fieldName === 'check_in') {
            const newCheckInDate = new Date(value);
            const newCheckOutDate = new Date(newCheckInDate);
            newCheckOutDate.setHours(newCheckOutDate.getHours() + 1);
            newInputValues.check_out = formatDate(newCheckOutDate);
        }

        setInputValues(newInputValues);
        setHotelTime(newInputValues);
    
        if (fieldName === 'room_occupancy') {
            if (value === 'Single') {
                setEmployeeOptions([1]);
            } else {
                setEmployeeOptions([1, 2]);
            }
        }
    };
    const currentDateTime = getCurrentDateTime();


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

    useEffect(() => {
        fetchCode();
    }, []);

    // Function to fetch code
    const [codeoptions, setcodeOptions] = useState<codeOption[]>([]);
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
                // console.log(data2);
                // setCode(data2); // Set the fetched cities to state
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
        fetchCities();
    }, []);

    // Function to fetch cities
    const [cityoptions, setcityOptions] = useState<CityOption[]>([])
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
                const formatted: CityOption[]= data.response.Cities.map((city:any)=> ({
                    key: city.id,
                    value:city.name,
                    label:city.name,
                }));
                setcityOptions(formatted);
                // console.log(data2);
                // setCities(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };
    const handleCityChange = (selectedOption: SingleValue<CityOption>, actionMeta: ActionMeta<CityOption>) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, Location: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, Location: '' });
          }
    };
    useEffect(() => {
        fetchAssCities();
    }, []);

    // Function to fetch Assessmentcities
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
    const handleAssCityChange = (selectedOption: SingleValue<AssessmentOption>, actionMeta: ActionMeta<AssessmentOption>) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_city: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_city: '' });
          }
    };


//Employee Details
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
    const [employeeDetails, setEmployeeDetails] = useState<Array<Employee | {}>>([]);
    const handleNumberOfEmployeesChange = (value: any) => {
        const num = parseInt(value, 10);
        setNumberOfEmployees(num);
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = new Array(num).fill({}).map((_, index) => prevDetails[index] || {});
            return updatedDetails;
        });
    };

    const handleEvent = (employeeIndex: number, people_name: string) => {
        const selectedEmployee = employee.find((emp) => emp.people_name === people_name) || {};
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = [...prevDetails];
            updatedDetails[employeeIndex] = { ...updatedDetails[employeeIndex], ...selectedEmployee };
            return updatedDetails;
        });
    };

    const handleChange = (index: number, field: string, value: string) => {
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = [...prevDetails];
            updatedDetails[index] = {
                ...updatedDetails[index],
                [field]: value,
            };
            console.log(`Updated employeeDetails at index ${index}:`, updatedDetails[index]);
            return updatedDetails;
        });
    };
//Contact Validation
    const [contactNumber, setContactNumber] = useState('');
    const [emperror, setempError] = useState('')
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
const validateContactNumber = (contact:string) => {
    if (contact.length !== 10) {
      setempError('Contact number should be exactly 10 digits');
      return false;
    } else if (!/^\d{10}$/.test(contact)) {
      setempError('Contact number should only contain digits');
      return false;
    } else {
      setempError('');
      return true;
    }
  };

 

//Validation for Id proof
  const [idCardNumberError, setIdCardNumberError] = useState<string>('');
  const [maxLength, setMaxLength] =useState(Infinity);
  
  const handleValidSubmit = () => {
  //   event.preventDefault();
    const isValid = employeeDetails.every((employee, index) => {
      const idProofType =  (employeeDetails[index] as Employee)?.id_proof_type;
      const idCardNumber = (employeeDetails[index] as Employee)?.id_proof_no;
      let errorMessage = '';
  
      if (!idProofType) {
        errorMessage = 'Please select an ID proof type';
      } else if (!idCardNumber) {
        errorMessage = 'Please enter an ID card number';
      } else {
        switch (idProofType) {
          case 'Adhar Card':
            if (idCardNumber.length!== 12) {
              errorMessage = 'Adhar card number must be 12 digits';
            }
            else if(!/^[0-9]{12}$/.test(idCardNumber)){
              errorMessage = 'Please enter the ADHAR CARD no. in proper format. ';
            }
            setMaxLength(12);
            break;
          case 'Pan Card':
            if (idCardNumber.length!== 10) {
              errorMessage = 'Pan card number must be 10 characters';
            }
            else if(!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(idCardNumber)){
              errorMessage = 'Please enter the PAN CARD no. in proper format. ';
            }
            setMaxLength(10);
            break;
          case 'Voter ID':
            if (idCardNumber.length!== 10) {
              errorMessage = 'Voter ID number must be 10 digits';
            }
            else if(!/^[A-Z]{3}[0-9]{7}$/.test(idCardNumber)){
              errorMessage = 'Please enter the VOTER ID no. in proper format. ';
            }
            setMaxLength(10);
            break;
          case 'Driving License':
            if (idCardNumber.length < 6 || idCardNumber.length > 15) {
              errorMessage = 'Driving license number must be between 6 and 15 characters';
            }
            else if( /^[A-Z]{2}[0-9]{2}[0-9]{11}$/.test(idCardNumber)){
              errorMessage = 'Please enter the DRIVING LICENSE no. in proper format. ';
            }
            setMaxLength(15);
            break;
          default:
            errorMessage = 'Select ID proof type';
        }
      }
  
      if (errorMessage) {
        setIdCardNumberError(errorMessage);
        return false;
      } else {
          setIdCardNumberError(''); // Clear the error message
          return true;
        }
  
  
    });
  return isValid;
  };
  
  
  const handleIdCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    const idProofType = (employeeDetails[index] as Employee)?.id_proof_type;
  
    // Update maxLength based on ID proof type
    if (idProofType === 'Adhar Card') {
      setMaxLength(12);
    } else if (idProofType === 'Pan Card' || idProofType === 'Voter ID') {
      setMaxLength(10);
    } else if (idProofType === 'Driving License') {
      setMaxLength(15);
    } else {
      setMaxLength(Infinity); // Default to no limit
    }
  
    // Allow only valid characters based on ID proof type
    let isValidChar = true;
    switch (idProofType) {
      case 'Adhar Card':
        isValidChar = /^[0-9]*$/.test(value); // Allow only digits
        break;
      case 'Pan Card':
        isValidChar = /^[A-Z0-9]*$/.test(value); // Allow only uppercase letters and digits
        break;
      case 'Voter ID':
        isValidChar = /^[A-Z0-9]*$/.test(value); // Allow only digits
        break;
      case 'Driving License':
        isValidChar = /^[A-Z0-9]*$/.test(value); // Allow only uppercase letters and digits
        break;
      default:
        isValidChar = true; // Allow anything for other ID proof types
    }
  
    // Update the value only if it's within maxLength and contains valid characters
    if (value.length <= maxLength && isValidChar) {
      (employeeDetails[index] as Employee).id_proof_no = value;
    }
  };

  const [errorMessage, setErrorMessage] = useState('');
    //SubmitForm
    const OnSubmit = async (e:any) => {
        //  event.preventDefault();
        const isContactValid = validateContactNumber(contactNumber);
        const isIdProofValid = handleValidSubmit();
      
        if (!isContactValid || !isIdProofValid) {
          setErrorMessage('Please fix the errors before submitting the form.');
          return;
        }
        try {
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id_1 && subgroup_id && group_id && user_type) {
                    const admin_id_1 = '1';
                    // const token ='f1f3402b6adbcf051f458ade9733abbd';

                    // const user_type  ='userRole';
                    
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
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
                    formData.append('preferred_hotel', inputValues.Preferred);
                    formData.append('no_of_seats', numberOfEmployees.toString());

                    employeeDetails.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`contact_${index + 1}`, (emp as Employee).people_contact);
                            formData.append(`age_${index + 1}`, (emp as Employee).age);
                            formData.append(`gender_${index + 1}`, (emp as Employee).gender);
                            formData.append(`id_proof_type_${index + 1}`, (emp as Employee).id_proof_type);
                            formData.append(`id_proof_no_${index + 1}`, (emp as Employee).id_proof_no);
                        }
                    });
                    console.log('Form Data:', formData.toString());
                    // console.log(inputValues.pickupDateTime);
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
                    if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/hotels/addHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    const data = await response.json();

                    if (response.ok && data.success === "1") {
                           
                        const message = data.response.Message;
            
                       
                        navigate('/Spoc/Hotel', { state: { message } });
                    } else {
                        const message2 = data.error;
                         navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                    //   console.log(data);
                
                }//   console.log(data);
                } else if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    // const admin_id_1= '1';
                    // const token ='f1f3402b6adbcf051f458ade9733abbd';

                    // const user_type  ='userRole';
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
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
                    formData.append('from_city', inputValues.From_city);
                    formData.append('room_type', inputValues.Room_type1);
                    formData.append('room_type_2', inputValues.Room_type2);
                    formData.append('preferred_hotel', inputValues.Preferred);
                    formData.append('no_of_seats', numberOfEmployees.toString());

                    employeeDetails.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`contact_${index + 1}`, (emp as Employee).people_contact);
                            formData.append(`age_${index + 1}`, (emp as Employee).age);
                            formData.append(`gender_${index + 1}`, (emp as Employee).gender);
                            formData.append(`id_proof_type_${index + 1}`, (emp as Employee).id_proof_type);
                            formData.append(`id_proof_no_${index + 1}`, (emp as Employee).id_proof_no);
                        }
                    });
                    console.log('Form Data:', formData.toString());
                    // console.log(inputValues.pickupDateTime);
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
                    if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/hotels/addHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    if (response.ok && data.success === "1") {
                           
                        const message = data.response.Message;
            
                       
                        navigate('/Spoc/Hotel', { state: { message } });
                    } else {
                        const message2 = data.error;
                         navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                    //   console.log(data);
                
                  }  //   console.log(data);
                }
            } else if (hasSingleEmployee === 1) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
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
                    formData.append('preferred_hotel', inputValues.Preferred);
                    formData.append('employee_id_1', '');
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
                        confirmButtonText: 'Yes!',
                        customClass:'sweet-alerts',
                    });

                    // console.log(inputValues.pickupDateTime);
                  
                    if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/hotels/addHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    if (response.ok && data.success === "1") {
                           
                        const message = data.response.Message;
            
                       
                        navigate('/Spoc/Hotel', { state: { message } });
                    } else {
                        const message2 = data.error;
                         navigate('/Spoc/', { state: { message2 } });
                    }
                    //   console.log(data);
                }
                    //   console.log(data);
                }
            }
        } catch (error) {
            console.error('Error adding booking:', error);
        }
    // }
        // else {
        //    setErrorMessage(idCardNumberError);
        //   }
    };
    // console.log(inputValues.room_occupancy);
   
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
                        <Select
                            id="Location"
                            className="Select input text-white-dark"
                            value={options.find(option => option.value === inputValues.Location) }
                            onChange={handleCityChange}
                            options={cityoptions}
                            isClearable
                            placeholder="--Select--"
                            classNamePrefix="select"
                            required
                            
                            />
                            {/* <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handle('Location', e.target.value)}
                                // onBlur={() => handleInputBlur('Location')}
                                // onChange={(e)=> handle}
                                value={inputValues.Location}
                                required
                            >
                                <option value="">Select a city</option>
                                {cities.length > 0 &&
                                    cities.map((city) => (
                                        <option key={city.id} value={city.name}>
                                            {city.name}
                                        </option>
                                    ))}
                            </select> */}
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
                                <option value="">--select--</option>
                                <option value="Single">Single</option>
                                <option value="Double">Double</option>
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
                                min={currentDateTime}
                                required
                            />
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Assessment City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <Select
                            id="assessment_city"
                            className="Select input text-white-dark"
                            value={options.find(option => option.value === inputValues.assessment_city) }
                            onChange={handleAssCityChange}
                            options={options}
                            isClearable
                            placeholder="--Select--"
                            classNamePrefix="select"
                            required
                            
                            />
                            {/* <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('assessment_city', e.target.value)}
                                // onBlur={() => handleInputBlur('assessment_city')}
                                required
                            >
                                <option value="">--Select--</option>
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
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Check-Out DateTime<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="Check-Out"
                                type="datetime-local"
                                placeholder="Check-Out"
                                className="form-input"
                                value={inputValues.check_out}
                                onChange={(e) => handleInputChange('check_out', e.target.value)}
                                // onBlur={() => handleInputBlur('check_out')}
                                min={currentDateTime}
                                required
                            />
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
                            {/* <select id="ctnSelect1" className="form-select text-white-dark" onChange={(e) => handleInputChange('assessment_code', e.target.value)} required>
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
                        Preferred Hotel<span>*</span>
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
                                required
                            />
                             {errors.Preferred && <p>{String(errors.Preferred.message)}</p>}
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
                                    <option value="">--select--</option>
                                    <option value="1">Bucket 0</option>
                                    <option value="2">Bucket 1</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    {hasSingleEmployee === 0  && (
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
                                    {/* /<option value="">--select--</option> */}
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
                                    <option value="">--select--</option>
                                    <option value="Bucket 0">Bucket 0</option>
                                    <option value="Bucket 1">Bucket 1</option>
                                </select>
                            </div>
                        </div>
                    )}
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

                <hr></hr>
                <br></br>

                <div>
                {hasSingleEmployee === 0 && numberOfEmployees > 0 && (
                <>
                    <div>
                        <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                    </div>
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
                                            <option key={emp.people_cid} value={emp.people_name}>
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
                                            onChange={(e) => { handleChange(index, 'people_contact', e.target.value);
                                                setContactNumber(e.target.value) }}
                                            onKeyPress={handleKeypress}
                                            required
                                        />
                                        {emperror && (
                                            <div style={{ color: 'red', fontSize: '10px' }}>{emperror}</div>
                                        )}
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <input
                                            id={`Age${index + 1}`}
                                            type="text"
                                            placeholder="Age Of Passenger"
                                            className="form-input"
                                            value={(employeeDetails[index] as Employee)?.age || ''}
                                            onChange={(e) => handleChange(index, 'age', e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key.match(/[0-9]/) && (e.target as HTMLInputElement).value.length >= 2) {
                                                  e.preventDefault();
                                                }
                                              }}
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
                                            required
                                        >
                                            <option value=" ">ID Proof Type</option>
                                            <option value="Adhar Card">Adhar Card</option>
                                            <option value="Pan Card">Pan Card</option>
                                            <option value="Voter ID">Voter ID</option>
                                            <option value="Driving License">Driving License</option>
                                        </select>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center w-full">
                                            <div className='grid sm:grid-rows-2'>
                                        <input
                                            id={`idCardNumber${index + 1}`}
                                            type="text"
                                            placeholder="ID Card Number"
                                            className="form-textarea"
                                            value={(employeeDetails[index] as Employee)?.id_proof_no|| ''}
                                            onChange={(e) =>{ handleChange(index, 'id_proof_no', e.target.value);handleIdCardNumberChange(e, index)}}
                                            
                                            maxLength={maxLength}
                                            onKeyDown={(e) => {
                                              // Prevent entering extra digits after maxLength
                                              if (e.key.match(/[0-9]/) && (e.target as HTMLInputElement).value.length >= maxLength) {
                                                e.preventDefault();
                                              }
                                            }}
                                            
                                        />
                                        <div>
                                        {idCardNumberError && (
                                            <div style={{ color: 'red', fontSize: '10px' }}>{idCardNumberError}</div>
                                        )}
                                        </div>
                                        </div>
                                        </div>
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
                        <div>
                            <button type="submit" className="btn btn-primary mr-2" >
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
            </form>
        </div>
    );
};

export default AddHotelBookings;
