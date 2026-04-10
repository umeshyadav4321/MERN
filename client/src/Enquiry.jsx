import React, { useEffect, useState } from 'react'
// import { Button } from 'flowbite-react';
import { Button, Checkbox,  Label,  Textarea, TextInput } from "flowbite-react";
import { ToastContainer, toast } from 'react-toastify';
import Swal from 'sweetalert2/dist/sweetalert2.js'

import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { EnquiryList } from './enquiry/enquirylist';
import axios from 'axios';




export default function Enquiry() {
    const [enquiryList, setenquiryList] = useState([]);
    const [FormData, setFormData] = useState({
        name:'',
        email:'',
        phone:'',
        message:'',
        _id:''
    })
    let saveEnquiry=(e)=>{
        // alert("Enquiry saved");
        e.preventDefault()

        // let formData={
        //     name:e.target.name.value,
        //     email:e.target.email.value,
        //     phone:e.target.phone.value,
        //     message:e.target.message.value
        // }
        if(FormData._id){

            //update
            axios.put(`http://localhost:8020/api/website/enquiry/update/${FormData._id}`,FormData)
        .then((res)=>{
            // console.log(res.data)
            toast.success("Enquiry updated successfully");
            setFormData({
                 name:"",
                 email:"",
                 phone:"",
                 message:"",
                 id:""

            })
            getAllenquiry();
        })
            
        }else{  
             axios.post("http://localhost:8020/api/website/enquiry/insert",FormData)
        .then((res)=>{
            console.log(res.data)
            toast.success("Enquiry saved successfully");
            setFormData({
                 name:"",
                 email:"",
                 phone:"",
                 message:""

            })
            getAllenquiry();
        })

        }
       
    }

    let getAllenquiry = ()=>{
        axios.get("http://localhost:8020/api/website/enquiry/view")
        .then((res)=>{
            console.log("resu",res);
            return res.data
        })
        .then((finalData)=>{
            console.log("resu2",finalData);
            if(finalData.status){
                setenquiryList(finalData.enquiryList)
            }
        })
    }

    useEffect(()=>{
        getAllenquiry();
    },[])
    let getValue=(e)=>{
        let inputName= e.target.name
        let inputValue = e.target.value
        let oldData={...FormData}
        oldData[inputName]=inputValue;
        setFormData(oldData);
        // {

        // }

    }
  return (
    <div>
        <ToastContainer/>
        <h1 className='text-[40px] text-center py-6 font-bold'>User Enquiry</h1>
        <div className='grid grid-cols-[30%_auto] gap-10'>
            <div className='bg-gray-200 p-4'>
                <h2 className='text-[20px] font-bold'>Enquiry form</h2>
                <form action="" onSubmit={saveEnquiry}>
                    <div className='py-3'>
                        <label className="text-black">Test Label</label>

                    <Label htmlFor="name" value="Your Name"/>
                    <TextInput  type="text" value={FormData.name} onChange={getValue} name='name' placeholder="Enter Your Name" required />
                    </div>
                    <div className='py-3'>
                    <Label htmlFor="email" value="Your Email"/>
                    <TextInput  type="email" value={FormData.email}  onChange={getValue} name='email' placeholder="Enter Your Email" required />
                    </div>
                    <div className='py-3'>
                    <Label htmlFor="phone" value="Your Phone"/>
                    <TextInput  type="text" value={FormData.phone}  onChange={getValue} name='phone' placeholder="Enter Your Phone" required />
                    </div>
                    <div className='py-3'>
                    <Label htmlFor="message" value="Your Message"/>
                    <Textarea name='message' value={FormData.message}  onChange={getValue} placeholder='Message...' required rows={4}/>
                    {/* <TextInput  type="text" placeholder="Enter Your Name" required /> */}
                    </div>
                    <div>
                        <Button type='submit' color="blue" className='w-[100%] col'>
                            {FormData._id? "Update":"Save"}
                            {/* Save */}

                        </Button>
                        </div>

                </form>
            </div>
            <EnquiryList data={enquiryList} getAllenquiry={getAllenquiry} Swal={Swal} setformData={setFormData}/>
            
        </div>
        <div></div>
          {/* <Button color="blue">
      Click me
    </Button> */}

    </div>
  )
}


