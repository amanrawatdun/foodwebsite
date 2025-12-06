// import React from 'react'
// import NavbarAdmin from '../components/NavbarAdmin/NavbarAdmin'
// import Sidebar from '../components/Sidebar/Sidebar'
// import './Admin.css'
// import { Route, Routes } from 'react-router-dom'
// import Add from '../pages/Add/Add'
// import List from '../pages/List/List'
// import Order from '../pages/Order/Order'
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// const Admin = () => {
//   return (
//     <div>
//       <ToastContainer/>
//       <NavbarAdmin/>
//       <hr />
//       <div className="app-content">
//         <Sidebar/>
//         {/* <Routes>
//           <Route path='/add' element={<Add/>} />
//           <Route path='/list' element={<List/>} />
//           <Route path='/order' element={<Order/>} />
//         </Routes> */}
//       </div>
//     </div>
//   )
// }


// export default Admin


import React from 'react';
import NavbarAdmin from '../components/NavbarAdmin/NavbarAdmin';
import Sidebar from '../components/Sidebar/Sidebar';
import './Admin.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Admin = ({ children }) => {
  return (
    <div>
      <ToastContainer />
      <NavbarAdmin />
      <hr />
      <div className="app-content">
        <Sidebar />
        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
};

export default Admin;
