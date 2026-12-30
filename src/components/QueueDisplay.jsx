// function QueueDisplay({ queue, onUpdateStatus, onRemove}) {

//     const getStatusColor=(status)=>{
//         switch(status){
//             case "waiting": 
//                 return "var(--warning)";
//             case "serving": 
//                 return "var(--success)";
//             case "completed": 
//                 return "var(--info)";

    
//             default:
//                 return "var(--text)";
//         }
//     }
//   return (
//     <div className="queue-display">
//         <h2>current queue</h2>
//         {queue.length==0?(
//             <p>no customer data</p>
//             ):(
//             <div className="queue-list">
//                 {queue.map((customer)=>(
//                     <div className ="queue-item" key={customer.id}>
//                         <div className="customer-info">
//                             <h3>{customer.name}</h3>
//                             <p>{customer.service}</p>
//                             <span className="status"
//                             style={{color:getStatusColor(customer.status)}}>
//                                 {customer.status}
//                             </span>
//                         </div>
//                         <div className="actions">
//                             {customer.status=='waiting' && (
//                                 <span
//                                 className="serve-btn"
//                                 onClick={()=> onUpdateStatus(customer.id, "serving")}
//                                 >Serve</span>
//                             )}
//                               {customer.status=='serving' && (
//                                 <button
//                                 className="complete-btn"
//                                 onClick={()=> onUpdateStatus(customer.id, "completed")}
//                                 >Complete</button>
//                             )}
//                             <button
//                             className="remove-btn"
//                               onClick={()=>onRemove(customer.id)}>     
//                              remove</button>
//                         </div>
//                     </div>
//                 ))}
//                 </div>
//             )}  
//     </div>
//   )
// }

// export default QueueDisplay





function QueueDisplay({ queue, onUpdateStatus, onRemove }) {
  return (
    <div className="queue-display">
      <h2>Current Queue</h2>
      {queue.length === 0 ? (
        <div className="empty-queue">
          <p>No customers in queue yet. Add one to get started.</p>
        </div>
      ) : (
        <div className="queue-list">
          {queue.map((customer, index) => (
            <div
              className={`queue-item status-${customer.status}`}
              key={customer.id}
            >
              <div className="customer-info">
                <div className="customer-header">
                  <span className="queue-number">#{index + 1}</span>
                  <h3>{customer.name}</h3>
                  <span className={`status-badge ${customer.status}`}>
                    {customer.status}
                  </span>
                </div>
                <p className="service-tag">{customer.service}</p>
              </div>
              <div className="actions">
                {customer.status === "waiting" && (
                  <button
                    className="serve-btn"
                    onClick={() => onUpdateStatus(customer.id, "serving")}
                  >
                    Serve
                  </button>
                )}
                {customer.status === "serving" && (
                  <button
                    className="complete-btn"
                    onClick={() => onUpdateStatus(customer.id, "completed")}
                  >
                    Complete
                  </button>
                )}
                <button
                  className="remove-btn"
                  onClick={() => onRemove(customer.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default QueueDisplay;