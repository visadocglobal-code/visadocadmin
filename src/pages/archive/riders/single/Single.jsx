import React, { useEffect, useState } from 'react'
import './single.scss'
import Sidebar from '../../../components/sidebar/Sidebar'
import Navbar from '../../../components/navbar/Navbar'
import Chart from '../../../components/chart/Chart'
import { doc, getDoc, onSnapshot, updateDoc } from "firebase/firestore"
import {  useParams } from "react-router-dom"
import { db } from '../../../firebase'
import RiderTripTable from '../../../components/table/RiderTripTable'
import { lightBlue } from '@mui/material/colors'
import ConfirmStatusBox from '../../../components/ConfirmStatusBox'

const Single = ({user}) => {

  const {riderId} = useParams()


  const [ riderData, setRiderData ] = useState("")

  const [openStatus, setOpenStatus] = useState(false)

  // const [ orderData, setOrderData ] = useState([])

  // const getrider = async() => {

  //     const docRef = doc(db, "riders", riderId);

  //     const docSnap = await getDoc(docRef);

      
  //     if (docSnap.exists()) {

  //       // console.log("Document data:", docSnap.data());
  //       setRiderData(docSnap.data())
  //       // console.log(userData)
  //     } else {
  //       // doc.data() will be undefined in this case
  //       console.log("No such document!");
  //     }
  // }

  const getRiderInfo = () => {

    onSnapshot(doc(db, "riders", riderId), (doc) => {
  
     console.log("Current data: ", doc.data());
  
  
    setRiderData(doc.data())
  
    
   });
  
  
  }

  useEffect(()=>{

    getRiderInfo()
    

  }, [])


  
    const handleStatus = async() => {
  
      
      const riderRef = doc(db, "riders", riderId);
  
      await updateDoc(riderRef, {
  
      status: riderData.status === "active" ? 'inactive' : 'active', 
  
   })
  
    setOpenStatus(false)
  
    }
  




  return (
    <>

<div className='single'>
      <Sidebar/>
      <div className='singleContainer'>
        <Navbar/>
        <div className="top">
          <div className="left">
            {/* <div className="editbutton">Edit</div> */}
            <h2 className='title'>Rider Information</h2>
            <div className='item'>
            <img
                src = {riderData.riderPhoto}
                alt="avatar"
                style={{width:'100px', height:'100px', borderRadius:'50%'}}
                   
            /> 
               
                <div className="details">
                  <div style={{flexDirection:'row', alignItems:'center'}}>
                    <h3 className='itemTitle'>{riderData.firstname} {riderData.surname}</h3>
                    {/* <span className='itemValue'>{`Driving Status: ${riderData.onlinestatus === "active"?"is online":"is offline"}`} </span> */}
                  </div>

                  <div className='detailItem'>
                    <span className='itemKey'>Telephone:</span>
                    <span className='itemValue'>{riderData.telephone}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Email:</span>
                    <span className='itemValue'>{riderData.email}</span>
                  </div>
                  {/* <div className='detailItem'>
                    <span className='itemKey'>Address:</span>
                    <span className='itemValue'>{riderData.state}</span>
                  </div> */}
                  <div className='detailItem'>
                    <span className='itemKey'>DOB:</span>
                    <span className='itemValue'>{riderData.dateOfBirth}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Gender:</span>
                    <span className='itemValue'>{riderData.sex}</span>
                  </div>
                
                </div>

              

            </div>
          </div>
          <div className="left">
            {/* <div className="editbutton">Edit</div> */}
            <h2 className='title'>Rider Status Information</h2>
            <div className='item'>


            {/* <img
                src = {riderData.carFrontImage}
                alt="avatar"
                style={{width:'150px', height:'150px', borderRadius:'20px'}}
                   
            />  */}
               
                <div className="details">

                <div className='detailItem'>
                  {/* <h3 className='itemTitle'>Rider Status</h3> */}
                 
                  {/* <div className='detailItem'> */}
                    <a href="" onClick={(event)=> {event.preventDefault(); setOpenStatus(true);}}  style={{ border: '1px solid green', borderRadius:'5px', justifyItems:'center', alignItems:'center', textDecoration:'none', paddingTop:'10px', paddingBottom:'10px', paddingRight:'40px', paddingLeft:'40px', backgroundColor:riderData.status === "active" ? "green" : "red", cursor:'pointer'}}>
                    <span style={{color:'white', fontWeight:'bold'}}>{riderData.status === "active" ? "Active" : "Inactive"}</span>
                    </a>
                  {/* </div> */}
                
                
                </div>

                  {/* <h3 className='itemTitle'>{`${riderData.make} ${riderData.model} `} </h3>

                  
                  <h3 style={{fontSize:14}}>{`${riderData.type} ${riderData.option} `}</h3>
                 
                  <div className='detailItem'>
                    <span className='itemKey'>Plate Number:</span>
                    <span className='itemValue'>{riderData.plate}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>riders License:</span>
                    <span className='itemValue'>{riderData.license}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>License Expiration:</span>
                    <span className='itemValue'>{riderData.expiration}</span>
                  </div> */}
                  {/* <div className='detailItem'>
                    <span className='itemKey'>DOB:</span>
                    <span className='itemValue'>{riderData.dob}</span>
                  </div> */}
                
                </div>

           

            </div>
          </div>
          {/* <div>
            <Chart 
              aspect={3/1}
              title = "Completed Deliveries last 6 months"
            />
          </div> */}
        </div>
       {/*  <div className="bottom">
          <div style={{fontSize:'20px', color:'gray', fontWeight:'bold', paddingTop:'20px', paddingBottom:'20px'}}>Vehicle Documents</div>
          <div style={{display:'flex', flexDirection:'row', flexWrap:'wrap', padding:'40px', backgroundColor:'#eee', gap:'40px'}}>
            <a href={riderData.riderLicenseImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >rider License</h4>
              <img
                src = {riderData.riderLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            <a href={riderData.vehicleLicenseImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Vehicle License</h4>
              <img
                src = {riderData.vehicleLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            <a href={riderData.insuranceCertificateImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Insurance Certificate</h4>
              <img
                src = {riderData.insuranceCertificateImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            <a href={riderData.roadWorthinessImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Road Worthiness</h4>
              <img
                src = {riderData.roadWorthinessImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            {/* <a href={riderData.riderLicenseImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Vehicle License</h4>
              <img
                src = {riderData.riderLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a> 
            {/* <a href={riderData.riderLicenseImage} download style={{border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Vehicle License</h4>
              <img
                src = {riderData.riderLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a> 
          </div>
        </div> */}

        {/* <div className="bottom">
          <div style={{fontSize:'20px', color:'gray', fontWeight:'bold', paddingTop:'20px', paddingBottom:'20px'}}>Vehicle Photos</div>
          <div style={{display:'flex', flexDirection:'row', flexWrap:'wrap', padding:'40px', backgroundColor:'#eee', gap:'40px'}}>
            <a href={riderData.carFrontImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Front View</h4>
              <img
                src = {riderData.carFrontImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            <a href={riderData.shortVideoImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Short Video</h4>
              <img
                src = {riderData.shortVideoImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            {/* <a href={riderData.insuranceCertificateImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Insurance Certificate</h4>
              <img
                src = {riderData.insuranceCertificateImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            <a href={riderData.roadWorthinessImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Road Worthiness</h4>
              <img
                src = {riderData.roadWorthinessImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a> */}
            {/* <a href={riderData.riderLicenseImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Vehicle License</h4>
              <img
                src = {riderData.riderLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a> */}
            {/* <a href={riderData.riderLicenseImage} download style={{border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Vehicle License</h4>
              <img
                src = {riderData.riderLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a> 
          </div>
        </div> */}
        <div className="bottom">
        <div style={{fontSize:'20px', color:'gray', fontWeight:'bold', paddingTop:'20px', paddingBottom:'20px'}}>Rider Trip History</div>
          <RiderTripTable
                riderId = {riderId}
          />
        </div>
      </div>
     
    </div>
      <ConfirmStatusBox
        openStatus={openStatus}
        closeDialog={() => setOpenStatus(false)}
        statusFunction={handleStatus }
      />
    </>
 
  )
}

