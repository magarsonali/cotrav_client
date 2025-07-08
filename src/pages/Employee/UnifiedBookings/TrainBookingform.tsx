import { Fragment, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { API_BASE_URL } from "../../API";
import { useSelector } from "react-redux";
import { IRootState } from "../../../store";
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Dialog, Transition } from "@headlessui/react";
import IconX from "../../../components/Icon/IconX";
import Select, { SingleValue } from "react-select";
import React from "react";
import Swal from "sweetalert2";

interface StationOption {
  value: string;
  label: string;
}
interface Stations {
  id: number;
  station_name: string;
  station_code: string;
}
interface FormData {
  from_station: string;
  to_station: string;
  pickup_time_from: string;
  pickup_time_to: string;
  Preferred: string;
  boarding: string;
  coach_priority_1: string;
  coach_priority_2: string;
  coach_priority_3: string;
  remark: string;
  time_range: string;
  Is_editable: string;
}

type TrainFormProps = {
  OnSave: (name: string, data: FormData, step: number) => void;
  defaultData?: FormData;
  currentStep: number;
};
const Trainform = React.memo(({ OnSave, defaultData, currentStep }: TrainFormProps) => {
  const access_token = localStorage.getItem('access_token');
  const [FromCity, setFromCity] = useState<string>('');
  const [ToCity, setToCity] = useState<string>('');
  const [station, setStations] = useState<Stations[]>([]);
  const [allStations, setAllStations] = useState<any[]>([]);
  const [Stationoption, setStationOptions] = useState<StationOption[]>([]);
  const [fromCityInput, setFromCityInput] = useState('');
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
    clearErrors,
    watch,
    control,
  } = useForm();


  //INPUt Valuse
  const [formData, setFormData] = useState<FormData>(defaultData || {
    from_station: '',
    to_station: '',
    pickup_time_from: '',
    pickup_time_to: '',
    coach_priority_1: '',
    coach_priority_2: '',
    coach_priority_3: '',
    Preferred: '',
    boarding: '',
    remark: '',
    time_range: '',
    Is_editable: '',
  });

  //share Data to parent form
  const handleSave = () => {
    localStorage.removeItem('Train_formData');
    // localStorage.setItem('Journey_Date',formData.pickup_time_to);
    const formName = `Train`;
    const ActiveStep = currentStep;
    OnSave(formName, formData, ActiveStep); // send data to parent
  };


  useEffect(() => {
    if (defaultData) {
      setFormData(defaultData)
      if (defaultData?.Is_editable == '1') {
        setIsdisabled(true);
        setIsedit(true);
        Setshowadd(false);
      }

    }
  }, [defaultData]);

  const validate = () => {
    let valid = true;
    const error: Partial<FormData> = {};
    if (!formData.from_station) {
      error.from_station = 'Select From Station';
      valid = false;
    }
    if (!formData.to_station) {
      error.to_station = 'Select To Station';
      valid = false;
    }
    if (!formData.boarding) {
      error.boarding = 'Enter Boarding Point';
      valid = false;
    }
    if (!formData.Preferred) {
      error.Preferred = 'Enter Preferred Train';
      valid = false;
    }
    if (!formData.pickup_time_from) {
      error.pickup_time_from = 'Select Departure Time From';
      valid = false;
    }
    if (!formData.pickup_time_to) {
      error.pickup_time_to = 'Select Departure Time To';
      valid = false;
    }
    if (!formData.coach_priority_1) {
      error.coach_priority_1 = 'Select Coach Priority';
      valid = false;
    }
    if (!formData.coach_priority_2) {
      error.coach_priority_2 = 'Select Coach Priority';
      valid = false;
    }
    if (!formData.coach_priority_3) {
      error.coach_priority_3 = 'Select Coach Priority';
      valid = false;
    }
    if (!formData.remark) {
      error.remark = 'Enter Remark';
      valid = false;
    }
    handleInputChange('Is_editable', '1');
    setInputError(error);
    if (formData.from_station == formData.to_station) {
      Swal.fire({
        // icon: 'warning',
        title: 'Invalid Selection',
        text: 'From Station and To Station cannot be the same. Please select different locations.',
        confirmButtonText: 'OK',
        customClass: 'sweet-alerts',
      });
      return;
    }
    if (valid) {
      setPreviewModal(true)
    }
  }
  //format date
  const formatToYYYYMMDD_HHMMSS = (dateInput: string) => {
    const date = new Date(dateInput);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}`;

  };

  //Handle Input
  const handleInputChange = (fieldName: keyof FormData, value: string) => {
    setFormData((prevData) => {
      const updatedData = { ...prevData, [fieldName]: value };
      // Save to localStorage
      localStorage.setItem('Train_formData', JSON.stringify(updatedData));
      return updatedData;
    });
    setInputError((prev) => ({
      ...prev,
      [fieldName]: '',
    }))
    const from_date = formatToYYYYMMDD_HHMMSS(formData.pickup_time_from);
    const to_date = formatToYYYYMMDD_HHMMSS(formData.pickup_time_to);
    setFormData((prev) => ({
      ...prev,
      ['time_range']: `${to_date}::${from_date}`,
    }))
  };
  useEffect(() => {
    const savedData = localStorage.getItem('Train_formData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);
  //Station options
  useEffect(() => {
    fetchStation();
  }, []);

  // console.log(access_token);
  const fetchStation = async () => {
    try {
      if (allStations.length === 0 && access_token) {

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
        // Check for expected data structure
        const stationData = data.response.Stations || []; // Corrected to fetch from response.Stations

        const formattedOptions: StationOption[] = stationData.map((station: any) => ({
          key: station.id,
          value: `${station.station_name}(${station.station_code})`,
          label: `${station.station_name}(${station.station_code})`
        }));

        setStations(stationData); // Set the array of station data
        setStationOptions(formattedOptions); // Set formatted options
        setAllStations(stationData); // Store all station data

      }
    } catch (error) {
      // console.error('Error fetching stations:', error);
      // setLoading(false);
    }
  };


  // console.log(rowAirport);
  const handleFromstationChange = async (selectedOption: SingleValue<StationOption>, fieldName: string) => {
    if (selectedOption) {
      setFormData({ ...formData, from_station: selectedOption.value });
      setInputError((prev) => ({ ...prev, from_station: '' }));
    }
  }

  const handleTostationChange = async (selectedOption: SingleValue<StationOption>, fieldName: string) => {
    if (selectedOption) {
      setFormData({ ...formData, to_station: selectedOption.value });
      setInputError((prev) => ({ ...prev, to_station: '' }));
    }
  }



  //Departure date

  const getCurrentDateTime = () => {
    const storedDateStr = localStorage.getItem('Journey_Date');

    // if (storedDateStr) {
    //     const storedDate = new Date(storedDateStr);
    //     const plusOneHour = new Date(storedDate.getTime() + 60 * 60 * 1000);
    //     return plusOneHour;
    // } else {
    return new Date().toISOString(); // Default to now if nothing stored
    // }// Assuming you want the current date and time in ISO format
  };

  const onDateChange = (dates: any, dateStr: any, instance: any, field: any) => {
    if (dates.length) {
      const date = dates[0];
      const now = new Date();
      const isToday = date.getDate() === now.getDate() && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();

      // Round minutes to the nearest 5
      const roundMinutes = (minutes: number) => {
        return Math.ceil(minutes / 5) * 5;
      };

      if (isToday) {
        const minTime = new Date(now.getTime() + 6 * 60 * 60 * 1000); // 6 hours from now
        let roundedMinutes = roundMinutes(minTime.getMinutes());

        // If rounded minutes are 60, increment the hour
        if (roundedMinutes === 60) {
          minTime.setHours(minTime.getHours() + 1);
          roundedMinutes = 0;
        }

        minTime.setMinutes(roundedMinutes);
        const minTimeString = `${minTime.getHours()}:${minTime.getMinutes().toString().padStart(2, '0')}`;

        if (date.getTime() < minTime.getTime()) {
          date.setHours(minTime.getHours());
          date.setMinutes(minTime.getMinutes());
          instance.setDate(date, false); // Update date without triggering onChange
        }
        instance.set('minTime', minTimeString);
      } else {
        instance.set('minTime', '00:00');
      }

      // Round the selected date's minutes to the nearest 5
      let selectedMinutes = roundMinutes(date.getMinutes());

      // If selected minutes are 60, increment the hour
      if (selectedMinutes === 60) {
        date.setHours(date.getHours() + 1);
        selectedMinutes = 0;
      }

      date.setMinutes(selectedMinutes);

      const formattedDate = date;
      handleInputChange('pickup_time_from', formattedDate);

      field.onChange(formattedDate); // Call field.onChange with the formatted date
    }
  };



  const [minDateTo, setMinDateTo] = useState<any | null>(null);

  useEffect(() => {
    if (formData.pickup_time_from) {
      const minDate = formData.pickup_time_from;
      // Set the minDate to the same day as pickup_time_from
      // minDate.setHours(0, 0, 0, 0);
      setMinDateTo(minDate);
      // console.log(minDate)
    } else {
      setMinDateTo(null); // No min date if pickup_time_from is not set
    }
  }, [formData.pickup_time_from]);
  const formatDateTime = (dateTime: any) => {
    const [date, time] = dateTime.split(' ');
    const [year, month, day] = date.split('-');
    return `${day}-${month}-${year} ${time}`;
  }




  //Date format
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

  //handle clear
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

    return `${day}-${month}-${year} ${hours}:${minutes} ${ampm}`;
  }

  //Select style
  const selectStyles = {
    option: (styles: any, { isSelected }: any) => ({
      ...styles,
      fontSize: 10,
      color: isSelected ? 'black' : 'black',
      backgroundColor: isSelected ? 'lightgray' : 'white',
    }),
    singleValue: (styles: any) => ({
      ...styles,
      fontSize: 10,
      color: 'black',
    }),
  };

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
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>From Station</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.from_station}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>To Station </td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.to_station}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Boarding Station</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.boarding}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Departure Time From</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formatDatePreivew(formData.pickup_time_from)}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Departure Time To</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formatDatePreivew(formData.pickup_time_to)}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Preferred Train</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.Preferred}</td>
                            </tr>

                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Coach Type Priority 1</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.coach_priority_1}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Coach Type Priority 2</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.coach_priority_2}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Coach Type Priority 3</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.coach_priority_3}</td>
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

        <div className="bg-white space-y-6">
          <div className="grid lg:grid-cols-3 gap-1">
            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                From Station<span className='text-red-500'>*</span>
              </label>

              <div className="sm:flex-row flex-col center w-full">
                {/* <div className="autocomplete-container" style={{ position: 'relative' }}> */}

                <Select
                  className="Select input-length"
                  value={Stationoption.find((option) => option.value === formData.from_station)}
                  onChange={(selectedoption: any) => {
                    handleFromstationChange(selectedoption, 'from_station')
                  }}
                  style={selectStyles}
                  options={Stationoption}
                  isClearable
                  placeholder="--Select--"
                  classNamePrefix="select"
                  menuPlacement='auto'
                  isDisabled={Isdisabled}
                />
                {/* </div> */}
                {InputError.from_station && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.from_station}</div>}
              </div>

            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                To Station<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                {/* <div className="autocomplete-container" style={{ position: 'relative' }}> */}
                <Select
                  className="Select  input-length "
                  value={Stationoption.find((option) => option.value === formData.to_station)}
                  onChange={(selectedoption: any) => {
                    handleTostationChange(selectedoption, 'to_station')
                  }}
                  style={selectStyles}
                  options={Stationoption}
                  isClearable
                  placeholder="--Select--"
                  classNamePrefix="select"
                  menuPlacement='auto'
                  isDisabled={Isdisabled}
                />
                {/* </div> */}
                {InputError.to_station && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.to_station}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Boarding Station<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <input
                    id="Boarding"
                    type="text"
                    placeholder="Boarding Point"
                    className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.boarding ||''}
                    {...register('Boarding', { required: 'Enter the Boarding Point' })}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Only allow alphabets and numbers (alphanumeric characters)
                      const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                      handleInputChange('boarding', alphanumericValue);
                      clearErrors('boarding');
                    }}
                    // onBlur={() => handleInputBlur('boarding')}
                    autoComplete='off'
                    disabled={Isdisabled}
                  />
                </div>
                {InputError.boarding && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.boarding}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Preferred Train<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <input
                    id="Preferred"
                    type="text"
                    placeholder="Preferred Train"
                    className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.Preferred ||''}
                    {...register('Preferred', { required: 'Enter the Preferred Train' })}
                    onChange={(e) => { handleInputChange('Preferred', e.target.value); clearErrors('Preferred') }}
                    // onBlur={() => handleInputBlur('Preferred')}
                    autoComplete='off'
                    disabled={Isdisabled}
                  />
                </div>
                {InputError.Preferred && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.Preferred}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Departure Time From<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                 
                    <Controller
                      name="pickup_time_from"
                      control={control}
                      defaultValue="" // Default value
                      rules={{ required: 'Choose the Pickup Date' }}
                      render={({ field }) => {
                        const { onChange, onBlur, name, ref, value } = field;

                        return (
                          <Flatpickr
                            data-enable-time
                            options={{
                              enableTime: true,
                              dateFormat: 'd-m-Y h:i K', // Update to 12-hour AM/PM format
                              time_24hr: false, // Use 12-hour format with AM/PM
                              position: isRtl ? 'auto right' : 'auto left',
                              minDate: getCurrentDateTime(),
                              onChange: (dates, dateStr, instance) => onDateChange(dates, dateStr, instance, field),
                            }}
                            value={value || formData.pickup_time_from} // Set value once
                            placeholder="DD-MM-YYYY"
                            className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                            onChange={onChange} // Set onChange
                            onBlur={onBlur} // Set onBlur
                            name={name} // Set name
                            ref={ref} // Set ref
                            disabled={Isdisabled}
                          />
                        );
                      }}
                    />
                  
                </div>
                {InputError.pickup_time_from && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.pickup_time_from}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Departure Time To<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <Controller
                    name="pickup_time_to"
                    control={control}
                    defaultValue=""
                    rules={{ required: 'Choose the Pickup Date' }}
                    render={({ field }) => (
                      <Flatpickr
                        data-enable-time
                        options={{

                          enableTime: true,
                          dateFormat: 'd-m-Y h:i K', // Update to 12-hour AM/PM format
                          time_24hr: false, // Use 12-hour format with AM/PM
                          position: isRtl ? 'auto right' : 'auto left',
                          minDate: minDateTo,
                        }}
                        value={formData.pickup_time_to ? new Date(formData.pickup_time_to) : undefined}
                        placeholder="DD-MM-YYYY"
                        className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                        onChange={(dates2) => {
                          if (dates2.length) {
                            const selectedDate2 = dates2[0].toString();
                            handleInputChange('pickup_time_to', selectedDate2);
                            field.onChange(selectedDate2);
                          }
                        }}
                        disabled={Isdisabled}
                      />
                    )}
                  />
                </div>
                {InputError.pickup_time_to && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.pickup_time_to}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Coach Type Priority 1<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <select
                    // type="text"
                    id="searchInput"
                    // value={employee_contact} // Set the input's value to the state
                    placeholder="Employee Contact"
                    className={`form-select input-length ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.coach_priority_1}
                    {...register('coach_priority_1', { required: 'Select the Priority Coach' })}
                    onChange={(e) => { handleInputChange('coach_priority_1', e.target.value); clearErrors('coach_priority_1') }}
                    disabled={Isdisabled}
                  >
                    <option value=''>--Select--</option>
                    <option value='First AC (1A)'>First AC (1A)</option>
                    <option value='Executive Class (EC)'>Executive Class (EC)</option>
                    <option value='First Class (FC)'>First Class (FC)</option>
                    <option value='Third AC (3A)'>Third AC (3A)</option>
                    <option value='Third AC Economy (3E)'>Third AC Economy(3E)</option>
                    <option value='Second AC (2A)'>Second AC (2A)</option>
                    <option value='Sleeper (SL)'>Sleeper (SL)</option>
                    <option value='Chair Car (CC)'>Chair Car (CC)</option>
                    <option value='Second Sitting(2S)'>Second Sitting(2S)</option>
                  </select>
                </div>
                {InputError.coach_priority_1 && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.coach_priority_1}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Coach Type Priority 2<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <select
                    // type="text"
                    id="searchInput"
                    // value={employee_contact} // Set the input's value to the state
                    placeholder="Employee Contact"
                    className={`form-select input-length ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.coach_priority_2}
                    {...register('coach_priority_2', { required: 'Select the Priority Coach' })}
                    onChange={(e) => { handleInputChange('coach_priority_2', e.target.value); clearErrors('coach_priority_2') }}
                    disabled={Isdisabled}
                  >
                    <option value=''>--Select--</option>
                    <option value='First AC (1A)'>First AC (1A)</option>
                    <option value='Executive Class (EC)'>Executive Class (EC)</option>
                    <option value='First Class (FC)'>First Class (FC)</option>
                    <option value='Third AC (3A)'>Third AC (3A)</option>
                    <option value='Third AC Economy (3E)'>Third AC Economy(3E)</option>
                    <option value='Second AC (2A)'>Second AC (2A)</option>
                    <option value='Sleeper (SL)'>Sleeper (SL)</option>
                    <option value='Chair Car (CC)'>Chair Car (CC)</option>
                    <option value='Second Sitting(2S)'>Second Sitting(2S)</option>
                  </select>
                </div>
                {InputError.coach_priority_2 && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.coach_priority_2}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Coach Type Priority 3<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <select
                    // type="text"
                    id="searchInput"
                    // value={employee_contact} // Set the input's value to the state
                    placeholder="Employee Contact"
                    className={`form-select input-length ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.coach_priority_3}
                    {...register('coach_priority_3', { required: 'Select the Priority Coach' })}
                    onChange={(e) => { handleInputChange('coach_priority_3', e.target.value); clearErrors('coach_priority_3') }}
                    disabled={Isdisabled}
                  >
                    <option value=''>--Select--</option>
                    <option value='First AC (1A)'>First AC (1A)</option>
                    <option value='Executive Class (EC)'>Executive Class (EC)</option>
                    <option value='First Class (FC)'>First Class (FC)</option>
                    <option value='Third AC (3A)'>Third AC (3A)</option>
                    <option value='Third AC Economy (3E)'>Third AC Economy(3E)</option>
                    <option value='Second AC (2A)'>Second AC (2A)</option>
                    <option value='Sleeper (SL)'>Sleeper (SL)</option>
                    <option value='Chair Car (CC)'>Chair Car (CC)</option>
                    <option value='Second Sitting(2S)'>Second Sitting(2S)</option>
                  </select>
                </div>
                {InputError.coach_priority_3 && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.coach_priority_3}</div>}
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
                    className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500 ':''}`} 
                    value={formData.remark ||''}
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
                onClick={validate}
                className="btn btn-primary button_color text-white px-4 py-2 rounded"
              >
                Add
              </button>
            </div>
          )}
        </div>
      </div >
    </>
  )
});
export default Trainform