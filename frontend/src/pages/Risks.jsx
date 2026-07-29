import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import CreateRiskModal from "../components/risks/CreateRiskModal";
import EditRiskModal from "../components/risks/EditRiskModal";


function Risks() {


  const [risks, setRisks] = useState([]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [selectedRisk, setSelectedRisk] = useState(null);







  // Fetch Risks

  const fetchRisks = async () => {


    try {


      const response = await axios.get(

        "http://localhost:5000/api/risks"

      );


      setRisks(response.data);



    } catch(error) {


      console.log(

        "Risk fetch error:",

        error.message

      );


    }


  };








  useEffect(()=>{


    fetchRisks();


  }, []);









  // Refresh after create

  const handleSaveRisk = () => {


    fetchRisks();


  };









  // Open edit modal

  const handleEditRisk = (risk) => {


    setSelectedRisk(risk);

    setShowEditModal(true);


  };









  // Update risk in table

  const handleUpdateRisk = (updatedRisk) => {


    setRisks((prev)=>

      prev.map((risk)=>

        risk._id === updatedRisk._id

        ? updatedRisk

        : risk

      )

    );


  };









  // Delete Risk

  const handleDeleteRisk = async (id) => {


    const confirmDelete = window.confirm(

      "Are you sure you want to delete this risk?"

    );


    if(!confirmDelete){

      return;

    }





    try {


      await axios.delete(

        `http://localhost:5000/api/risks/${id}`

      );



      fetchRisks();



    } catch(error) {


      console.log(

        "Delete risk error:",

        error.message

      );


    }


  };









  const filteredRisks = risks.filter(

    (risk)=>

      risk.riskName

      ?.toLowerCase()

      .includes(search.toLowerCase())


      ||

      risk.category

      ?.toLowerCase()

      .includes(search.toLowerCase())


      ||

      risk.owner

      ?.toLowerCase()

      .includes(search.toLowerCase())


  );









  const highRisks = risks.filter(

    (risk)=>

      risk.impact === "High" ||

      risk.impact === "Critical"

  ).length;





  const openRisks = risks.filter(

    (risk)=>

      risk.status === "Open"

  ).length;





  const mitigatedRisks = risks.filter(

    (risk)=>

      risk.status === "Mitigated"

  ).length;









  return (


    <div className="dashboard-layout">


      <Sidebar />



      <div className="dashboard-main">


        <Topbar />



        <main className="dashboard-home">



          <h2>
            Risk Management
          </h2>









          <div className="stats-grid">



            <div className="stat-card">

              <h3>
                Total Risks
              </h3>

              <h1>
                {risks.length}
              </h1>

            </div>






            <div className="stat-card">

              <h3>
                High Risks
              </h3>

              <h1 style={{
                color:"#ef4444"
              }}>

                {highRisks}

              </h1>

            </div>






            <div className="stat-card">

              <h3>
                Open Risks
              </h3>

              <h1 style={{
                color:"#f59e0b"
              }}>

                {openRisks}

              </h1>

            </div>






            <div className="stat-card">

              <h3>
                Mitigated
              </h3>

              <h1 style={{
                color:"#10b981"
              }}>

                {mitigatedRisks}

              </h1>

            </div>



          </div>









          <div className="evidence-toolbar">



            <input

              type="text"

              className="evidence-search"

              placeholder="Search risks..."

              value={search}

              onChange={(e)=>

                setSearch(e.target.value)

              }

            />






            <button

              className="upload-btn"

              onClick={()=>setShowModal(true)}

            >

              + Create Risk

            </button>



          </div>









          <table className="evidence-table">


            <thead>


              <tr>


                <th>
                  Risk Name
                </th>


                <th>
                  Category
                </th>


                <th>
                  Impact
                </th>


                <th>
                  Likelihood
                </th>


                <th>
                  Score
                </th>


                <th>
                  Owner
                </th>


                <th>
                  Status
                </th>


                <th>
                  Actions
                </th>


              </tr>


            </thead>









            <tbody>


            {


              filteredRisks.length === 0 ?


              (

                <tr>

                  <td

                    colSpan="8"

                    style={{

                      textAlign:"center",

                      padding:"25px"

                    }}

                  >

                    No risks found.

                  </td>

                </tr>


              )


              :


              (


                filteredRisks.map((risk)=>(


                  <tr key={risk._id}>


                    <td>
                      {risk.riskName}
                    </td>



                    <td>
                      {risk.category}
                    </td>



                    <td>

                      <span

                        className={`status ${risk.impact.toLowerCase()}`}

                      >

                        {risk.impact}

                      </span>

                    </td>



                    <td>
                      {risk.likelihood}
                    </td>



                    <td>
                      {risk.riskScore}
                    </td>



                    <td>
                      {risk.owner}
                    </td>



                    <td>

                      <span

                        className={`status ${
                          risk.status
                          .toLowerCase()
                          .replace(" ","-")
                        }`}

                      >

                        {risk.status}

                      </span>

                    </td>





                    <td>


                      <button

                        className="control-edit-btn"

                        onClick={()=>handleEditRisk(risk)}

                      >

                        ✏ Edit

                      </button>





                      <button

                        className="control-delete-btn"

                        onClick={()=>handleDeleteRisk(risk._id)}

                      >

                        🗑 Delete

                      </button>



                    </td>



                  </tr>


                ))

              )


            }


            </tbody>


          </table>









          <CreateRiskModal

            isOpen={showModal}

            onClose={()=>setShowModal(false)}

            onSave={handleSaveRisk}

          />







          <EditRiskModal

            isOpen={showEditModal}

            onClose={()=>setShowEditModal(false)}

            risk={selectedRisk}

            onUpdate={handleUpdateRisk}

          />






        </main>


      </div>


    </div>


  );


}



export default Risks;