export default Single












// import React, { useEffect, useState } from 'react'
// import './single.scss'
// import Sidebar from '../../../components/sidebar/Sidebar'
// import Navbar from '../../../components/navbar/Navbar'
// import Chart from '../../../components/chart/Chart'
// import { doc, getDoc } from "firebase/firestore"
// import { useHistory, useParams } from "react-router-dom"
// import { db } from '../../../firebase'
// import RiderTripTable from '../../../components/table/RiderTripTable'

// const Single = ({rider}) => {

//   const {riderId} = useParams()


//   const [ riderData, setRiderData ] = useState("")

//   // const [ orderData, setOrderData ] = useState([])

//   const getRider = async() => {

//       const docRef = doc(db, "riders", riderId);

//       const docSnap = await getDoc(docRef);

    
      
//       if (docSnap.exists()) {

//         setRiderData(docSnap.data())
//         // console.log(riderData)
//       } else {
//         // doc.data() will be undefined in this case
//         console.log("No such document!");
//       }
//   }

//   useEffect(()=>{

//     getRider()

//   }, [])


//   // useEffect(() => {
    
//   //   //LISTEN REAL TIME

//   //   const orderQuery = async() => {

//   //     const orderRef = (collection(db, "order"));
//   //     const q = query(orderRef, where("riderId", "=="etRiderId));

