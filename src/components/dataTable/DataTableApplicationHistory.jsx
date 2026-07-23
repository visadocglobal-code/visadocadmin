import MaterialTable from 'material-table'
import { ThemeProvider } from '@mui/styles'
import { createTheme } from '@mui/material';

import DeleteOutline from '@material-ui/icons/DeleteOutline';
import Edit from '@material-ui/icons/Edit';
import FilterList from '@material-ui/icons/FilterList';
import FirstPage from '@material-ui/icons/FirstPage';
import LastPage from '@material-ui/icons/LastPage';
import Remove from '@material-ui/icons/Remove';
import SaveAlt from '@material-ui/icons/SaveAlt';
import Search from '@material-ui/icons/Search';
import ViewColumn from '@material-ui/icons/ViewColumnOutlined';

import AddBox from '@material-ui/icons/AddBox';
import Check from '@material-ui/icons/Check';
import Clear from '@material-ui/icons/Clear';
import ChevronRight from '@material-ui/icons/ChevronRight';
import ChevronLeft from '@material-ui/icons/ChevronLeft';
import ArrowDownward from '@material-ui/icons/ArrowDownward';


import * as XLSX from 'xlsx'
import React, { forwardRef, useEffect, useState, useContext } from 'react'
import './dataTableApplicationHistory.scss'
import { DataGrid } from '@mui/x-data-grid';
import { applicationHistoryColumns } from '../../data/dataSource';
import { Link } from 'react-router-dom';
import { collection, getDocs,  deleteDoc, doc, onSnapshot, query, orderBy, where, getDoc } from "firebase/firestore";
import { db } from '../../firebase'
import ConfirmBox from '../ConfirmBox';

import { AuthContext } from '../../context/AuthContext'


