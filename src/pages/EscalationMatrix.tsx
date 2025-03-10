import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../store';
import { setPageTitle } from '../store/themeConfigSlice';
import IconBell from '../components/Icon/IconBell';
import { useNavigate } from 'react-router-dom';
import IconDownload from '../components/Icon/IconDownload';
import IconLoader from '../components/Icon/IconLoader';
import { API_BASE_URL } from './API';
import { CSVLink } from 'react-csv';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import IconDollarSign from '../components/Icon/IconDollarSign';
import IconDollarSignCircle from '../components/Icon/IconDollarSignCircle';
import useAuth from './UseAuth';
import Swal from 'sweetalert2';
 interface RowData {
    service_name: string;
    level1_name: string;
    level1_contact: string;
    level1_mail: string;
    level2_mail: string;
    level2_name: string;
    level2_contact: string;
  }
  

const Esclation =()=>{
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Escalation Matrix'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    // const access_token = localStorage.getItem('admin_access_token') || localStorage.getItem('spoc_access_token')|| localStorage.getItem('approver1_access_token') || localStorage.getItem('approver2_access_token') || localStorage.getItem('employee_access_token');


    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const [loading, setLoading] = useState(true); // State to track loading
    const user = localStorage.getItem('userRole');
    const access_token = localStorage.getItem(`${user}_access_token`) || '';
//  const access_token = '8d2e7a89f50a36cca7706f65cdedeff4';
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if (access_token && user) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
    
                const response = await fetch(`${API_BASE_URL}/excaltionmatrixbyadmin`, {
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
                setLoading(false);
    
                // Transforming the response into a suitable format for the DataTable
                const formattedData = Object.keys(responseData.result).map((serviceType) => {
                    const levels = responseData.result[serviceType];
                    const level1 = levels.find((item:any) => item.level_name === 'L1');
                    const level2 = levels.find((item:any) => item.level_name === 'L2');
    
                    return {
                        service_name: serviceType,
                        level1_name: level1 ? level1.username : 'N/A',
                        level1_contact: level1 ? level1.contact_no : 'N/A',
                        level2_name: level2 ? level2.username : 'N/A',
                        level2_contact: level2 ? level2.contact_no : 'N/A',
                        level1_mail: level1 ? level1.email : 'N/A',
                        level2_mail: level2 ? level2.email : 'N/A',
                    };
                });
    
                setInitialRecords(formattedData);
                setRecordsData(formattedData.slice(0, pageSize));
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        const filteredData = initialRecords.filter((item) => Object.values(item).some((value) => value.toLowerCase().includes(search.toLowerCase())));
        setRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...initialRecords].sort((a, b) => {
            const column = sortStatus.columnAccessor as keyof RowData; // Ensure type safety
    
            if (a[column] < b[column]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[column] > b[column]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
    
        setRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);
    

   
 
   
    return (
        <div>
            {/* {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : ( */}
                <div className="panel mt-6">
                    <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                        <h5 className="font-semibold text-sm dark:text-white-light test flex">Escalation Matrix</h5>
                        <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                
                            </div>
                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                <div className="ltr:ml-auto rtl:mr-auto ">
                                    <input type="text" className="form-input w-auto shadow" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                </div>
                            </div>
                        </div>
                    </div>
                    {loading ? ( 
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                <DataTable
                    highlightOnHover
                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                    records={recordsData}
                    columns={[
                        { accessor: 'service_name', title: 'Service Type', sortable: true },
                        {
                            accessor: 'level1_name',
                            title: 'Level 1',
                            sortable: true,
                            render: (row: RowData) => (
                                <div>
                                    <div><strong>{row.level1_name}</strong> | {row.level1_contact} | {row.level1_mail}  </div>
                                    {/* <div>{row.level1_mail}</div> Contact Number */}
                                </div>
                            ),
                        },
                        {
                            accessor: 'level2_name',
                            title: 'Level 2',
                            sortable: true,
                            render: (row: RowData) => (
                                <div>
                                    <div><strong>{row.level2_name}</strong> | {row.level2_contact} | {row.level2_mail}</div>
                                    {/* <div>{row.level2_mail}</div> Contact Number */}
                                </div>
                            ),
                        },
                    ]}
                    
                    totalRecords={initialRecords.length}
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
            </div>
            
                )}
                </div>
            {/* )} */}
        </div>
    );
}
export default Esclation;