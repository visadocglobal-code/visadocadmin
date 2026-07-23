// import React, {useState, useEffect} from 'react'
// import './list.scss'
// import Sidebar from '../../../components/sidebar/Sidebar'
// import Navbar from '../../../components/navbar/Navbar'
// import {db} from '../../../firebase'
// import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
// import StarIcon from '@mui/icons-material/Star';
// import StarBorderIcon from '@mui/icons-material/StarBorder';
// import MailOutlineIcon from '@mui/icons-material/MailOutline';
// import { Link } from 'react-router-dom'
// import { adsColumn } from '../../../data/dataSource'


// const List = () => {

//   const [ data, setData ] = useState([])

//   const [ isLoading, setIsLoading ] = useState(true)



//   const Spinner = () => {
//     return(
//       <div className='spinner-container'>
//           <div className='loading-spinner'></div>
//       </div>
//     )
//   }

 
//   useEffect(() => {
   
    
//     //LISTEN REAL TIME
//         const collectionRef = collection(db, "reviews")
//         const queryReviews = query(collectionRef, orderBy("timeStamp", "desc"))
    
//         const unsub = onSnapshot(queryReviews, (snapShot) => {
//           let list = [];
//           snapShot.docs.forEach((doc) => {
//             list.push({ id: doc.id, ...doc.data(), timeStamp: doc.data().timeStamp.toDate()})
//           })
//           setData(list)
//           setIsLoading(false)
//         }, 
//           (error) => {
//             console.log(error)
//           }
//         );
    
//         return () => {
//           unsub();
//         }
    
//     //END LISTEN REAL TIME    
    
//       },[])

//       // console.log(data.timeStamp)

//       //  const thisDay = data.timeStamp.toDate().to
//       // console.log(thisDay).

//       const replyReview = () => {

//       }

//       const directMessage = () => {

//       }

//       const deleteReview = () => {

//       }


//   return (
//     <div className="list">
//       <Sidebar/>
//       <div className="listContainer">
//         <Navbar/>
//         {/* <DataTable/> */}

//         <div className='reviewTitle'>
//           <h3 className='title'>Subscribers Ads</h3>
//         </div>

//         {isLoading ? <Spinner/> : 

        
//         adsColumn.map(row => {

//           return (

//           <div className='reviewBody'>
//               <Link to={`/ads/${row.id}`}  className='reviewSingle' key={row.id}>
//                     <div className='reviewLeft'>
//                       <div className='reviewPhoto'>
//                       <img
//                           src={row.image}
//                           alt="avatar"
//                       />
//                       <div className='reviewInfo'>
//                         <div className='reviewHeaderWrap'>
//                           <h1 className="reviewInfoHeader">{row.outletname}</h1>
//                            <h1 className="reviewInfoHeader">{row.outlet}</h1>
//                         </div>
//                         <div className='reviewInfoHeaderWrapText'>
//                            <p className="reviewInfoText">Region:</p>
//                            <p className="reviewInfoText">{row.region}</p>
//                         </div>
//                           <div className='reviewInfoHeaderWrapText'>
//                            <p className="reviewInfoText">Area:</p>
//                            <p className="reviewInfoText">{row.area}</p>
//                         </div>
//                         <div className='reviewInfoHeaderWrapText'>
//                            <p className="reviewInfoText">Plan:</p>
//                            <p className="reviewInfoText">{row.plan}</p>
//                         </div>
//                           <div className='reviewInfoHeaderWrapText'>
//                            <p className="reviewInfoText">Date: </p>
//                            <p className="reviewInfoText">{row.date}</p>
//                         </div>
                       
//                       </div>
                      
//                       </div>
                   
                      

//                     </div>
//               </Link>
//           </div>
          
//           )

//         })

  

//         }

//       </div>
//     </div>
//   )
// }

// export default List