const DataTable = () => {


  const [ data, setData ] = useState([])
 
  const [ isLoading, setIsLoading ] = useState(true)

  const [open, setOpen] = useState(false);

  const [deleteId, setDelete] = useState("");

  const { currentUser } = useContext(AuthContext)
  
  const userId = currentUser.uid;

  const [adminRole, setAdminRole] = useState("")



    const getAdminRole = async() => {
      
            const docRef = doc(db, "admins", userId);
      
            const docSnap = await getDoc(docRef);
      
            
            if (docSnap.exists()) {
      
              setAdminRole(docSnap.data().role)

            } else {

              console.log("No such document!");
            }
    }

    useEffect(()=>  {

      getAdminRole()

    }, [])



  const Spinner = () => {
    return(
      <div className='spinner-container'>
          <div className='loading-spinner'></div>
      </div>
    )
  }

 
 
//   useEffect(() => {
   
//     const collectionRef = collection(db, "visa")
//     const queryApplication = query(collectionRef, orderBy("timeStamp", "desc"))
//     // const queryDate = query(queryApplication, where("status", '!=', "ORDER_COMPLETED"))
//     const unsub = onSnapshot(queryApplication, (snapShot) => {
//       let list = [];
//       snapShot.docs.forEach((doc) => {
//         list.push({ id: doc.id, ...doc.data(), timeStamp: doc.data().timeStamp.toDate()})
        
//       })
//       setData(list)
//       setIsLoading(false)

//       // console.log("user created at:", data.createdAt.toDate());
//     }, 
//       (error) => {
//         console.log(error)
//       }
//     );

//     return () => {
//       unsub();
//     }

// // //END LISTEN REAL TIME    

//   },[])



   const queryVisa = async() => {

        const q = query(collection(db, "visa"), where("status", "==", "APPROVED"));
  
        const querySnapshot = await getDocs(q);
    
        let list = [];

        querySnapshot.forEach((doc) => {
    
            list.push({ id: doc.id, ...doc.data(), timeStamp: doc.data().timeStamp.toDate()})

        })

        setData(list)
        setIsLoading(false)

    }
   
    useEffect(() => {
        queryVisa()
    }, [])



  function openDelete(id) {
    setOpen(true);
    setDelete(id);
  }
  
    console.log(data)
  
    const handleDelete = async() => {
  
      await deleteDoc(doc(db, "visa", deleteId));
        
        setData(data.filter((item) => item.id !== deleteId))
  
        setOpen(false)
  
    }


    const tableIcons = {
    Add: forwardRef((props, ref) => <AddBox {...props} ref={ref} />),
    Check: forwardRef((props, ref) => <Check {...props} ref={ref} />),
    Clear: forwardRef((props, ref) => <Clear {...props} ref={ref} />),
    Delete: forwardRef((props, ref) => <DeleteOutline {...props} ref={ref} />),
    DetailPanel: forwardRef((props, ref) => <ChevronRight {...props} ref={ref} />),
    Edit: forwardRef((props, ref) => <Edit {...props} ref={ref} />),
    Export: forwardRef((props, ref) => <SaveAlt {...props} ref={ref} />),
    Filter: forwardRef((props, ref) => <FilterList {...props} ref={ref} />),
    FirstPage: forwardRef((props, ref) => <FirstPage {...props} ref={ref} />),
    LastPage: forwardRef((props, ref) => <LastPage {...props} ref={ref} />),
    NextPage: forwardRef((props, ref) => <ChevronRight {...props} ref={ref} />),
    PreviousPage: forwardRef((props, ref) => <ChevronLeft {...props} ref={ref} />),
    ResetSearch: forwardRef((props, ref) => <Clear {...props} ref={ref} />),
    Search: forwardRef((props, ref) => <Search {...props} ref={ref} />),
    SortArrow: forwardRef((props, ref) => <ArrowDownward {...props} ref={ref} />),
    ThirdStateCheck: forwardRef((props, ref) => <Remove {...props} ref={ref} />),
    ViewColumn: forwardRef((props, ref) => <ViewColumn {...props} ref={ref} />)
  };

    const theme = createTheme({
      status: {
        danger: 'red',
      },
    });

    const downloadExcel=()=>{
      const newData=data.map(row=>{
        delete row.tableData
        return row
      })
      const workSheet=XLSX.utils.json_to_sheet(newData)
      const workBook=XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workBook,workSheet,"Applicantions")
      //Buffer
      let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
      //Binary string
      XLSX.write(workBook,{bookType:"xlsx",type:"binary"})
      //Download
      XLSX.writeFile(workBook,"ApplicantionsData.xlsx")


    }

  return (
    <>
    <div style={{}}>

      {
        isLoading

        ?

        <Spinner/>

        :

        <>
        <div className='datatableTitle'>
          All Visa Application
        </div>
          
    
        <ThemeProvider theme={theme}>

          <MaterialTable
          icons={tableIcons}
          title="All Visa Applications"
          columns={applicationHistoryColumns }
          data={data}


        

        actions={[

          {
            action: rowData => ({
              icon: tableIcons.ViewColumn,
              tooltip: "View Application",
              onClick: (event, rowData) => window.location.href=`/applicantionHistory/${rowData.id}` 
            }),
            position: "row"
          },

          {
            action: rowData => ({
              icon: tableIcons.Delete,
              tooltip: "Delete Applications",
              onClick: (event, rowData) => openDelete(rowData.id)
            }),
            position: "row"
          },
            {icon:()=><button>Export</button>,// you can pass icon too
            tooltip:"Export to Excel",
            onClick:()=>downloadExcel(),
            isFreeAction:true
            },
        ]}


          options={{
            exportButton: true,
            sorting: true,
            selection: true,
            pageSize : 20,
            actionsColumnIndex: -1,
            exportCsv: (columns, data) => {
              downloadExcel()
            },

            headerStyle: {
              fontWeight: 'bold',
              fontSize: 16
            }
          }}

          />

        </ThemeProvider>
        </>

      }

      


      {/* {
        isLoading

        ?

        <Spinner/>

        :
   
        adminRole === "adminAccess"

        ?

        <>
         <div className='datatableTitle'>
          All Applicant
          <Link to="/applicants/new"  style={{textDecoration:"none"}} >
            <div className='link'>
              Add New Applicant
            </div>
          </Link>
        </div>
          
    
        <ThemeProvider theme={theme}>

          <MaterialTable
          icons={tableIcons}
          title="All Applicants"
          columns={applicationHistoryColumns }
          data={data}


        

        actions={[

          {
            action: rowData => ({
              icon: tableIcons.ViewColumn,
              tooltip: "View Subscriber",
              onClick: (event, rowData) => window.location.href=`/subscribers/${rowData.id}` 
            }),
            position: "row"
          },

          {
            action: rowData => ({
              icon: tableIcons.Delete,
              tooltip: "Delete Subscriber",
              onClick: (event, rowData) => openDelete(rowData.id)
            }),
            position: "row"
          },
            {icon:()=><button>Export</button>,// you can pass icon too
            tooltip:"Export to Excel",
            onClick:()=>downloadExcel(),
            isFreeAction:true
            },
        ]}


          options={{
            exportButton: true,
            sorting: true,
            selection: true,
            pageSize : 20,
            actionsColumnIndex: -1,
            exportCsv: (columns, data) => {
              downloadExcel()
            },

            headerStyle: {
              fontWeight: 'bold',
              fontSize: 16
            }
          }}

          />

        </ThemeProvider>
        </>

        :

        adminRole === "subadminAccess"

        ?


         <ThemeProvider theme={theme}>

          <MaterialTable
          icons={tableIcons}
          title="All Applicants"
          columns={applicationHistoryColumns }
          data={data}


        

        actions={[

          {
            action: rowData => ({
              icon: tableIcons.ViewColumn,
              tooltip: "View Subscriber",
              onClick: (event, rowData) => window.location.href=`/subscribers/${rowData.id}` 
            }),
            position: "row"
          },

          {
            action: rowData => ({
              icon: tableIcons.Delete,
              tooltip: "Delete Subscriber",
              onClick: (event, rowData) => openDelete(rowData.id)
            }),
            position: "row"
          },
            {icon:()=><button>Export</button>,// you can pass icon too
            tooltip:"Export to Excel",
            onClick:()=>downloadExcel(),
            isFreeAction:true
            },
        ]}


          options={{
            exportButton: true,
            sorting: true,
            selection: true,
            pageSize : 20,
            actionsColumnIndex: -1,
            exportCsv: (columns, data) => {
              downloadExcel()
            },

            headerStyle: {
              fontWeight: 'bold',
              fontSize: 16
            }
          }}

          />

        </ThemeProvider>


        :

         <ThemeProvider theme={theme}>

          <MaterialTable
          icons={tableIcons}
          title="All Applicants"
          columns={applicationHistoryColumns }
          data={data}


        

        actions={[

          {
            action: rowData => ({
              icon: tableIcons.ViewColumn,
              tooltip: "View Applicant",
              onClick: (event, rowData) => window.location.href=`/applicants/${rowData.id}` 
            }),
            position: "row"
          },

            {icon:()=><button>Export</button>,// you can pass icon too
            tooltip:"Export to Excel",
            onClick:()=>downloadExcel(),
            isFreeAction:true
            },
        ]}


          options={{
            exportButton: true,
            sorting: true,
            selection: true,
            pageSize : 20,
            actionsColumnIndex: -1,
            exportCsv: (columns, data) => {
              downloadExcel()
            },

            headerStyle: {
              fontWeight: 'bold',
              fontSize: 16
            }
          }}

          />

        </ThemeProvider>



      } */}

    
    </div>

     <ConfirmBox
      open={open}
      closeDialog={() => setOpen(false)}
      // title={deleteData?.name}
      deleteFunction={handleDelete}
    />
    </>
  );
}

