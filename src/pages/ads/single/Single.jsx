// import React, { useState } from 'react'
// import './single.scss'
// import Sidebar from '../../../components/sidebar/Sidebar'
// import Navbar from '../../../components/navbar/Navbar'
// import Chart from '../../../components/chart/Chart'
// import SalesTable from '../../../components/table/SalesTable'
// import { useParams } from 'react-router-dom'
// import { adsColumn } from '../../../data/dataSource'



// const Single = () => {

//   const {adId} = useParams()

//   const [ad, setAd] = useState([])

//   setAd(adsColumn.filter(i => i.id === adId ))

  
//   return (
//     <div className='single'>
//       <Sidebar/>
//       <div className='singleContainer'>
//         <Navbar/>
//         <div className="top">
//           <div className="left">
//             {/* <div className="editbutton">Edit</div> */}
//             <h2 className='title'>Ad Information</h2>
//             <div className='item'>
//                 {/* <img
//                     src="../photo/student4.jpg"
//                     alt="avatar"
//                     className="itemimg"
//                 /> */}
//                 <div className="details">
//                   <h3 className='itemTitle'>{ad.outletname} {ad.outlet}</h3>
//                   <div className='detailItem'>
//                      <div className='detailItem'>
//                     <span className='itemKey'>Plan:</span>
//                     <span className='itemValue'>{ad.plan}</span>
//                   </div>
//                     <span className='itemKey'>Region:</span>
//                     <span className='itemValue'>{ad.region}</span>
//                   </div>
//                   <div className='detailItem'>
//                     <span className='itemKey'>Area:</span>
//                     <span className='itemValue'>{ad.area}</span>
//                   </div>
                 
//                   <div className='detailItem'>
//                     <span className='itemKey'>Date:</span>
//                     <span className='iitemValue'>{ad.date}</span>
//                   </div>
//                 </div>
//             </div>
//           </div>
//           <div className='right'>
//              <img
//                   src={ad.image}
//                   alt="avatar"
//               />
//           </div>
//         </div>
      
//       </div>
//     </div>
//   )
// }

// export default Single