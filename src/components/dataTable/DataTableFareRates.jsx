// import React, { useEffect, useState } from 'react'
// import './dataTableFareRates.scss'
// import { DataGrid } from '@mui/x-data-grid';
// import { fareRateColumns } from '../../data/dataSource';
// import { Link } from 'react-router-dom';
// import { collection, deleteDoc, doc, onSnapshot, orderBy, query } from "firebase/firestore";
// import { db } from '../../firebase'
// import ConfirmBox from '../ConfirmBox';



// const DataTable = () => {

//   const [ data, setData ] = useState([])

//   const [ isLoading, setIsLoading ] = useState(true)

//   const [open, setOpen] = useState(false);

//   const [deleteId, setDelete] = useState("");


//   const Spinner = () => {
//     return(
//       <div className='spinner-container'>
//           <div className='loading-spinner'></div>
//       </div>
//     )
//   }

//   useEffect(() => {
   
    
// //LISTEN REAL TIME

//     const collectionRef = collection(db, "fareRates")
//     const queryDrivers = query(collectionRef, orderBy("timeStamp", "desc"))

//     const unsub = onSnapshot(queryDrivers, (snapShot) => {
//       let list = [];
//       snapShot.docs.forEach((doc) => {
//         list.push({ id: doc.id, ...doc.data(), timeStamp: doc.data().timeStamp.toDate()})
//       })
//       setData(list)
//       setIsLoading(false)
//     }, 
//       (error) => {
//         console.log(error)
//       }
//     );

//     return () => {
//       unsub();
//     }

// //END LISTEN REAL TIME    

//   },[])

//   function openDelete(id) {
//     setOpen(true);
//     setDelete(id);
//   }


//   console.log(data)

//   const handleDelete = async() => {

//     await deleteDoc(doc(db, "fareRates", deleteId));
      
//       setData(data.filter((item) => item.id !== deleteId))

//       setOpen(false)

//   }

//   // const handleDelete = async (id) => {

//   //   try{

//   //     await deleteDoc(doc(db, "drivers", id));
      
//   //     setData(data.filter((item) => item.id !== id))

//   //     setOpen(false)

//   //   }catch(err){

//   //     console.log(err)

//   //   }
   
//   // }

//   const actionColumn = [

//     { field: 'action', headerName: 'Action', width: 130, 
    
//             renderCell:(params) => {
//                 return(
//                     <div className='cellAction'>
//                        <Link to={`/fareRates/${params.row.id}`} style={{textDecoration:"none"}}>
//                           <div className='editbutton'>Edit</div>
//                        </Link>
//                        {/* <Link to={`/drivers/${params.row.id}`} style={{textDecoration:"none"}}>
//                           <div className="viewbutton">View</div>
//                        </Link>

//                        <Link
//                             // onClick={() => openDelete(item)}
//                             onClick={() => openDelete(params.row.id)}
//                             to={"#"}
//                             className="deletebutton"
//                           >
//                             Delete
//                        </Link> */}
//                        {/* <div className='deletebutton'>Delete</div> */}
//                        {/* <div className='deletebutton' onClick={() => handleDelete(params.row.id)}>Delete</div> */}
//                     </div>
//                 )
//             }
//     }
      
//   ]  

//   return (
//     <>

// <div className="datatable">
//       <div className='datatableTitle'>
//             All Fare Rates
//             <Link to="/fareRates/new"  style={{textDecoration:"none"}} >
//           <div className='link'>
//             Add New Fare Rate
//           </div>
//         </Link>
//       </div>
      
//     {isLoading 
//     ? <Spinner/> 
//     : 
//     <DataGrid
//       className="userTableGrid"
//       rows={data}
//       columns={fareRateColumns.concat(actionColumn)}
//       pageSize={7}
//       rowsPerPageOptions={[8]}
//       checkboxSelection
//     />
//     }
//     </div>

//     <ConfirmBox
//       open={open}
//       closeDialog={() => setOpen(false)}
//       // title={deleteData?.name}
//       deleteFunction={handleDelete}
//       />
    
//     </>
    
//   )
// }

// export default DataTable