export default DataTable;



















// import React, { useEffect, useState } from 'react'
// import './dataTableApplicationHistory.scss'
// import { DataGrid } from '@mui/x-data-grid';
// import { applicationHistoryColumns } from '../../data/dataSource';
// import { Link } from 'react-router-dom';
// import { collection, deleteDoc, doc, query, where, getDocs  } from "firebase/firestore";
// import { db } from '../../firebase'
// import ConfirmBox from '../ConfirmBox';



// const DataTable = () => {

//   const [ data, setData ] = useState([])

//   const [open, setOpen] = useState(false);

//   const [deleteId, setDelete] = useState("");

//   const [ isLoading, setIsLoading ] = useState(true)


//   const Spinner = () => {
//     return(
//       <div className='spinner-container'>
//           <div className='loading-spinner'></div>
//       </div>
//     )
//   }

  

//     const queryVisa = async() => {

//         const q = query(collection(db, "visa"), where("status", "==", "APPROVED"));
  
//         const querySnapshot = await getDocs(q);
    
//         let list = [];

//         querySnapshot.forEach((doc) => {
    
//             list.push({ id: doc.id, ...doc.data(), timeStamp: doc.data().timeStamp.toDate()})

//         })

//         setData(list)
//         setIsLoading(false)

//     }
   
//     useEffect(() => {
//         queryVisa()
//     }, [])



//     function openDelete(id) {
//       setOpen(true);
//       setDelete(id);
//     }
  
 
//   const handleDelete = async () => {

//     try{

//       await deleteDoc(doc(db, "visa", deleteId));
//       setData(data.filter((item) => item.id !== deleteId))

//     }catch(err){

//       console.log(err)

//     }
   
//   }

//   const actionColumn = [

//     { field: 'action', headerName: 'Action', width: 130, 
    
//             renderCell:(params) => {

//                 return(
//                     <div className='cellAction'>
//                        <Link to={`/applicationHistory/${params.row.id}`} style={{textDecoration:"none"}}>
//                           <div className="viewbutton">View</div>
//                        </Link>
//                        <Link
//                             // onClick={() => openDelete(item)}
//                             onClick={() => openDelete(params.row.id)}
//                             to={"#"}
//                             className="deletebutton"
//                           >
//                             Delete
//                        </Link>
//                     </div>
//                 )
//             }
//     }
      
//   ]  

//   return (
//     <>
//     <div className="datatable">
//       <div className='datatableTitle'>
//         Completed Visa Applications
//       </div>
//       {isLoading ? <Spinner/> : 
//         <DataGrid
//             className="applicationTableGrid"
//             rows={data}
//             columns={applicationHistoryColumns.concat(actionColumn)}
//             pageSize={5}
//             rowsPerPageOptions={[5]}
//             checkboxSelection
//         />
//     }

      
//     </div>
//     <ConfirmBox
//       open={open}
//       closeDialog={() => setOpen(false)}
//       // title={deleteData?.name}
//       deleteFunction={handleDelete}
//     />
//     </>
//   )
// }

// export default DataTable