import { useState, useEffect } from "react";
import axios from "axios";


function EditControlModal({ isOpen, onClose, control, onUpdate }) {


  const [formData, setFormData] = useState({

    controlId: "",
    framework: "",
    controlName: "",
    requirement: "",
    category: "",
    owner: "",
    status: "",
    notes: ""

  });





  useEffect(() => {

    if(control){

      setFormData({

        controlId: control.controlId || "",
        framework: control.framework || "",
        controlName: control.controlName || "",
        requirement: control.requirement || "",
        category: control.category || "",
        owner: control.owner || "",
        status: control.status || "",
        notes: control.notes || ""

      });

    }

  }, [control]);






  if(!isOpen){

    return null;

  }






  const handleChange = (e)=>{

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };







  const handleSubmit = async(e)=>{

    e.preventDefault();


    try{


      const response = await axios.put(

        `http://localhost:5000/api/controls/${control._id}`,

        formData

      );



      onUpdate(response.data);



      onClose();



    }catch(error){


      console.log(

        "Update control error:",
        error.message

      );


    }


  };







  return (

    <div className="modal-overlay">


      <div className="modal-box">


        <h2>
          Edit Control
        </h2>




        <form onSubmit={handleSubmit}>


          <input

            name="controlId"

            value={formData.controlId}

            onChange={handleChange}

            disabled

          />



          <input

            name="controlName"

            value={formData.controlName}

            onChange={handleChange}

          />



          <textarea

            name="requirement"

            value={formData.requirement}

            onChange={handleChange}

          />



          <input

            name="category"

            value={formData.category}

            onChange={handleChange}

          />



          <input

            name="owner"

            value={formData.owner}

            onChange={handleChange}

          />




          <select

            name="status"

            value={formData.status}

            onChange={handleChange}

          >

            <option>
              Not Started
            </option>

            <option>
              In Progress
            </option>

            <option>
              Implemented
            </option>

            <option>
              Failed
            </option>


          </select>





          <textarea

            name="notes"

            value={formData.notes}

            onChange={handleChange}

          />





          <button type="submit">

            Update Control

          </button>



          <button

            type="button"

            onClick={onClose}

          >

            Cancel

          </button>



        </form>



      </div>


    </div>

  );


}


export default EditControlModal;