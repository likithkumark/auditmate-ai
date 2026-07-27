import { useRef, useState } from "react";


function FileUpload({ onUpload }) {

  const fileInputRef = useRef(null);

  const [selectedFiles, setSelectedFiles] = useState([]);



  const handleClick = () => {

    fileInputRef.current.click();

  };



  const handleFileChange = (event) => {

    const files = Array.from(event.target.files);


    if (files.length > 0) {

      setSelectedFiles(files);

      onUpload(files);


      // reset input
      event.target.value = "";

    }

  };



  return (

    <div className="upload-area">


      <h3>
        📤 Upload Audit Evidence
      </h3>


      <p>
        Drag & Drop or click below to upload
        <br />
        PDF, DOCX, XLSX, PNG, JPG
      </p>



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

          <p style={{marginTop:"15px"}}>

            {selectedFiles.length} file(s) selected

          </p>

        )
      }



    </div>

  );

}


export default FileUpload;