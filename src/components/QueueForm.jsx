// import { useState } from "react";
// import {FaUserPlus} from "react-icons/fa"

// export default function QueueForm({ onAdd }) {
//     const [name , setName]=useState("");
//     const [service,setService]=useState("");

//     const handleSubmit = (e)=>{
//         e.preventDefault()
//         //validations
//         if(!name.trim()||!service.trim()) return
//         onAdd({name,service})
//         setName('')
//         setService('')
//     }
//   return (
//     <>
//      <form className="queue-form" onSubmit={handleSubmit}>
//         <h2>Add to queue</h2>
//         <div className="form-group">
//             <input placeholder="cusntomer name" 
//             value={name}
//             onChange={(e)=>setName(e.target.value)}
//             type="text"/>
//             <div className="form-group">
//                 <select value={service} onChange={(e)=>
//                     setService(e.target.value)}>
//                     <option value ="">select service</option>
//                     <option value ="consultation">Consultation</option> 
//                     <option value ="payment">payment</option> 
//                     <option value ="support">support</option> 
//                 </select>
//             </div>
//         </div>
//         <button type="submit">
//           <FaUserPlus></FaUserPlus>Add Customer</button>
//      </form>
//     </>
//   );
// }






import { useState } from "react";
import { FaUserPlus } from "react-icons/fa";

export default function QueueForm({ onAdd }) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !service.trim()) return;
    onAdd({ name: name.trim(), service });
    setName("");
    setService("");
  };

  return (
    <form className="queue-form" onSubmit={handleSubmit}>
      <h2>Add to Queue</h2>
      <div className="form-group">
        <input
          placeholder="Customer name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
        />
      </div>
      <div className="form-group">
        <select value={service} onChange={(e) => setService(e.target.value)}>
          <option value="">Select service</option>
          <option value="Consultation">Consultation</option>
          <option value="Payment">Payment</option>
          <option value="Support">Support</option>
        </select>
      </div>
      <button type="submit">
        <FaUserPlus /> Add Customer
      </button>
    </form>
  );
}