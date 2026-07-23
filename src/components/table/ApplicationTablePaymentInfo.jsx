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
// import './applicationTableEmploymentInfo.scss' 


const  ApplicationTablePaymentInfo = ({ applicationData}) => {

  return (
            
    <div className='item'>

        <div className="details">

              
            <div className='detailItem'>
                <span className='itemKey'>Visa Processing Fee:</span>
                <span className='itemValue'>${applicationData.total}</span>
            </div>
            

           
        
        </div>
    </div>
   
  );
}

export default ApplicationTablePaymentInfo