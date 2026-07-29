import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import CreateControlModal from "../components/controls/CreateControlModal";
import EditControlModal from "../components/controls/EditControlModal";


function Controls() {


  const [controls, setControls] = useState([]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [selectedControl, setSelectedControl] = useState(null);






  const fetchControls = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/controls"
      );


      setControls(response.data);


    } catch(error) {

      console.log(
        "Control fetch error:",
        error.message
      );

    }

  };







  useEffect(() => {

    fetchControls();

  }, []);







  const handleSaveControl = (newControl) => {


    setControls((prev)=>[

      ...prev,

      newControl

    ]);


  };







  const handleUpdateControl = (updatedControl) => {


    setControls((prev)=>

      prev.map((control)=>

        control._id === updatedControl._id

        ? updatedControl

        : control

      )

    );


  };







  const handleDeleteControl = async (id) => {


    const confirmDelete = window.confirm(

      "Are you sure you want to delete this control?"

    );



    if(!confirmDelete){

      return;

    }





    try {


      await axios.delete(

        `http://localhost:5000/api/controls/${id}`

      );



      setControls((prev)=>

        prev.filter(

          (control)=>

            control._id !== id

        )

      );



    } catch(error) {


      console.log(

        "Delete control error:",

        error.message

      );


    }


  };







  const openEditModal = (control) => {


    setSelectedControl(control);

    setShowEditModal(true);


  };








  const filteredControls = controls.filter(

    (control)=>

      control.controlId
      ?.toLowerCase()
      .includes(search.toLowerCase())

      ||

      control.controlName
      ?.toLowerCase()
      .includes(search.toLowerCase())

      ||

      control.framework
      ?.toLowerCase()
      .includes(search.toLowerCase())


  );







  const implementedControls = controls.filter(

    (control)=>

      control.status === "Implemented"

  ).length;







  const pendingControls = controls.filter(

    (control)=>

      control.status === "Not Started"

  ).length;







  return (


    <div className="dashboard-layout">


      <Sidebar />



      <div className="dashboard-main">


        <Topbar />



        <main className="dashboard-home">


          <h2>
            Control Management
          </h2>





          <div className="stats-grid">


            <div className="stat-card">

              <h3>
                Total Controls
              </h3>

              <h1>
                {controls.length}
              </h1>

            </div>





            <div className="stat-card">

              <h3>
                Implemented
              </h3>

              <h1 style={{color:"#10b981"}}>

                {implementedControls}

              </h1>

            </div>





            <div className="stat-card">

              <h3>
                Pending
              </h3>

              <h1 style={{color:"#f59e0b"}}>

                {pendingControls}

              </h1>

            </div>


          </div>








          <div className="evidence-toolbar">


            <input

              type="text"

              className="evidence-search"

              placeholder="Search controls..."

              value={search}

              onChange={(e)=>
                setSearch(e.target.value)
              }

            />




            <button

              className="create-btn"

              onClick={()=>

                setShowModal(true)

              }

            >

              + Create Control

            </button>



          </div>








          <table className="evidence-table">


            <thead>


              <tr>

                <th>
                  Control ID
                </th>

                <th>
                  Framework
                </th>

                <th>
                  Control Name
                </th>

                <th>
                  Category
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

              filteredControls.length === 0 ? (


                <tr>

                  <td

                    colSpan="7"

                    style={{

                      textAlign:"center",

                      padding:"25px"

                    }}

                  >

                    No controls found.

                  </td>


                </tr>



              ) : (



                filteredControls.map((control)=>(


                  <tr key={control._id}>


                    <td>
                      {control.controlId}
                    </td>



                    <td>
                      {control.framework}
                    </td>



                    <td>
                      {control.controlName}
                    </td>



                    <td>
                      {control.category}
                    </td>



                    <td>
                      {control.owner}
                    </td>



                    <td>


                      <span

                        className={

                          `status ${
                            
                            control.status
                            .toLowerCase()
                            .replace(" ","-")

                          }`

                        }

                      >

                        {control.status}

                      </span>


                    </td>





                    <td>


                      <button

                        className="control-edit-btn"

                        onClick={() =>

                          openEditModal(control)

                        }

                      >

                        ✏ Edit

                      </button>





                      <button

                        className="control-delete-btn"

                        onClick={() =>

                          handleDeleteControl(control._id)

                        }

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









          <CreateControlModal

            isOpen={showModal}

            onClose={() =>

              setShowModal(false)

            }

            onSave={handleSaveControl}

          />








          <EditControlModal

            isOpen={showEditModal}

            onClose={() =>

              setShowEditModal(false)

            }

            control={selectedControl}

            onUpdate={handleUpdateControl}

          />






        </main>


      </div>


    </div>


  );


}


export default Controls;