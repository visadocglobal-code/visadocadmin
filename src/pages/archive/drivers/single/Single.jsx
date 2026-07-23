import React, { useEffect, useState } from 'react'
import './single.scss'
import Sidebar from '../../../components/sidebar/Sidebar'
import Navbar from '../../../components/navbar/Navbar'
import Chart from '../../../components/chart/Chart'
import { doc, getDoc, onSnapshot, updateDoc } from "firebase/firestore"
import { useHistory, useParams } from "react-router-dom"
import { db } from '../../../firebase'
import DriverTripTable from '../../../components/table/DriverTripTable'
import { lightBlue } from '@mui/material/colors'
import ConfirmStatusBox from '../../../components/ConfirmStatusBox'
import { Rating } from '@mui/material'

const Single = ({user}) => {

  const {driverId} = useParams()


  const [ driverData, setDriverData ] = useState("")

  const [openStatus, setOpenStatus] = useState(false)

  // const [ orderData, setOrderData ] = useState([])

  // const getDriver = async() => {

  //     const docRef = doc(db, "drivers", driverId);

  //     const docSnap = await getDoc(docRef);

      
  //     if (docSnap.exists()) {

  //       // console.log("Document data:", docSnap.data());
  //       setDriverData(docSnap.data())
  //       // console.log(userData)
  //     } else {
  //       // doc.data() will be undefined in this case
  //       console.log("No such document!");
  //     }
  // }

  const getDrivernfo = () => {

    onSnapshot(doc(db, "drivers", driverId), (doc) => {
  
     console.log("Current data: ", doc.data());
  
  
    setDriverData(doc.data())
  
    
   });
  
  
  }

  useEffect(()=>{

    getDrivernfo()
    

  }, [])


  
    const handleStatus = async() => {
  
      
      const driverRef = doc(db, "drivers", driverId);
  
      await updateDoc(driverRef, {
  
      status: driverData.status === "active" ? 'inactive' : 'active', 
  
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
            <h2 className='title'>Driver Information</h2>
            <div className='item'>
            <img
                src = {driverData.driverPhotoImage}
                alt="avatar"
                style={{width:'100px', height:'100px', borderRadius:'50%'}}
                   
            /> 
               
                <div className="details">
                  <div style={{flexDirection:'row', alignItems:'center'}}>
                    <h3 className='itemTitle'>{driverData.firstname} {driverData.lastname}</h3>
                    <span className='itemValue'>{`Driving Status: ${driverData.onlinestatus === "active"?"is online":"is offline"}`} </span>
                  </div>

                  <div className='detailItem'>
                    <span className='itemKey'>Telephone:</span>
                    <span className='itemValue'>{driverData.phoneNumber}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Email:</span>
                    <span className='itemValue'>{driverData.email}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Address:</span>
                    <span className='itemValue'>{driverData.state}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>DOB:</span>
                    <span className='itemValue'>{driverData.dob}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>State of Operation:</span>
                    <span className='itemValue'>{driverData.state}</span>
                  </div>
                
                </div>

                <div className="details">
                  <h3 className='itemTitle'>Driver Status</h3>

                  <div className='detailItem'>
                    <a href="" onClick={(event)=> {event.preventDefault(); setOpenStatus(true);}}  style={{ border: '1px solid green', borderRadius:'5px', justifyItems:'center', alignItems:'center', textDecoration:'none', paddingTop:'10px', paddingBottom:'10px', paddingRight:'40px', paddingLeft:'40px', backgroundColor:driverData.status === "active" ? "green" : "red", cursor:'pointer'}}>
                    <span style={{color:'white', fontWeight:'bold'}}>{driverData.status === "active" ? "Active" : "Inactive"}</span>
                    </a>
                  </div>

                  <div className='detailItem'>
                    <span className='itemKey'>Rating:</span>
                    <span className='itemValue'>  4.5 </span>
                    <span className='itemValue'><Rating name="half-rating" defaultValue={2.5} precision={0.5} size='16'/></span>

                  </div>
                 
               
                
                
                </div>

            </div>
          </div>
          <div className="left">
            {/* <div className="editbutton">Edit</div> */}
            <h2 className='title'>Vehicle Information</h2>
            <div className='item'>
            <img
                src = {driverData.carFrontImage}
                alt="avatar"
                style={{width:'150px', height:'150px', borderRadius:'20px'}}
                   
            /> 
               
                <div className="details">
                  <h3 className='itemTitle'>{`${driverData.make} ${driverData.model} `} </h3>

                  
                  <h3 style={{fontSize:14}}>{`${driverData.type} ${driverData.option} `}</h3>
                 
                  <div className='detailItem'>
                    <span className='itemKey'>Plate Number:</span>
                    <span className='itemValue'>{driverData.plate}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Drivers License:</span>
                    <span className='itemValue'>{driverData.license}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>License Expiration:</span>
                    <span className='itemValue'>{driverData.expiration}</span>
                  </div>
                  {/* <div className='detailItem'>
                    <span className='itemKey'>DOB:</span>
                    <span className='itemValue'>{driverData.dob}</span>
                  </div> */}
                
                </div>

                {/* <div className="details">
                  <h3 className='itemTitle'>{driverData.firstname} {driverData.Lastname}</h3>
                 
                  <div className='detailItem'>
                    <span className='itemKey'>Telephone:</span>
                    <span className='itemValue'>{driverData.telephone}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Email:</span>
                    <span className='itemValue'>{driverData.email}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Address:</span>
                    <span className='itemValue'>{driverData.address}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Plate Number:</span>
                    <span className='itemValue'>{driverData.platenumber}</span>
                  </div>
                
                </div> */}

            </div>
          </div>
          {/* <div>
            <Chart 
              aspect={3/1}
              title = "Completed Deliveries last 6 months"
            />
          </div> */}
        </div>
        <div className="bottom">
          <div style={{fontSize:'20px', color:'gray', fontWeight:'bold', paddingTop:'20px', paddingBottom:'20px'}}>Vehicle Documents</div>
          <div style={{display:'flex', flexDirection:'row', flexWrap:'wrap', padding:'40px', backgroundColor:'#eee', gap:'40px'}}>
            <a href={driverData.driverLicenseImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Driver License</h4>
              <img
                src = {driverData.driverLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            <a href={driverData.vehicleLicenseImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Vehicle License</h4>
              <img
                src = {driverData.vehicleLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            <a href={driverData.insuranceCertificateImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Insurance Certificate</h4>
              <img
                src = {driverData.insuranceCertificateImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            <a href={driverData.roadWorthinessImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Road Worthiness</h4>
              <img
                src = {driverData.roadWorthinessImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            {/* <a href={driverData.driverLicenseImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Vehicle License</h4>
              <img
                src = {driverData.driverLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a> */}
            {/* <a href={driverData.driverLicenseImage} download style={{border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Vehicle License</h4>
              <img
                src = {driverData.driverLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a> */}
          </div>
        </div>

        <div className="bottom">
          <div style={{fontSize:'20px', color:'gray', fontWeight:'bold', paddingTop:'20px', paddingBottom:'20px'}}>Vehicle Photos</div>
          <div style={{display:'flex', flexDirection:'row', flexWrap:'wrap', padding:'40px', backgroundColor:'#eee', gap:'40px'}}>
            <a href={driverData.carFrontImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Front View</h4>
              <img
                src = {driverData.carFrontImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            <a href={driverData.shortVideoImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Short Video</h4>
              <img
                src = {driverData.shortVideoImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            {/* <a href={driverData.insuranceCertificateImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Insurance Certificate</h4>
              <img
                src = {driverData.insuranceCertificateImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a>
            <a href={driverData.roadWorthinessImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Road Worthiness</h4>
              <img
                src = {driverData.roadWorthinessImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a> */}
            {/* <a href={driverData.driverLicenseImage} download style={{ border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Vehicle License</h4>
              <img
                src = {driverData.driverLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a> */}
            {/* <a href={driverData.driverLicenseImage} download style={{border: '2px solid lightgray', borderRadius:'20px', justifyItems:'center', padding:'20px', textDecoration:'none'}}>
              <h4 style={{marginTop:'2px', marginBottom:'10px', color:'gray', fontSize:16}} >Vehicle License</h4>
              <img
                src = {driverData.driverLicenseImage}
                alt="avatar"
                style={{width:'170px', height:'170px', borderRadius:"20px"}}
                   
            /> 

            </a> */}
          </div>
        </div>
        <div className="bottom">
        <div style={{fontSize:'20px', color:'gray', fontWeight:'bold', paddingTop:'20px', paddingBottom:'20px'}}>Driver Trip History</div>
          <DriverTripTable
                driverId = {driverId}
          />
        </div>
      </div>
     
    </div>
      <ConfirmStatusBox
        openStatus={openStatus}
        closeDialog={() => setOpenStatus(false)}
        statusFunction={handleStatus }
        driverStatus = {driverData.status}
      />
    </>
 
  )
}

export default Single