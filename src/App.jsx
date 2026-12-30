
// import { useState } from "react";
// import "./App.css";
// import QueueForm from "./components/QueueForm";
// import QueueDisplay from "./components/QueueDisplay";

// export default function App() {
//   const [queue, setQueue] = useState([1,2,3]);

//   const addToQueue = (customer) => {
//     setQueue([...queue, {...customer,id:Date.now(),
//       status:"waiting"
//     }])
//   };

//   const updateStatus = (id, newStatus) => {
//     setQueue(queue.map(customer=>
//       customer.id==id? {...customer, status:newStatus}:customer
//     ))
//   };

//   const removeFromQueue = (id) => {
//    setQueue(queue.filter(customer=> customer.id!==id))
//   };

//   return (
//     <div className="app">
//       <header>
//         <h1>Queue Management Application</h1>
//         <p>Manage your customers efficiently</p>
//       </header>

//       <main>
//         <QueueForm onAdd={addToQueue} />

//         <QueueDisplay 
//         queue={queue}
//         onUpdateStatus={updateStatus}
//         onRemove={removeFromQueue}> </QueueDisplay>
//       </main>
//     </div>
//   );
// }







import { useState } from "react";
import "./App.css";
import QueueForm from "./components/QueueForm";
import QueueDisplay from "./components/QueueDisplay";

export default function App() {
  const [queue, setQueue] = useState([]);

  const addToQueue = (customer) => {
    setQueue([
      ...queue,
      {
        ...customer,
        id: Date.now(),
        status: "waiting",
      },
    ]);
  };

  const updateStatus = (id, newStatus) => {
    setQueue(
      queue.map((customer) =>
        customer.id === id ? { ...customer, status: newStatus } : customer
      )
    );
  };

  const removeFromQueue = (id) => {
    setQueue(queue.filter((customer) => customer.id !== id));
  };

  const stats = {
    waiting: queue.filter((c) => c.status === "waiting").length,
    serving: queue.filter((c) => c.status === "serving").length,
    completed: queue.filter((c) => c.status === "completed").length,
  };

  return (
    <div className="app">
      <header>
        <h1>Queue Management Application</h1>
        <p>Manage your customers efficiently</p>
      </header>

      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-label">Waiting</span>
          <span className="stat-value warning">{stats.waiting}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Serving</span>
          <span className="stat-value success">{stats.serving}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Completed</span>
          <span className="stat-value info">{stats.completed}</span>
        </div>
      </div>

      <main>
        <QueueForm onAdd={addToQueue} />
        <QueueDisplay
          queue={queue}
          onUpdateStatus={updateStatus}
          onRemove={removeFromQueue}
        />
      </main>
    </div>
  );
}