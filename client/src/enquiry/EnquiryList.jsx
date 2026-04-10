import React from 'react'
import { Button, Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';


export function EnquiryList({data,getAllenquiry,Swal,setformData}){

  let deleteRow=(delid)=>{

    Swal.fire({
  title: "Do you want to save the changes?",
  showDenyButton: true,
  showCancelButton: true,
  confirmButtonText: "Save",
  // denyButtonText: `Don't save`
}).then((result) => {
  /* Read more about isConfirmed, isDenied below */
  if (result.isConfirmed) {
   axios.delete(`http://localhost:8020/api/website/enquiry/delete/${delid}`)
    .then(()=>{
      toast.success("Enquiry Deleted successfully")
      getAllenquiry();
    })
  } else if (result.isDenied) {
    Swal.fire("Changes are not saved", "", "info");
  }
});



    // axios.delete(`http://localhost:8020/api/website/enquiry/delete/${delid}`)
    // .then(()=>{
    //   toast.success("Enquiry Deleted successfully")
    //   getAllenquiry();
    // })
  }

  // console.log("datua", data);

  let editRows=(editid)=>{
    axios.get(`http://localhost:8020/api/website/enquiry/single/${editid}`)
    .then((res)=>{
      let data = res.data;

      console.log("deta",data.enquiry)
      setformData(data.enquiry);
    })
    // alert(editid)

  }
    return(
        <div className='bg-gray-200 p-4'>
          {/* <ToastContainer/> */}
                <h2 className='text-[20px] font-bold mb-4' >Enquiry List</h2>
                <Table>
  <TableHead>
    <TableRow>
      <TableHeadCell>Sr No</TableHeadCell>
      <TableHeadCell>Name</TableHeadCell>
      <TableHeadCell>Email</TableHeadCell>
      <TableHeadCell>Phone</TableHeadCell>
      <TableHeadCell>Message</TableHeadCell>
      <TableHeadCell>
        <span className="sr-only">Edit</span>
      </TableHeadCell>
      <TableHeadCell>
        <span className="sr-only">Delete</span>
      </TableHeadCell>
    </TableRow>
  </TableHead>

  <TableBody className="divide-y">
    {data.length > 0 ? (
      data.map((item, index) => (
        <TableRow key={index}>
          <TableCell>{index + 1}</TableCell>
          <TableCell>{item.name}</TableCell>
          <TableCell>{item.email}</TableCell>
          <TableCell>{item.phone}</TableCell>
          <TableCell>{item.message}</TableCell>

          <TableCell>
            <Button
              onClick={()=>editRows(item._id)}
              className="text-blue-600 hover:underline"
            >
              Edit
            </Button>
          </TableCell>

          <TableCell>
            <Button
              onClick={()=>deleteRow(item._id)}
              className="text-red-600 hover:underline"
            >
              Delete
            </Button>
          </TableCell>
        </TableRow>
      ))
    ) : (
      <TableRow>
        <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
          No data
        </TableCell>
      </TableRow>
    )}
  </TableBody>
</Table>
            </div>

    )
}
