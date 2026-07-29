import { useState } from "react";
import axios from "axios";


function CreateControlModal({ isOpen, onClose, onSave }) {


  const [formData, setFormData] = useState({

    controlId: "",
    framework: "ISO 27001",
    controlName: "",
    requirement: "",
    category: "",
    owner: "Admin",
    status: "Not Started",
    notes: ""

  });




  if (!isOpen) {
    return null;
  }





  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };






  const handleSubmit = async (e) => {

    e.preventDefault();


    try {


      const response = await axios.post(

        "http://localhost:5000/api/controls",

        formData

      );



      onSave(response.data);



      setFormData({

        controlId: "",
        framework: "ISO 27001",
        controlName: "",
        requirement: "",
        category: "",
        owner: "Admin",
        status: "Not Started",
        notes: ""

      });



      onClose();



    } catch(error) {


      console.log(

        "Control creation error:",

        error.response?.data || error.message

      );


    }


  };






  return (

    <div className="modal-overlay">


      <div className="modal-box">


        <h2>
          Create New Control
        </h2>




        <form onSubmit={handleSubmit}>


          <input

            name="controlId"

            placeholder="Control ID"

            value={formData.controlId}

            onChange={handleChange}

            required

          />



          <select

            name="framework"

            value={formData.framework}

            onChange={handleChange}

          >

            <option>
              ISO 27001
            </option>

            <option>
              SOC 2
            </option>

            <option>
              NIST
            </option>

            <option>
              PCI DSS
            </option>

            <option>
              Other
            </option>


          </select>





          <input

            name="controlName"

            placeholder="Control Name"

            value={formData.controlName}

            onChange={handleChange}

            required

          />





          <textarea

            name="requirement"

            placeholder="Requirement"

            value={formData.requirement}

            onChange={handleChange}

            required

          />





          <input

            name="category"

            placeholder="Category"

            value={formData.category}

            onChange={handleChange}

          />





          <input

            name="owner"

            placeholder="Owner"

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

            placeholder="Notes"

            value={formData.notes}

            onChange={handleChange}

          />







          <div>

            <button type="submit">

              Save Control

            </button>



            <button

              type="button"

              onClick={onClose}

            >

              Cancel

            </button>


          </div>




        </form>


      </div>


    </div>

  );


}


export default CreateControlModal;