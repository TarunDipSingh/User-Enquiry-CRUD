import { Button, Checkbox, Label, Textarea, TextInput, XIcon } from "flowbite-react";
import EnquiryList from "./EnquiryList";
import axios from "axios";
import { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import { useEffect } from "react";
import Swal from "sweetalert2";


const Enquiry = () => {
  let [enquiryList, setEnquiryList] = useState([]);
  let [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    _id: ""
  });

  let saveEnquiry = (e) => {
    e.preventDefault();

    if (formData._id) {
      // Update
      axios.put(`http://localhost:8020/api/website/enquiry/update/${formData._id}`, formData)
      .then((res) => {
        toast.success("Enquiry updated successfully");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          _id: ""
        })
        getAllEnquiry();
      })
      
    } else {
      axios.post("http://localhost:8020/api/website/enquiry/insert", formData)
      .then((res) => {
        console.log(res.data)
        toast.success("Enquiry saved successfully");  
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: ""
        })
        getAllEnquiry();
      })
    }

  }

  let getAllEnquiry = () => {
    axios.get("http://localhost:8020/api/website/enquiry/view")
    .then((res) => {
      return(res.data);
    })
    .then((finalData) => {
      if (finalData.status == 1) {
        setEnquiryList(finalData.enquiryList);
      }
    })
  }

  let getValue = (e) => {
    let inputName = e.target.name;
    let inputValue = e.target.value;
    let oldData = { ...formData };

    oldData[inputName] = inputValue;
    setFormData(oldData);
  }

  useEffect(() => {
    getAllEnquiry();
  }, [])


  return (
    <div>
      <ToastContainer  />
      <h1 className='text-[40px] text-center py-6 font-bold'>User Enquiry</h1>

      <div className="grid grid-cols-[30%_auto] gap-10">

        <div className='bg-gray-200 p-4'>
          <h2 className='text-[20px] font-bold'>Enquiry Form</h2>
          <form onSubmit={saveEnquiry}>
            <div className="py-3">
              <Label htmlFor="Name" className="dark:text-black">Your Name</Label>
              <TextInput type="Text" value={formData.name} onChange={getValue} name="name" placeholder="enter your name here" required />
            </div>
            <div className="py-3">
              <Label htmlFor="email" className="dark:text-black">Your Email</Label>
              <TextInput type="email" value={formData.email} onChange={getValue} name="email" placeholder="Enter your email" required />
            </div>
            <div className="py-3">
              <Label htmlFor="phone" className="dark:text-black">Your Phone</Label>
              <TextInput type="text" value={formData.phone} onChange={getValue} name="phone" placeholder="Enter your phone number" required />
            </div>
            <div className="py-3">
              <Label htmlFor="message" className="dark:text-black">Your Message</Label>
              <Textarea name="message" value={formData.message} onChange={getValue} placeholder="Type your message..." required rows={4} />
            </div>
            <div className="py-3">
              <Button type="submit" className="w-full">{formData._id ? 'Update' : 'Save'}</Button>
            </div>
          </form>
        </div>
        <EnquiryList data={enquiryList} getAllEnquiry={getAllEnquiry} Swal={Swal} setFormData={setFormData}/>
      </div>
    </div>
  )
}

export default Enquiry


