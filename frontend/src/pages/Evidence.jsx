import { useState, useEffect } from "react";
import axios from "axios";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import FileUpload from "../components/evidence/FileUpload";


function Evidence() {

  const [files, setFiles] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");



  // Fetch evidence
  const fetchEvidence = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/evidence"
      );


      console.log(
        "Evidence:",
        response.data
      );


      setFiles(response.data);


    } catch(error) {

      console.log(
        "Fetch error:",
        error.message
      );

    }

  };




  useEffect(() => {

    fetchEvidence();

  }, []);






  // Upload evidence with auditId
  const handleUpload = async (
    uploadedFiles,
    auditId
  ) => {


    console.log(
      "Selected files:",
      uploadedFiles
    );


    console.log(
      "Selected Audit:",
      auditId
    );



    try {


      setLoading(true);

      setMessage("");



      for(const file of uploadedFiles) {



        const evidenceData = {


          auditId: auditId,


          fileName: file.name,


          fileType:
            file.type || "Unknown",


          uploadedBy:
            "Admin",


          category:
            "Uploaded",


          status:
            "Pending"


        };



        console.log(
          "Sending:",
          evidenceData
        );



        const response = await axios.post(

          "http://localhost:5000/api/evidence",

          evidenceData

        );



        console.log(
          "Saved:",
          response.data
        );


      }




      setMessage(
        "Evidence uploaded successfully"
      );



      await fetchEvidence();




    } catch(error) {



      console.log(

        "Upload error:",

        error.response?.data ||
        error.message

      );



      setMessage(
        "Upload failed"
      );



    } finally {


      setLoading(false);


    }


  };







  const totalFiles = files.length;



  const verifiedFiles = files.filter(

    (file)=>
      file.status === "Verified"

  ).length;




  const pendingFiles = files.filter(

    (file)=>
      file.status === "Pending"

  ).length;




  const rejectedFiles = files.filter(

    (file)=>
      file.status === "Rejected"

  ).length;







  const filteredFiles = files.filter(

    (file)=>

      file.fileName
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      )

      ||

      file.category
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      )

  );







  return (

    <div className="dashboard-layout">


      <Sidebar />



      <div className="dashboard-main">


        <Topbar />



        <main className="dashboard-home">


          <h2>
            Evidence Management
          </h2>





          <FileUpload

            onUpload={handleUpload}

          />





          {
            loading && (

              <p>
                Uploading evidence...
              </p>

            )
          }




          {
            message && (

              <p>
                {message}
              </p>

            )
          }







          <div className="stats-grid">



            <div className="stat-card">

              <h3>
                Total Evidence
              </h3>

              <h1>
                {totalFiles}
              </h1>

            </div>





            <div className="stat-card">

              <h3>
                Verified
              </h3>

              <h1
                style={{
                  color:"#10b981"
                }}
              >

                {verifiedFiles}

              </h1>

            </div>





            <div className="stat-card">

              <h3>
                Pending
              </h3>

              <h1
                style={{
                  color:"#f59e0b"
                }}
              >

                {pendingFiles}

              </h1>

            </div>





            <div className="stat-card">

              <h3>
                Rejected
              </h3>

              <h1
                style={{
                  color:"#ef4444"
                }}
              >

                {rejectedFiles}

              </h1>

            </div>



          </div>







          <div className="evidence-toolbar">


            <input

              type="text"

              className="evidence-search"

              placeholder="Search evidence..."

              value={search}

              onChange={
                (e)=>
                setSearch(e.target.value)
              }

            />


          </div>








          <table className="evidence-table">


            <thead>

              <tr>

                <th>ID</th>

                <th>File Name</th>

                <th>Category</th>

                <th>Status</th>

                <th>Audit</th>

              </tr>


            </thead>






            <tbody>


            {
              filteredFiles.length === 0 ? (


                <tr>

                  <td
                    colSpan="5"
                    style={{
                      textAlign:"center",
                      padding:"25px"
                    }}
                  >

                    No evidence found.

                  </td>


                </tr>



              ) : (


                filteredFiles.map(

                  (file)=>(


                    <tr key={file._id}>


                      <td>
                        {file._id}
                      </td>



                      <td>
                        {file.fileName}
                      </td>



                      <td>
                        {file.category}
                      </td>



                      <td>

                        <span
                          className={`status ${file.status.toLowerCase()}`}
                        >

                          {file.status}

                        </span>

                      </td>



                      <td>

                        {
                          file.auditId?.name ||
                          "Not Linked"
                        }

                      </td>



                    </tr>


                  )

                )


              )

            }


            </tbody>


          </table>





        </main>


      </div>


    </div>

  );

}


export default Evidence;