import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";


export default function EnquiryList({ data, getAllEnquiry, Swal, setFormData}) {
  let deleteRow = (delId) => {
    Swal.fire({
      title: "Do you want to Delete the enquiry?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Yes",

    }).then((result) => {

      if (result.isConfirmed) {

        axios.delete(`http://localhost:8020/api/website/enquiry/delete/${delId}`)
          .then((res) => {
            toast.success("Enquiry deleted successfully");
            getAllEnquiry();
          })

      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });


  }

  let editRow = (editId) => {
  axios.get(`http://localhost:8020/api/website/enquiry/single/${editId}`)
  .then((res) => {
    let data = res.data
    setFormData(data.enquiry); 
  })
  }
  // console.log("Enquiry List Data:", data);

  return (
    <div className="bg-gray-200 p-4">
      <h2 className='text-[20px] font-bold mb-4'>Enquiry List</h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>Sr. No</TableHeadCell>
              <TableHeadCell>Name</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Phone</TableHeadCell>
              <TableHeadCell>Message</TableHeadCell>
              <TableHeadCell>Delete</TableHeadCell>
              <TableHeadCell>Edit</TableHeadCell>
            </TableRow>
          </TableHead>


          <TableBody className="divide-y">
            {

              data.length >= 1 ? data.map((item, index) => {

                return (
                  <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.email}</TableCell>
                    <TableCell>{item.phone}</TableCell>
                    <TableCell>{item.message}</TableCell>
                    <TableCell>
                      <button onClick={() => deleteRow(item._id)} className="font-medium rounded px-4 py-1.5 bg-red-600 hover:underline text-white">Delete</button>
                    </TableCell>
                    <TableCell>
                      <button onClick={() => editRow(item._id)} className="font-medium rounded px-4 py-1.5 bg-blue-600 hover:underline text-white">Edit</button>
                    </TableCell>
                  </TableRow>
                )

              }) 
                : <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                  <TableCell colSpan={7} className="whitespace-nowrap font-medium text-gray-900 dark:text-white text-center">
                    No Data Found
                  </TableCell>
                </TableRow>
            }

          </TableBody>
        </Table>
      </div>
    </div>
  )
}
