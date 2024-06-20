import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
interface InputState {
    spoc_comment:string;
    bookingReason: string;
    from_city:string;
    to_city: string;
    employee: string;
    numberOfDays: string;
    departure_date: string;
    Preferred: string;
    class: string;
    assessment_city: string;
    assessment_code:string;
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
    people_contact: string;
    age:string;
    gender:string;
    id_proof_type:string;
    id_proof_no:string;

}
var da:any= [{
    "people_contact":9309804106
}];
const AddTaxiBookings = () => {
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const access_token = localStorage.getItem('access_token');
    const admin_id = localStorage.getItem('admin_id');
    const subgroup_id = localStorage.getItem('subgroup_id');
    const group_id = localStorage.getItem('group_id');
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    // console.log(group_id);
    const handleSelect = (place: any) => {};
    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);

    useEffect(() => {
      const value = localStorage.getItem('has_single_employee');
      setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);
   

    // Function to handle change in the number of employees dropdown

    // Function to handle change in the number of employees dropdown
    const handleNumberOfEmployeesChange = (e: any) => {
        setNumberOfEmployees(parseInt(e.target.value));
    };
    const [inputValues, setInputValues] = useState({
       spoc_comment:'',
      
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        from_city: '',
        to_city:'',
        numberOfDays: '',
        departure_date: '',
        Preferred: '',
        class: '',
        boarding: '',
        assessment_city: '',
        assessment_code:'',
        card: '',
    });

    const [errors, setErrors] = useState({
        spoc_comment:'',
        to_city:'',
        Preferred: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        from_city: '',
        numberOfDays: '',
        departure_date: '',
        class: '',
        assessment_city: '',
        assessment_code:'',
       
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

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        try {
            if(hasSingleEmployee=== 0){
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
                formData.append('from_city', inputValues.from_city);
                formData.append('to_city', inputValues.to_city);
                formData.append('departure_date', inputValues.departure_date);
                formData.append('spoc_comment', inputValues.spoc_comment);
                formData.append('preferred_flight', inputValues.Preferred);
                formData.append('ass_code', inputValues.assessment_code);
                formData.append('assessment_city', inputValues.assessment_city);
                if (employeeValue) {
                    formData.append('employee_id_1', employeeValue.people_cid);
                    formData.append('contact_1"', employeeValue.people_contact);
                    formData.append('age_1', employeeValue.age);
                    formData.append('gender_1', employeeValue.gender);
                    formData.append('id_proof_type_1', employeeValue.id_proof_type);
                    formData.append('id_proof_no_1', employeeValue.id_proof_no);
                

                // console.log(inputValues.pickupDateTime);
                const response = await fetch(`${API_BASE_URL}/flights/addFlightBooking`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();
                console.log(data);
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
    }
    if(hasSingleEmployee=== 0){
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
            formData.append('from_city', inputValues.from_city);
            formData.append('to_city', inputValues.to_city);
            formData.append('departure_date', inputValues.departure_date);
            formData.append('spoc_comment', inputValues.spoc_comment);
            formData.append('preferred_flight', inputValues.Preferred);
            formData.append('ass_code', inputValues.assessment_code);
            formData.append('assessment_city', inputValues.assessment_city);
          

            // console.log(inputValues.pickupDateTime);
            const response = await fetch(`${API_BASE_URL}/flights/addFlightBooking`, {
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
            
        
    


}catch (error) {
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
const [employeeValue, setEmployeeValue] = useState<Employee | null>(null);

     const handleEvent = async(e:any, data:any)=>{
        for(let i=0; i<data.length; i++){
            if(data[i].people_name==e){
                da = data[i];
            }
        }
        setEmployeeValue(da);
     }
    return (
        <div className="panel" id="justify_pills">
            
            <h5 className="text-xs font-semibold dark:text-white-light ml-2 text-center">ADD FLIGHT BOOKINGS</h5>
            
            <form className="space-y-2 p-5 center " >
            <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                    <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Select Class<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('class', e.target.value)}
                                onBlur={() => handleInputBlur('class')}
                                required
                            >
                                <option>--Select--</option>
                                <option>Economy</option>
                                <option>Premiun Economy</option>
                                <option>Business</option>
                               
                            </select>
                        </div>
                    </div>

                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            From City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <ReactGoogleAutocomplete
                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                language="en"
                                className="form-input"
                                value={inputValues.from_city}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('from_city', e.target.value)}
                                country="country:in|country:ca" // Limit to US and Canada (optional)
                                onSelect={handleSelect}
                                // onBlur={() => handleInputBlur('pickupLocation')}
                            />
                            <div className="error test2 text-danger">{errors.from_city}</div>
                        </div>
                    </div>
                    </div>
                    <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                    <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            To City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <ReactGoogleAutocomplete
                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                language="en"
                                className="form-input"
                                value={inputValues.to_city}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('to_city', e.target.value)}
                                country="country:in|country:ca" // Limit to US and Canada (optional)
                                onSelect={handleSelect}
                                // onBlur={() => handleInputBlur('pickupLocation')}
                            />
                            <div className="error test2 text-danger">{errors.to_city}</div>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Departure Datetime<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="departure"
                                type="date"
                                className="form-input"
                                value={inputValues.departure_date}
                                onChange={(e) => handleInputChange('departure_date', e.target.value)}
                                onBlur={() => handleInputBlur('departure_date')}
                            />
                            
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    

                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Comment<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <textarea 
                            id = 'comment'
                            placeholder='Any Comment Regarding To Flight Time'
                            className='form-input'
                            value={inputValues.spoc_comment}
                            onChange={(e) => handleInputChange('spoc_comment', e.target.value)}
                            onBlur={() => handleInputBlur('spoc_comment')}
                            />
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Preferred Flight<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="Preferred"
                                type="text"
                                placeholder="Preferred Bus"
                                className="form-textarea"
                                value={inputValues.Preferred}
                                onChange={(e) => handleInputChange('Preferred', e.target.value)}
                                onBlur={() => handleInputBlur('Preferred')}
                            />
                            <div className="error test2 text-danger">{errors.Preferred}</div>
                        </div>
                    </div>
                </div>
               
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Assessmet Code<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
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
                            Assessment City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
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
                    </div> 
                    <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">           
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
                    
                        {hasSingleEmployee === 0 && (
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
                              
                            </select>
                        </div>
                    </div>
                    )}
                </div>
                <div>
                {hasSingleEmployee === 0 && (
                <h5 className="text-xs font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                )}
                </div>
                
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
                  <select id={`employee${index + 1}`} className="form-select text-white-dark" onChange={(e) => handleEvent(e.target.value, employee)} required>
                 
                    <option value="">--Select--</option>
                    {employee.length > 0 &&
                      employee.map((Employee) => (
                        <option key={Employee.people_cid} value={Employee.people_name}>
                          {Employee.people_name} | {Employee.people_cid}
                        </option>
                      ))}
                      
                  </select>
                  {employeeValue&&(
                  <div className="sm:flex-row flex-col center w-full">
                    <input
                      id="contact_number"
                      type="text"
                      placeholder="Contact Number"
                      className="form-input"
                      value={employeeValue.people_contact}
                    />
                    <div className="error test2 text-danger">{errors.employee}</div>
                  </div>
                  
                  )}
                  {employeeValue&&(
                  <div className="sm:flex-row flex-col center w-full">
                    <input
                      id={`Age${index + 1}`}
                      type="text"
                      placeholder="Age Of Passenger"
                      className="form-input"
                      value={employeeValue.age}
                      
                    />
                  
                  </div>
                  )}
                  {employeeValue&&(
                  <div className="sm:flex-row flex-col center w-full">
                    <input
                      id={`genderSelect${index + 1}`}
                      className="form-input text-white-dark"
                      value={employeeValue.gender}
                      onChange={handleNumberOfEmployeesChange}
                      required
                    />
                      
                    
                  </div>
                  )}
                  {employeeValue&&(
                  <div className="sm:flex-row flex-col center w-full">
                  <input
                    id={`genderSelect${index + 1}`}
                    className="form-input text-white-dark"
                    value={employeeValue.id_proof_type}
                    
                    required
                  />
                    
                  
                </div>)}
                  {employeeValue&&(
                  <div className="flex sm:flex-row flex-col center w-full">
                    <input
                      id={`idCardNumber${index + 1}`}
                      type="text"
                      placeholder="ID Card Number"
                      className="form-textarea"
                      value={employeeValue.id_proof_no}
                     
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


                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-20 mt-6">
                    <div className="ltr:ml-auto rtl:mr-auto">
                        <button type="submit" className="btn btn-primary mr-2"onClick={handleSubmit}>
                            Apply For Approval And Book
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AddTaxiBookings;
