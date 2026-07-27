import { useState, useEffect } from "react";
import axios from "axios";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import CreateAuditModal from "../components/audits/CreateAuditModal";


function Audits() {

  const [showModal, setShowModal] = useState(false);

  const [search, setSearch] = useState("");

  const [audits, setAudits] = useState([]);



  // Fetch audits from backend
  const fetchAudits = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/audits"
      );

      setAudits(response.data);

    } catch (error) {

      console.log(
        "Error fetching audits:",
        error.message
      );

    }

  };



  // Load audits when page opens
  useEffect(() => {

    fetchAudits();

  }, []);





  // Save audit to MongoDB
  const handleSaveAudit = async (audit) => {

    try {

      const newAudit = {

        ...audit,

        progress:
          audit.status === "Completed"
            ? 100
            : audit.status === "In Progress"
            ? 50
            : 0

      };


      await axios.post(
        "http://localhost:5000/api/audits",
        newAudit
      );


      // Reload data
      fetchAudits();


      setShowModal(false);


    } catch (error) {

      console.log(
        "Error saving audit:",
        error.message
      );

    }

  };





  const filteredAudits = audits.filter(
    (audit) =>

      audit.name
        ?.toLowerCase()
        .includes(search.toLowerCase())

      ||

      audit.framework
        ?.toLowerCase()
        .includes(search.toLowerCase())

      ||

      audit.auditor
        ?.toLowerCase()
        .includes(search.toLowerCase())

  );





  return (

    <div className="dashboard-layout">


      <Sidebar />


      <div className="dashboard-main">


        <Topbar />



        <main className="dashboard-home">


          <h2>
            Audit Management
          </h2>



          <div className="stats-grid">


            <div className="stat-card">

              <h3>
                Total Audits
              </h3>

              <h1>
                {audits.length}
              </h1>

            </div>



            <div className="stat-card">

              <h3>
                Completed
              </h3>

              <h1 style={{color:"#10b981"}}>

                {
                  audits.filter(
                    (a)=>
                    a.status==="Completed"
                  ).length
                }

              </h1>

            </div>




            <div className="stat-card">

              <h3>
                In Progress
              </h3>

              <h1 style={{color:"#2563eb"}}>

                {
                  audits.filter(
                    (a)=>
                    a.status==="In Progress"
                  ).length
                }

              </h1>

            </div>





            <div className="stat-card">

              <h3>
                Planned
              </h3>

              <h1 style={{color:"#f59e0b"}}>

                {
                  audits.filter(
                    (a)=>
                    a.status==="Planned"
                  ).length
                }

              </h1>

            </div>


          </div>





          <div className="evidence-toolbar">


            <input

              type="text"

              className="evidence-search"

              placeholder="Search audits..."

              value={search}

              onChange={
                (e)=>
                setSearch(e.target.value)
              }

            />




            <button

              className="upload-btn"

              onClick={
                ()=>setShowModal(true)
              }

            >

              + Create Audit

            </button>



          </div>





          <table className="evidence-table">


            <thead>

              <tr>

                <th>ID</th>

                <th>Audit Name</th>

                <th>Framework</th>

                <th>Auditor</th>

                <th>Due Date</th>

                <th>Status</th>

                <th>Progress</th>


              </tr>

            </thead>





            <tbody>


              {

                filteredAudits.map(

                  (audit)=>(


                    <tr key={audit._id}>


                      <td>
                        {audit._id}
                      </td>


                      <td>
                        {audit.name}
                      </td>


                      <td>
                        {audit.framework}
                      </td>


                      <td>
                        {audit.auditor}
                      </td>


                      <td>
                        {
                          new Date(
                            audit.dueDate
                          ).toLocaleDateString()
                        }
                      </td>


                      <td>
                        {audit.status}
                      </td>


                      <td>
                        {audit.progress}%
                      </td>


                    </tr>


                  )

                )

              }


            </tbody>


          </table>





          <CreateAuditModal

            isOpen={showModal}

            onClose={
              ()=>setShowModal(false)
            }

            onSave={handleSaveAudit}

          />



        </main>


      </div>


    </div>

  );

}


export default Audits;