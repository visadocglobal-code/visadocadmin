// import React, { useEffect, useState } from 'react'
// import './dataTableRiders.scss'
// import { DataGrid } from '@mui/x-data-grid';
// import { riderColumns } from '../../data/dataSource';
// import { Link } from 'react-router-dom';
// import { collection, getDocs,  deleteDoc, doc, onSnapshot, query, orderBy } from "firebase/firestore";
// import { db } from '../../firebase'
// import swal from 'sweetalert';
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

//     const collectionRef = collection(db, "riders")
//     const queryRiders = query(collectionRef, orderBy("timeStamp", "desc"))

//     const unsub = onSnapshot(queryRiders, (snapShot) => {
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

//     await deleteDoc(doc(db, "riders", deleteId));
      
//       setData(data.filter((item) => item.id !== deleteId))

//       setOpen(false)

//   }


//   const actionColumn = [

//     { field: 'action', headerName: 'Action', width: 130, 
    
//             renderCell:(params) => {
//                 return(
//                     <div className='cellAction'>
//                        <Link to={`/riders/${params.row.id}`} style={{textDecoration:"none"}}>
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

//       <div className="datatable">
//       <div className='datatableTitle'>
//         All Riders
//         {/* <Link to="/riders/new"  style={{textDecoration:"none"}} >
//           <div className='link'>
//             Add New Rider
//           </div>
//         </Link> */}
//       </div>
//       {isLoading 
//       ? <Spinner/>
//       :<DataGrid
//           className="riderTableGrid"
//           rows={data}
//           columns={riderColumns.concat(actionColumn)}
//           pageSize={5}
//           rowsPerPageOptions={[5]}
//           checkboxSelection
//         />
//       }
//     </div>
//      <ConfirmBox
//      open={open}
//      closeDialog={() => setOpen(false)}
//      // title={deleteData?.name}
//      deleteFunction={handleDelete}
//      />
    
//     </>
   
//   )
// }

// export default DataTable