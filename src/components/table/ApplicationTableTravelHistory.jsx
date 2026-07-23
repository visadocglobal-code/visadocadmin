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
import './applicationTableTravelHistory.scss' 


const  ApplicationTableTravelHistoryInfo = ({ applicationData}) => {

                                   
 

  return (
            
    <div className=''>

        {
            applicationData.travelledBefore === "travelled"

            ?

            
            <div className='item'>
                <div className='details'>
                <div className='detailItem'>
                    <span className='itemKey'>Have You Travelled Before:</span>
                    <span className='itemValue'>Yes</span>
                </div>
                </div>
            </div>
         

            :
            <div className='item'>
                <div className='details'>

                <div className='detailItem'>
                    <span className='itemKey'>Have You Travelled Before:</span>
                    <span className='itemValue'>No</span>
                </div>
                </div>
            </div>

        }

        {
            applicationData.haveRelative === "haveRelative"

            ?
            
            <div className='item'>

            <div className="details">

                <div className='detailItem'>
                    <span className='itemKey'>Do you have Relative:</span>
                    <span className='itemValue'>Yes</span>
                </div>
                <div className='detailItem'>
                    <span className='itemKey'>Relative name:</span>
                    <span className='itemValue'>{applicationData.relativeName}</span>
                </div>
                <div className='detailItem'>
                    <span className='itemKey'>Relative Address:</span>
                    <span className='itemValue'>{applicationData.relativeAddress}</span>
                </div>
         
            </div>
            </div>

            :
            <div className='item'>
            <div className="details">

                <div className='detailItem'>
                <span className='itemKey'>Do you have Relative:</span>
                    <span className='itemValue'>Yes</span>
                </div>
         
            </div>
            </div>

        }

        {
            applicationData.refused === "refused"

            ?
            <div className='item'>
            <div className="details">

                <div className='detailItem'>
                    <span className='itemKey'>Have you been refused visa Before?:</span>
                    <span className='itemValue'>Yes</span>
                </div>
                <div className='detailItem'>
                    <span className='itemKey'>Decision Letter:</span>
                    <span className='itemValue'>Document Here</span>
                </div>
             
            </div>
            </div>
            :
            <div className='item'>
            <div className="details">

                <div className='detailItem'>
                <span className='itemKey'>Do you have Relative:</span>
                    <span className='itemValue'>Yes</span>
                </div>
         
            </div>
            </div>

        }

        
    </div>
   
  );
}

export default ApplicationTableTravelHistoryInfo