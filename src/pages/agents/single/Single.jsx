import React, { useEffect, useState } from 'react'
import './single.scss'
import Sidebar from '../../../components/sidebar/Sidebar'
import Navbar from '../../../components/navbar/Navbar'
import Chart from '../../../components/chart/Chart'
import { doc, getDoc, onSnapshot, updateDoc } from "firebase/firestore"
import {  Link, useParams } from "react-router-dom"
import { db } from '../../../firebase'
import RiderTripTable from '../../../components/table/RiderTripTable'
import { lightBlue } from '@mui/material/colors'
import ConfirmStatusBox from '../../../components/ConfirmStatusBox'
import { Breadcrumbs, Typography } from '@mui/material'

const Single = ({user}) => {

  const {agentId} = useParams()


  const [ agentData, setAgentData ] = useState("")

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

  const getAgentInfo = () => {

    onSnapshot(doc(db, "agents", agentId), (doc) => {
  
     console.log("Current data: ", doc.data());
  
  
    setAgentData({id: doc.id, ...doc.data(), date: doc.data().timeStamp.toDate().toLocaleString()})
  
    
   });
  
  
  }

  useEffect(()=>{

    getAgentInfo()
    

  }, [])


  
    const handleStatus = async() => {
  
      
      const agentRef = doc(db, "agents", agentId);
  
      await updateDoc(agentRef, {
  
      status: agentData.status === "active" ? 'inactive' : 'active', 
  
   })
  
    setOpenStatus(false)
  
    }
  




  return (
    <>

<div className='single'>
      <Sidebar/>
      <div className='singleContainer'>
        <Navbar/>
          {/* <div style={{display:'flex', alignSelf:'flex-end', justifyContent:'flex-end', marginRight:30, marginTop:20, marginBottom:20}}>
                    <Breadcrumbs aria-label="breadcrumb">
                      <Link underline="hover" color="inherit" href="/">
                        Home
                      </Link>
                      <Link
                        underline="hover"
                        color="inherit"
                        // href="/staff"
                      >
                        Staff List
                      </Link>
                      <Typography color="green">Staff</Typography>
                    </Breadcrumbs>
          </div> */}
        <div className="top">
            
          <div className="left">
            {/* <div className="editbutton">Edit</div> */}
            <h2 className='title'>Agent Information</h2>
            <div className='item'>
            <img
                src = {agentData.img}
                alt="avatar"
                style={{width:'100px', height:'100px', borderRadius:'50%'}}
                   
            /> 
               
                <div className="details">
                  <div style={{flexDirection:'row', alignItems:'center'}}>
                    <h3 className='itemTitle'>{agentData.firstname} {agentData.lastname}</h3>
                    {/* <span className='itemValue'>{`Driving Status: ${riderData.onlinestatus === "active"?"is online":"is offline"}`} </span> */}
                  </div>

                  <div className='detailItem'>
                    <span className='itemKey'>Telephone:</span>
                    <span className='itemValue'>{agentData.telephone}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Email:</span>
                    <span className='itemValue'>{agentData.email}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Address:</span>
                    <span className='itemValue'>{agentData.address}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>DOB:</span>
                    <span className='itemValue'>{agentData.dob}</span>
                  </div>
                  <div className='detailItem'>
                    <span className='itemKey'>Gender:</span>
                    <span className='itemValue'>{agentData.gender}</span>
                  </div>
                
                </div>

              

            </div>
          </div>
          <div className="left">
            {/* <div className="editbutton">Edit</div> */}
            <div style={{display:'flex', flexDirection:'row', alignItems:'center', justifyContent:'space-between'}}>

                  <h2 className='title'>Agent Status</h2>

                  <a href="" onClick={(event)=> {event.preventDefault(); setOpenStatus(true);}}  style={{ border: '1px solid green', borderRadius:'5px', justifyItems:'center', alignItems:'center', textDecoration:'none', paddingTop:'10px', paddingBottom:'10px', paddingRight:'40px', paddingLeft:'40px', backgroundColor:agentData.status === "active" ? "green" : "red", cursor:'pointer'}}>
                          <span style={{color:'white', fontWeight:'bold'}}>{agentData.status === "active" ? "Active" : "Inactive"}</span>
                  </a>
              

            </div>


              <div style={{display:'flex', flexDirection:'row', gap:40, marginTop:50}}>
                    <span style={{fontWeight:'bold', color:'gray'}}>Agent Role:</span>
                    <span style={{color:'gray'}}>{agentData.role}</span>
                    
              </div>

                <div style={{display:'flex', flexDirection:'row', gap:40, marginTop:20}}>
                    <span style={{fontWeight:'bold', color:'gray'}}>Employment Date:</span>
                    <span style={{color:'gray'}}>{agentData.date}</span>
              </div>

          </div>
        
        </div>
      
        <div className="bottom">
         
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



