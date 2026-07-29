import { useRef, useState, useEffect } from "react";
import axios from "axios";


function FileUpload({ onUpload }) {


  const fileInputRef = useRef(null);



  const [audits, setAudits] = useState([]);

  const [controls, setControls] = useState([]);



  const [selectedAudit, setSelectedAudit] = useState("");

  const [selectedControl, setSelectedControl] = useState("");



  const [selectedFiles, setSelectedFiles] = useState([]);








  // Load audits and controls

  useEffect(() => {


    const fetchData = async () => {


      try {


        const auditResponse = await axios.get(

          "http://localhost:5000/api/audits"

        );


        setAudits(

          auditResponse.data

        );





        const controlResponse = await axios.get(

          "http://localhost:5000/api/controls"

        );



        console.log(

          "Controls loaded:",

          controlResponse.data

        );



        setControls(

          controlResponse.data

        );




      } catch(error) {



        console.log(

          "Data loading error:",

          error.message

        );


      }


    };



    fetchData();



  }, []);









  const handleClick = () => {


    fileInputRef.current.click();


  };









  const handleFileChange = (event) => {


    const files = Array.from(

      event.target.files

    );



    setSelectedFiles(files);



  };









  const handleUploadClick = () => {



    if(!selectedAudit){


      alert(

        "Please select an audit"

      );


      return;


    }




    if(!selectedControl){


      alert(

        "Please select a control"

      );


      return;


    }




    if(selectedFiles.length === 0){


      alert(

        "Please select files"

      );


      return;


    }







    onUpload(

      selectedFiles,

      selectedAudit,

      selectedControl

    );







    setSelectedAudit("");

    setSelectedControl("");

    setSelectedFiles([]);



  };









  return (



    <div className="upload-area">






      <h3>

        📤 Upload Audit Evidence

      </h3>





      <p>

        Link evidence with Audit and Control

        <br />

        PDF, DOCX, XLSX, PNG, JPG

      </p>









      {/* Audit Dropdown */}



      <select


        value={selectedAudit}


        onChange={(e)=>

          setSelectedAudit(e.target.value)

        }



        style={{

          padding:"10px",

          marginBottom:"15px",

          width:"80%",

          borderRadius:"8px"

        }}



      >



        <option value="">

          Select Audit

        </option>




        {

          audits.map((audit)=>(


            <option

              key={audit._id}

              value={audit._id}

            >

              {audit.name}

            </option>



          ))

        }



      </select>









      {/* Control Dropdown */}



      <select


        value={selectedControl}


        onChange={(e)=>

          setSelectedControl(e.target.value)

        }



        style={{


          padding:"10px",


          marginBottom:"15px",


          width:"80%",


          borderRadius:"8px"


        }}



      >



        <option value="">

          Select Control

        </option>






        {

          controls.map((control)=>(


            <option

              key={control._id}

              value={control._id}

            >

              {control.controlId}

              {" - "}

              {control.controlName}


            </option>



          ))

        }



      </select>









      <br />







      <button


        className="upload-btn"


        onClick={handleClick}


      >

        Choose Files

      </button>







      <input


        ref={fileInputRef}


        type="file"


        hidden


        multiple


        onChange={handleFileChange}


      />







      {

        selectedFiles.length > 0 &&


        (

          <p>

            {selectedFiles.length} file(s) selected

          </p>

        )

      }









      <button


        className="upload-btn"


        onClick={handleUploadClick}



        style={{

          marginTop:"10px"

        }}



      >

        Upload Evidence

      </button>







    </div>



  );



}



export default FileUpload;