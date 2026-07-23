import React from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableFooter from '@mui/material/TableFooter'
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import './applicationTableMaritalInfo.scss' 


const  ApplicationTableMaritalInfo = ({ applicationData, children}) => {

  
  return (
            
    <div className='item'>
       
        <div className="details">

        
          {/* <h3 className='itemTitle'>{applicationData.firstname} {applicationData.surname}</h3> */}
          <div className='detailItem'>
            <span className='itemKey'>Spouse Name:</span>
            <span className='itemValue'>{applicationData.spouseName}</span>
          </div>
          <div className='detailItem'>
            <span className='itemKey'>Spouse Date of Birth:</span>
            <span className='itemValue'>{applicationData.spouseDob}</span>
          </div>
         

          <div className='detailItem'>
            <span className='itemKey'>Children:</span>
            {children !== null
              ? 
            <span className='itemValue'>has children</span>
            :
            <span className='itemValue'>No Children</span>
             }
           
          </div>

         
            {/* {children.map(child => (
            <div key={child.id} className='detailItem'>
                <span style={{marginRight:10, fontWeight:'bold'}}>{child.firstname}</span>
                <span className='itemValue'>{child.birthDay}</span>
              </div>
            ))
            } */}
        
      
        </div>
    </div>
   
  );
}

export default ApplicationTableMaritalInfo