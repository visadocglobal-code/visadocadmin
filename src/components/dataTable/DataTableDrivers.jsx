// import React, { useEffect, useState } from 'react'
// import './dataTableDrivers.scss'
// import { DataGrid } from '@mui/x-data-grid';
// import { driversColumns } from '../../data/dataSource';
// import { Link } from 'react-router-dom';
// import { collection, deleteDoc, doc, getDoc, onSnapshot, orderBy, query, updateDoc } from "firebase/firestore";
// import { db } from '../../firebase'
// import ConfirmBox from '../ConfirmBox';
// import ConfirmStatusBox from '../ConfirmStatusBox';



// const DataTable = () => {

//   const [ data, setData ] = useState([])

//   const [ isLoading, setIsLoading ] = useState(true)

//   const [open, setOpen] = useState(false);

//   const [deleteId, setDelete] = useState("");

//   const [openStatus, setOpenStatus] = useState(false)

//   const [statusId, setStatusId] = useState("")

//   const [upateStatus, setUpdateStatus] = useState("")


//   const Spinner = () => {
//     return(
//       <div className='spinner-container'>
//           <div className='loading-spinner'></div>
//       </div>
//     )
//   }

//   useEffect(() => {
   
    
// //LISTEN REAL TIME

//     const collectionRef = collection(db, "drivers")
//     const queryDrivers = query(collectionRef, orderBy("timeStamp", "desc"))

//     const unsub = onSnapshot(queryDrivers, (snapShot) => {
//       let list = [];
//       snapShot.docs.forEach((doc) => {
//         list.push({ id: doc.id, ...doc.data(), status : doc.data().status, timeStamp: doc.data().timeStamp.toDate()})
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


//   // DELETE SYSTEM

//   function openDelete(id) {
//     setOpen(true);
//     setDelete(id);
//   }


//   console.log(data)

//   const handleDelete = async() => {

//     await deleteDoc(doc(db, "drivers", deleteId));
      
//       setData(data.filter((item) => item.id !== deleteId))

//       setOpen(false)

//   }

//   //STATUS MANNAGEMENT

//   function openStatusModal(id) {

//     setOpenStatus(true);

//     setStatusId(id);

//   }


//   // console.log(data)

//   console.log('status id: ', statusId)


//   const handleStatus = async() => {

    
//     const driverRef = doc(db, "drivers", statusId);

//      const docSnap = await getDoc(driverRef);
    
//      if (docSnap.exists()) {
    
//         setUpdateStatus(docSnap.data().status)

//      } else {
//             // doc.data() will be undefined in this case
//         console.log("No such document!");
//      }

//     await updateDoc(doc(db, "drivers", statusId), {

//     status: upateStatus === "active" ? 'inactive' : 'active', 

//  })

//     setOpenStatus(false)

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


//   // const statusColumn = [

//   //   { field: 'status', headerName: 'Status', width: 80, 
    
//   //           renderCell:(params) => {
//   //               return(
//   //                   <div className='cellAction'>
                
//   //                      <Link
//   //                           // onClick={() => openDelete(params.row.id}
//   //                           onClick={() => openStatusModal(params.row.id)}
//   //                           to={"#"}
//   //                           className={data.status === "active" ? "inactivebutton" : "activebutton"}
//   //                         >
//   //                           {data.status === "active" ? "Inactive" : "Active"}
//   //                      </Link>
//   //                      {/* <div className='deletebutton'>Delete</div> */}
//   //                      {/* <div className='deletebutton' onClick={() => handleDelete(params.row.id)}>Delete</div> */}
//   //                   </div>
//   //               )
//   //           }
//   //   }
      
//   // ]  

//   const actionColumn = [

//     { field: 'action', headerName: 'Action', width: 130, 
    
//             renderCell:(params) => {
//                 return(
//                     <div className='cellAction'>
//                        <Link to={`/drivers/${params.row.id}`} style={{textDecoration:"none"}}>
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
//             All Drivers
//             <Link to="/drivers/new"  style={{textDecoration:"none"}} >
//           {/* <div className='link'>
//             Add New Driver
//           </div> */}
//         </Link>
//       </div>
      
//     {isLoading 
//     ? <Spinner/> 
//     : 
//     <DataGrid
//       className="userTableGrid"
//       rows={data}
//       columns={driversColumns.concat(actionColumn)}
//       pageSize={5}
//       rowsPerPageOptions={[5]}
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

//       <ConfirmStatusBox
//         openStatus={openStatus}
//         closeDialog={() => setOpenStatus(false)}
//         statusFunction={handleStatus}
//       />
    
//     </>
    
//   )
// }

// export default DataTable