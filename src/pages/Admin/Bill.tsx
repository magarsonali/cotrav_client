import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import IconBell from '../../components/Icon/IconBell';
import { useNavigate } from 'react-router-dom';
import IconCode from '../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import IconUser from '../../components/Icon/IconUser';
import IconPhone from '../../components/Icon/IconPhone';
import IconInfoCircle from '../../components/Icon/IconInfoCircle';
import IconHome from '../../components/Icon/IconHome';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';
import useAuth from '../UseAuth';

interface RowData {
    [key: string]: string;
    reference_no: string;
    user_name: string;
    no_of_seats: string;
    from_city: string;
    to_city: string;
    booking_datetime: string;
    status_company: string;
    status_tv: string;
    booking_type: string;
}

const Bills: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Bills'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [unassignedRecordsData, setUnAssignedRecordsData] = useState<RowData[]>([]);
    const [unassignedRecords, setUnAssignedRecords] = useState<RowData[]>([]);
    const [assignedRecordsData, setAssignedRecordsData] = useState<RowData[]>([]);
    const [assignedRecords, setAssignedRecords] = useState<RowData[]>([]);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const access_token = localStorage.getItem("admin_access_token");

    const [loading, setLoading] = useState(true); 
    useEffect(() => {
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setLoading(true); 

            if (access_token) {
               
                const user= 'Admin';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
                
            
                const response = await fetch(`${API_BASE_URL}/billing/getAllBills`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

            setLoading(false); // Set loading state to false when data fetching is complete
        }
    } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if(access_token){
            // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

            const formData = new URLSearchParams();
           const user= 'Admin';
           const type ='0';

            formData.append('access_token', access_token);
            formData.append('user', user);
            formData.append('type', type);
                
                
            // Fetch data from API

            const response = await fetch(`${API_BASE_URL}/billing/getAllBills`, {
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
            const data = responseData.response;
            const unassignedbookings = data.Bills.filter((booking: any) => booking.is_paid === '0');
            // console.log(unassignedbookings);

            if (Array.isArray(unassignedbookings)) {
                setUnAssignedRecords(unassignedbookings);
                setUnAssignedRecordsData(unassignedbookings.slice(0, pageSize));
            } else {
                // console.error('Error: Response data is not an array');
            }
        } 
    }catch (error) {
            // console.error('Error fetching data');
        }
    };
    useEffect(() => {
        // Fetch data from API
        assignedData();
    }, []);

    const assignedData = async () => {
        try {
            if(access_token){
            // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

            const formData = new URLSearchParams();
            const user= 'Admin';
            const type ='1';
 
             formData.append('access_token', access_token);
             formData.append('user', user);
             formData.append('type', type);
                 
             console.log(formData.toString());
            const response = await fetch(`${API_BASE_URL}/billing/getAllBills`, {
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
            const data = responseData.response;
            const assignedbookings =data.Bills.filter((booking: any) => booking.is_paid === '1');
            // console.log(assignedbookings);

            if (Array.isArray(assignedbookings)) {
                setAssignedRecords(assignedbookings);
                setAssignedRecordsData(assignedbookings.slice(0, pageSize));
            } else {
                // console.error('Error: Response data is not an array');
            }
        } 
    }catch (error) {
            // console.error('Error fetching data');
        }
    };
    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    //Unassigned
    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setUnAssignedRecordsData([...unassignedRecords.slice(from, to)]);
    }, [page, pageSize, unassignedRecords]);

    useEffect(() => {
        const filteredData = unassignedRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setUnAssignedRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    
    useEffect(() => {
        const sortedData = [...unassignedRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setUnAssignedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    //assigned
    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setAssignedRecordsData([...assignedRecords.slice(from, to)]);
    }, [page, pageSize, assignedRecords]);

    useEffect(() => {
        const filteredData2 = assignedRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setAssignedRecordsData(filteredData2.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...assignedRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setAssignedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        };
        const formattedDate = date.toLocaleDateString('en-GB', options).replace(',', '');
        return formattedDate;
    };

    

    return (
        <div>
            {/* {loading ? ( 
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : ( */}
            <div className="panel ">
          
                <Tab.Group>
                <Tab.List className="mt-3 flex flex-wrap font-bold justify-center border-b border-white-light dark:border-[#191e3a]">
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                             >
                                                Unpaid Bills
                                            </button>
                                        )}
                                    </Tab>
                                    <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                             >
                                                
                                                Paid Bills
                                            </button>
                                        )}
                                    </Tab>
                        
                        
                    </Tab.List>
                    <Tab.Panels>
                        <Tab.Panel>
                          
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2">
                                    
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                    </div>
                                </div>
                                {loading ? ( 
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                                <div className="datatables">
                                <DataTable
                                                highlightOnHover
                                                className={`${isRtl ? 'responsive-table whitespace-wrap table-hover' : 'responsive-table whitespace-wrap table-hover'}`}
                                                records={unassignedRecordsData}
                                                columns={[
                                                    { accessor: 'bill_reference_no', title: 'Bill ID', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Bill ID </span>
                                                              <span className="data">{row.bill_reference_no}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.bill_reference_no; // or return an empty string, or a different JSX element
                                                        }
                                                      }, },
                                                    { accessor: 'bill_date', title: 'Billing Period / Bill Description', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Billing Period / Bill Description</span>
                                                              <span className="data">{formatDate(row.bill_date)}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return formatDate(row.bill_date); // or return an empty string, or a different JSX element
                                                        }
                                                      },},
                                                   
                                                    { accessor: 'extras', title: 'Reimbursement Amount', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Reimbursement Amount  </span>
                                                              <span className="data">{row.extras}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.extras; // or return an empty string, or a different JSX element
                                                        }
                                                      },},
                                                    { accessor: 'basic_value', title: 'Base Taxable Amount', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Base Taxable Amount  </span>
                                                              <span className="data">{row.basic_value}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.basic_value; // or return an empty string, or a different JSX element
                                                        }
                                                      }, },
                                                      { accessor: 'gst', title: 'GST', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">GST  </span>
                                                              <span className="data">{row.gst}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.gst; // or return an empty string, or a different JSX element
                                                        }
                                                      },},
                                                    { accessor: 'management_fee', title: 'Management Fee', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Management Fee </span>
                                                              <span className="data">{row.management_fee}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.management_fee; // or return an empty string, or a different JSX element
                                                        }
                                                      },},
                                                    
                                                    { accessor: 'bill_amount', title: 'Total Amount', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Total Amount  </span>
                                                              <span className="data">{row.bill_amount}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.bill_amount; // or return an empty string, or a different JSX element
                                                        }
                                                      },},
                                                    { 
                                                        accessor: 'bill_data', 
                                                        title: 'Supporting Excel sheet', 
                                                        sortable: true, 
                                                         render: (rowData) => {
                                                            const isMobileView = window.innerWidth <= 768;
                                                            const Data=()=> (
                                                                rowData.bill_data ? (
                                                                    <a href={rowData.bill_data} download style={{color:'blue'}}>
                                                                        Download 
                                                                    </a>
                                                                ) : null
                                                            )
                                                            if (isMobileView) {
                                                              return (
                                                                <div className="table-row">
                                                                  <span className="label">Supporting Excel sheet  </span>
                                                                  <span className="data">{Data()}</span>
                                                                </div>
                                                              );
                                                            } else {
                                                              return Data(); // or return an empty string, or a different JSX element
                                                            }
                                                          },
                                                       
                                                    },
                                                    { 
                                                        accessor: 'bill_copy', 
                                                        title: 'Actual Invoice Copy', 
                                                        sortable: true, 
                                                        render: (rowData) => {
                                                            const isMobileView = window.innerWidth <= 768;
                                                            const billcopy =() => (
                                                                rowData.bill_copy ? (
                                                                    <a href={rowData.bill_copy} download style={{color:'blue'}}>
                                                                        Download
                                                                    </a>
                                                                ) : null
                                                            )
                                                            if (isMobileView) {
                                                              return (
                                                                <div className="table-row">
                                                                  <span className="label">Actual Invoice Copy </span>
                                                                  <span className="data">{billcopy()}</span>
                                                                </div>
                                                              );
                                                            } else {
                                                              return billcopy(); // or return an empty string, or a different JSX element
                                                            }
                                                          },
                                                        
                                                    },
                                                    { accessor: 'is_paid', title: 'Payment Status', sortable: true , render: (row) => {
                                                      const isMobileView = window.innerWidth <= 768;
                                                      if (isMobileView) {
                                                        return (
                                                          <div className="table-row">
                                                            <span className="label">Payment Status </span>
                                                            <span className="data">{row.is_paid}</span>
                                                          </div>
                                                        );
                                                      } else {
                                                        return row.is_paid; // or return an empty string, or a different JSX element
                                                      }
                                                    }, },
                                                ]}
                                                   
                                            
                                                totalRecords={unassignedRecords.length}
                                                recordsPerPage={pageSize}
                                                page={page}
                                                onPageChange={(p) => setPage(p)}
                                                recordsPerPageOptions={PAGE_SIZES}
                                                onRecordsPerPageChange={setPageSize}
                                                sortStatus={sortStatus}
                                                onSortStatusChange={setSortStatus}
                                                minHeight={200}
                                                paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                                            />
                                </div>  )}
                         
                        </Tab.Panel>
                        <Tab.Panel>
                      
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2">
                                 
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                    </div>
                                </div>
                                {loading ? ( 
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                                <div className="datatables">
                                <DataTable
                                                highlightOnHover
                                                className={`${isRtl ? 'responsive-table whitespace-wrap table-hover' : 'responsive-table whitespace-wrap table-hover'}`}
                                                records={assignedRecordsData}
                                                columns={[
                                                    { accessor: 'bill_reference_no', title: 'Bill No', sortable: true, render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Bill No </span>
                                                              <span className="data">{row.bill_reference_no}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.bill_reference_no; // or return an empty string, or a different JSX element
                                                        }
                                                      }, },
                                                    { accessor: 'bill_date', title: 'Bill Date', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Bill Date  </span>
                                                              <span className="data">{formatDate(row.bill_date)}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return formatDate(row.bill_date); // or return an empty string, or a different JSX element
                                                        }
                                                      },},
                                                    { accessor: 'billing_period', title: 'Billing Period / Bill Description', sortable: true, render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Billing Period / Bill Description </span>
                                                              <span className="data">{row.billing_period}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.billing_period; // or return an empty string, or a different JSX element
                                                        }
                                                      }, },
                                                    { accessor: 'reimbursement_amount', title: 'Reimbursement Amount', sortable: true, render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Reimbursement Amount  </span>
                                                              <span className="data">{row.reimbursement_amount}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.reimbursement_amount; // or return an empty string, or a different JSX element
                                                        }
                                                      }, },
                                                    { accessor: 'basic_value', title: 'Base Taxable Amount', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Base Taxable Amount </span>
                                                              <span className="data">{row.basic_value}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.basic_value; // or return an empty string, or a different JSX element
                                                        }
                                                      },},
                                                    
                                                    { accessor: 'gst', title: 'GST', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">GST  </span>
                                                              <span className="data">{row.gst}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.gst; // or return an empty string, or a different JSX element
                                                        }
                                                      },},
                                                      { accessor: 'bill_amount', title: 'Total Amount', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Total Amount  </span>
                                                              <span className="data">{row.bill_amount}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.bill_amount; // or return an empty string, or a different JSX element
                                                        }
                                                      }, },
                                                    { accessor: 'bill_amount2', title: 'Supporting Excel sheet', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">	Supporting Excel sheet </span>
                                                              <span className="data">{row.bill_amount2}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.bill_amount2; // or return an empty string, or a different JSX element
                                                        }
                                                      }, },
                                                      { accessor: 'bill_amount3', title: 'Actual Invoice Copy', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Actual Invoice Copy </span>
                                                              <span className="data">{row.bill_amount3}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.bill_amount3; // or return an empty string, or a different JSX element
                                                        }
                                                      }, },
                                                      { accessor: 'is_paid', title: 'Payment Status', sortable: true , render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Payment Status </span>
                                                              <span className="data">{row.is_paid}</span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return row.is_paid; // or return an empty string, or a different JSX element
                                                        }
                                                      }, },
                                                    // { 
                                                    //     accessor: 'bill_data', 
                                                    //     title: 'Bill Data', 
                                                    //     sortable: true, 
                                                    //      render: (rowData) => {
                                                    //         const isMobileView = window.innerWidth <= 768;
                                                    //         const data=() => (
                                                    //             rowData.bill_data ? (
                                                    //                 <a href={rowData.bill_data} download style={{color:'blue'}}>
                                                    //                     Download 
                                                    //                 </a>
                                                    //             ) : null
                                                    //         )
                                                    //         if (isMobileView) {
                                                    //           return (
                                                    //             <div className="table-row">
                                                    //               <span className="label">Employee Email </span>
                                                    //               <span className="data">{data()}</span>
                                                    //             </div>
                                                    //           );
                                                    //         } else {
                                                    //           return data(); // or return an empty string, or a different JSX element
                                                    //         }
                                                    //       },
                                                    // },
                                                    { accessor: 'created_at', title: 'Payment Date', sortable: true , render: (row) => {
                                                      const isMobileView = window.innerWidth <= 768;
                                                      if (isMobileView) {
                                                        return (
                                                          <div className="table-row">
                                                            <span className="label">Payment Date </span>
                                                            <span className="data">{formatDate(row.created_at)}</span>
                                                          </div>
                                                        );
                                                      } else {
                                                        return row.created_at; // or return an empty string, or a different JSX element
                                                      }
                                                    }, },
                                                    { accessor: 'bill_amount4', title: 'Upload Payment Document', sortable: true , render: (row) => {
                                                      const isMobileView = window.innerWidth <= 768;
                                                      if (isMobileView) {
                                                        return (
                                                          <div className="table-row">
                                                            <span className="label">Upload Payment Document</span>
                                                            <span className="data">{row.bill_amount4}</span>
                                                          </div>
                                                        );
                                                      } else {
                                                        return row.bill_amount4; // or return an empty string, or a different JSX element
                                                      }
                                                    }, },
                                                    // { 
                                                    //     accessor: 'bill_copy', 
                                                    //     title: 'Upload Payment Document, 
                                                    //     sortable: true, 
                                                    //     render: (rowData) => {
                                                    //         const isMobileView = window.innerWidth <= 768;
                                                    //         const billcopy=()=> (
                                                    //         rowData.bill_copy ? (
                                                    //             <a href={rowData.bill_copy} download style={{color:'blue'}}>
                                                    //                 Download
                                                    //             </a>
                                                    //         ) : null
                                                    //     )
                                                    //         if (isMobileView) {
                                                    //           return (
                                                    //             <div className="table-row">
                                                    //               <span className="label">Employee Email </span>
                                                    //               <span className="data">{billcopy()}</span>
                                                    //             </div>
                                                    //           );
                                                    //         } else {
                                                    //           return billcopy(); // or return an empty string, or a different JSX element
                                                    //         }
                                                    //       },
                                                    // },
                                                
                                                    
                                                ]}
                                                totalRecords={assignedRecords.length}
                                                recordsPerPage={pageSize}
                                                page={page}
                                                onPageChange={(p) => setPage(p)}
                                                recordsPerPageOptions={PAGE_SIZES}
                                                onRecordsPerPageChange={setPageSize}
                                                sortStatus={sortStatus}
                                                onSortStatusChange={setSortStatus}
                                                minHeight={200}
                                                paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                                            />
                                </div>  )}
                            {/* </div> */}
                        </Tab.Panel>
                    </Tab.Panels>
                </Tab.Group>
            </div>
            {/* )} */}
        </div>
    );
};

export default Bills;
