import React, { useEffect, useState } from 'react'
import './dataTableApplications.scss'
import { DataGrid} from '@mui/x-data-grid';
import { messagesColumns } from '../../data/dataSource';
import { Link } from 'react-router-dom';
import { collection, deleteDoc, doc, onSnapshot, query, orderBy, where} from "firebase/firestore";
import { db } from '../../firebase'
import ConfirmBox from '../ConfirmBox';



const DataTable = () => {

  const [ data, setData ] = useState([])

  const [open, setOpen] = useState(false);

  const [deleteId, setDelete] = useState("");

  const [ isLoading, setIsLoading ] = useState(true)


  const Spinner = () => {
    return(
      <div className='spinner-container'>
          <div className='loading-spinner'></div>
      </div>
    )
  }

  useEffect(() => {
   
    
    const collectionRef = collection(db, "messages")
    const queryApplication = query(collectionRef, orderBy("timeStamp", "desc"))

    const unsub = onSnapshot(queryApplication, (snapShot) => {
      let list = [];
      snapShot.docs.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data(), timeStamp: doc.data().timeStamp.toDate()})
        
      })

      setData(list)
      setIsLoading(false)

      // console.log("user created at:", data.createdAt.toDate());
    }, 
      (error) => {
        console.log(error)
      }
    );

    return () => {
      unsub();
    }

// //END LISTEN REAL TIME    

  },[])

  console.log(data)

  // const date = new Timestamp.toDate().toDateString();
  // console.log(date)

  // let dataTime = data.timeStamp

  // let thisDay = new Date()
  // let thisDate = thisDay.toLocaleString()

  // console.log(new Date(dataTime.toDate()).toUTCString())


  // const date = data.timeStamp

  // const realTime = date.toDate()

  // console.log(realTime)

  // const savedTime    = data.timeStamp;
  // const formatedDate = new Date(savedTime).toLocaleString(
  // "en-US",
  //   {
  //     month: "short",
  //     day: "2-digit",
  //     year: "numeric",
  //   }
  // );

  // const myDate = new Date(savedTime).getTime();

  // let timestamp = savedTime;
  // let newDate = new Date(timestamp * 1000)
  // let Hours = newDate.getHours()
  // let Minutes = newDate.getMinutes()
  // const HourComplete = Hours + ':' + Minutes
  // let formatedTime = HourComplete
  // console.log(formatedTime)

  // console.log(myDate);

  
  function openDelete(id) {
    setOpen(true);
    setDelete(id);
  }



  const handleDelete = async() => {

      await deleteDoc(doc(db, "messages", deleteId));
      setData(data.filter((item) => item.id !== deleteId))

      setOpen(false)
    
  }

  // const handleDelete = async (id) => {

  //   try{

  //     await deleteDoc(doc(db, "visa", id));
  //     setData(data.filter((item) => item.id !== id))

  //   }catch(err){

  //     console.log(err)

  //   }
   
  // }

  const actionColumn = [

    { field: 'action', headerName: 'Action', width: 160, 
    
            renderCell:(params) => {
                return(
                    <div className='cellAction'>
                       <Link to={`/applications/${params.row.id}`} style={{textDecoration:"none"}}>
                          <div className="viewbutton">View</div>
                       </Link>
                       <Link
                            // onClick={() => openDelete(item)}
                            onClick={() => openDelete(params.row.id)}
                            to={"#"}
                            className="deletebutton"
                          >
                            Delete
                       </Link>
                    </div>
                )
            }
    }
      
  ]  

  return (
    <>
    
    <div className="datatable">
      <div className='datatableTitle'>
    
        <Link to="/messages/new"  style={{textDecoration:"none"}} >
          <div className='link'>
            Send General Message
          </div>
        </Link>
         <Link to="/messages/new"  style={{textDecoration:"none"}} >
          <div className='link'>
            Send Individual Message
          </div>
        </Link>
      </div>
      {isLoading ? <Spinner/> : 
        <DataGrid
            className="messageTableGrid"
            rows={data}
            columns={messagesColumns.concat(actionColumn)}
            pageSize={5}
            rowsPerPageOptions={[5]}
            checkboxSelection
            
        />
    }

      
    </div>

    <ConfirmBox
      open={open}
      closeDialog={() => setOpen(false)}
      // title={deleteData?.name}
      deleteFunction={handleDelete}
    />

    </>
   
  )
}

export default DataTable