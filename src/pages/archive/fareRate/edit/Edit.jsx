import React, { useEffect, useState } from 'react'
import './edit.scss'
import Sidebar from '../../../components/sidebar/Sidebar'
import Navbar from '../../../components/navbar/Navbar'
import Chart from '../../../components/chart/Chart'
import { addDoc, collection, doc, getDoc, serverTimestamp, updateDoc } from "firebase/firestore"
import { useHistory, useParams, useNavigation, Link, useNavigate } from "react-router-dom"
import { db, storage } from '../../../firebase'
import UserOrderTable from '../../../components/table/UserOrderTable'
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage'
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import DriveFolderUploadIcon from '@mui/icons-material/DriveFolderUpload';

const Edit = ({inputs, title}) => {

  const {fareRateId} = useParams()


  const [ fareRateData, setFareRateData ] = useState("")
//   const [typename, setTypename] = useState()
//   const [basefare, setBasefare] = useState()
//   const [timeRate, setTimeRate] = useState()
//   const [distanceRate, setDistanceRate] =  useState()
//   const [img, setImg] = useState()

  const navigate = useNavigate()

  const getFareRates = async() => {

      const docRef = doc(db, "fareRates", fareRateId);

      const docSnap = await getDoc(docRef);

    
      
      if (docSnap.exists()) {

        setFareRateData(docSnap.data())
        // console.log(fareRareData)
      } else {
        // doc.data() will be undefined in this case
        console.log("No such document!");
      }
  }

  useEffect(()=>{

    getFareRates()

  }, [])


  // useEffect(() => {
    
  //   //LISTEN REAL TIME

  //   const orderQuery = async() => {

  //     const orderRef = (collection(db, "order"));
  //     const q = query(orderRef, where("userId", "==", fareRateId));

  //     const querySnapshot = await getDocs(q);
  //       let list = []
  //     querySnapshot.forEach((doc) => {
  //       // doc.data() is never undefined for query doc snapshots
  //       list.push(doc.data())
  //       // console.log(doc.id, " => ", doc.data());
  //       console.log(list)

  //       setOrderData(list)
  //       // console.log(orderData)
  //     });

  //     // setOrderData(doc.data())
  //     // console.log(orderData)

  //   }
    
  //   orderQuery()   
  // },[])
 

  const [file, setFile ] = useState("")
  const [ data, setData ] = useState({})
  const [ perc, setPerc ] = useState(null)
  const [ isloading, setIsloading ] = useState(false)

//   const navigate = useNavigate();

  useEffect(() => {
    const uploadFile = () => {

      const name = new Date().getTime() + file.name;
      
      const storageRef = ref(storage, name);

      const uploadTask = uploadBytesResumable(storageRef, file);


      uploadTask.on('state_changed', 
        (snapshot) => {
        
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          console.log('Upload is ' + progress + '% done');
          setPerc(progress)
          switch (snapshot.state) {
            case 'paused':
              console.log('Upload is paused');
              break;
            case 'running':
              console.log('Upload is running');
              break;
            default:
              break;
          }
        }, 
        (error) => {
          console.log(error)
        }, 
        () => {
         
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            setFareRateData((prev) => ({...prev, img: downloadURL}))
        // fareRateData.img(downloadURL)
          });
        }
      );

    };

    file && uploadFile();

  }, [file]);

  const handleInput = (e) =>{
    const id = e.target.id;
    const value = e.target.value;

    setFareRateData({...data, [id]:value})
  }


//   const handleChange = e => {
//     setFareRareData(prevState => {
//       ...prevState,
//       [e.target.name]: e.target.value,
//     });
//   };

// onTodoChange(value){
//     this.setState({
//          name: value
//     });
// }

  
  const handleAdd = async(e) => {
    e.preventDefault()
    
    setIsloading(true)

    try{

        const docRef = doc(db, "fareRates", fareRateId);
        await updateDoc(docRef, {
         ...fareRateData,
         timeStamp : serverTimestamp()
        });


      setIsloading(false)
      navigate('/fareRates')
      
    }catch (err) {

      console.log(err);
      
    } 

  }

  return (

    
    <div className="new">
      <Sidebar/>
      <div className="newContainer">
      <Navbar/>
        <div className='top'>
          <div className='topLeft'><h1>{title}</h1></div>
          
          <div className='topRight'>
          <Breadcrumbs aria-label="breadcrumb">
            <Link underline="hover" color="inherit" href="/">
              Home
            </Link>
            <Link
              underline="hover"
              color="inherit"
              href="/fareRates"
            >
              Fare Rates
            </Link>
            <Typography color="green">Edit</Typography>
          </Breadcrumbs>
          </div>
        </div>
        <div className='bottom'>
          <div className="left">
            <div className='camerawrap'>

              <img
                src={file 
                  ? URL.createObjectURL(file) 
                  : fareRateData.img}
                //   : "../images/taxi-cab.png"}
                alt="pic"
                resizeMode="contain"
                style={{width:120, height:70}}
              />
               <div className='formInput' style={{position:'relative'}}>
                <label htmlFor='file'>
                 {/* Image: < DriveFolderUploadIcon className="icon"/> */}
                < DriveFolderUploadIcon className="icon" style={{position:'absolute', top:10, right:-60, width:50, height:50}}/>
                </label>
                <input type="file" id="file" onChange= {e => setFile(e.target.files[0])} style={{display:'none'}}/>
              </div>
              
            </div>
          </div>
          <div className='right'>
            <form onSubmit={handleAdd}>

                <div className='formInput' >
                        
                    <label>Type Name:</label>
                    <input type="text" placeholder="Smash Lite" onChange={handleInput} value={fareRateData.typename} id='typename'/>
                </div>

                <div className='formInput' >
                        
                    <label>Base Fare:</label>
                    <input type="number" placeholder="N1000" onChange={handleInput} value={fareRateData.basefare} id='basefare'/>
                </div>
                <div className='formInput' >
                        
                    <label>Distance Rate:</label>
                    <input type="number" placeholder="N200" onChange={handleInput} value={fareRateData.distanceRate} id='distanceRate'/>
                </div>
                <div className='formInput' >
                    
                    <label>Time Rate:</label>
                    <input type="number" placeholder="N100" onChange={handleInput} value={fareRateData.timeRate} id='timeRate'/>
                </div>

              

             <button disabled={perc !== null && perc < 100} type='submit'>
             {isloading && <span>...</span>}
             {isloading ? <span>loading</span> : <span>Submit</span>}
             </button> 
            </form>
          </div>
        </div>
      </div>
    </div>
  )





}

export default Edit