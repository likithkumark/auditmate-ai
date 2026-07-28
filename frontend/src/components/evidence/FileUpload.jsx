import { useRef, useState, useEffect } from "react";
import axios from "axios";


function FileUpload({ onUpload }) {

  const fileInputRef = useRef(null);


  const [audits, setAudits] = useState([]);

  const [selectedAudit, setSelectedAudit] = useState("");

  const [selectedFiles, setSelectedFiles] = useState([]);



  // Fetch audits
  useEffect(() => {

    const fetchAudits = async () => {

      try {

        const response = await axios.get(
          "http://localhost:5000/api/audits"
        );

        setAudits(response.data);


      } catch (error) {

        console.log(
          "Audit fetch error:",
          error.message
        );

      }

    };


    fetchAudits();

  }, []);





  const handleClick = () => {

    fileInputRef.current.click();

  };





  const handleFileChange = (event) => {

    const files = Array.from(
      event.target.files
    );


    if(files.length > 0){

      setSelectedFiles(files);

    }

  };





  const handleUploadClick = () => {


    if(!selectedAudit){

      alert("Please select an audit first");

      return;

    }


    if(selectedFiles.length === 0){

      alert("Please select files");

      return;

    }



    onUpload(
      selectedFiles,
      selectedAudit
    );



    setSelectedFiles([]);

    setSelectedAudit("");

  };





  return (

    <div className="upload-area">


      <h3>
        📤 Upload Audit Evidence
      </h3>



      <p>
        Select audit and upload evidence
        <br />
        PDF, DOCX, XLSX, PNG, JPG
      </p>





      <select

        value={selectedAudit}

        onChange={
          (e)=>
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
          audits.map(

            (audit)=>(

              <option

                key={audit._id}

                value={audit._id}

              >

                {audit.name}

              </option>

            )

          )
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
        selectedFiles.length > 0 && (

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