//   //     const querySnapshot = await getDocs(q);
//   //       let list = []
//   //     querySnapshot.forEach((doc) => {
//   //       // doc.data() is never undefined for query doc snapshots
//   //       list.push(doc.data())
//   //       // console.log(doc.id, " => ", doc.data());
//   //       console.log(list)

//   //       setOrderData(list)
//   //       // console.log(orderData)
//   //     });

//   //     // setOrderData(doc.data())
//   //     // console.log(orderData)

//   //   }
    
//   //   orderQuery()   
//   // },[])
 

//   return (
//     <div className='single'>
//       <Sidebar/>
//       <div className='singleContainer'>
//         <Navbar/>
//         <div className="top">
//           <div className="left">
//             {/* <div className="editbutton">Edit</div> */}
//             <h2 className='title'>Rider Information</h2>
//             <div className='item'>
//             <img
//                 src = {riderData.riderPhoto ? riderData.riderPhoto : "../images/avatar.jpg"}
//                 alt="avatar"
//                 style={{width:'100px', height:'100px', borderRadius:'50%'}}
                   
//             /> 
              

          
               
//                 <div className="details">
//                   <h3 className='itemTitle'>{riderData.fullname}</h3>
//                   <div className='detailItem'>
//                     <span className='itemKey'>Email:</span>
//                     <span className='itemValue'>{riderData.email}</span>
//                   </div>
//                   <div className='detailItem'>
//                     <span className='itemKey'>Phone:</span>
//                     <span className='itemValue'>{riderData.telephone}</span>
//                   </div>
//                   <div className='detailItem'>
//                     <span className='itemKey'>Date of Birth:</span>
//                     <span className='itemValue'>{riderData.dateOfBirth}</span>
//                   </div>
//                   {/* <div className='detailItem'>
//                     <span className='itemKey'>Registered:</span>
//                     <span className='iitemValue'>{riderData.timeStamp}</span>
//                   </div> */}
//                 </div>

//                 <div className="details">
//                   <div className='detailItem'>
//                     <span className='itemKey'>Gender:</span>
//                     <span className='itemValue'>{riderData.sex}</span>
//                   </div>
//                   <div className='detailItem'>
//                     <span className='itemKey'>Date Joined:</span>
//                     {/* <span className='itemValue'>{riderData.timeStamp}</span> */}
//                   </div>
//                   <div className='detailItem'>
//                     <span className='itemKey'>Status:</span>
//                     <span className='itemValue'>Active</span>
//                   </div>
//                   {/* <div className='detailItem'>
//                     <span className='itemKey'>Registered:</span>
//                     <span className='iitemValue'>{riderData.timeStamp}</span>
//                   </div> */}
//                 </div>
//             </div>
//           </div>
//           <div>
//             <Chart 
//               aspect={3/1}
//               title = "Rider purchase last 6 months"
//             />
//           </div>
//         </div>
//         <div className="bottom">
//         <div className='listTitle'>Rider Transactions History</div>
//           <RiderTripTable
//                 riderId = {riderId}
//           />
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Single