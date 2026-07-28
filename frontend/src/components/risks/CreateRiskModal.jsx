import { useState } from "react";
import axios from "axios";


function CreateRiskModal({ isOpen, onClose, onSave }) {


  const [formData, setFormData] = useState({

    riskName: "",
    description: "",
    category: "",
    impact: "Medium",
    likelihood: "Possible",
    riskScore: 0,
    owner: "Admin",
    status: "Open",
    mitigationPlan: ""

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

        "http://localhost:5000/api/risks",

        formData

      );



      onSave(response.data);



      setFormData({

        riskName: "",
        description: "",
        category: "",
        impact: "Medium",
        likelihood: "Possible",
        riskScore: 0,
        owner: "Admin",
        status: "Open",
        mitigationPlan: ""

      });



      onClose();



    } catch(error) {


      console.log(
        "Risk creation error:",
        error.message
      );


    }


  };






  return (

    <div className="modal-overlay">


      <div className="modal-box">


        <h2>
          Create New Risk
        </h2>




        <form onSubmit={handleSubmit}>


          <input

            name="riskName"

            placeholder="Risk Name"

            value={formData.riskName}

            onChange={handleChange}

            required

          />



          <textarea

            name="description"

            placeholder="Description"

            value={formData.description}

            onChange={handleChange}

            required

          />



          <input

            name="category"

            placeholder="Category"

            value={formData.category}

            onChange={handleChange}

          />





          <select

            name="impact"

            value={formData.impact}

            onChange={handleChange}

          >

            <option>
              Low
            </option>

            <option>
              Medium
            </option>

            <option>
              High
            </option>

            <option>
              Critical
            </option>


          </select>






          <select

            name="likelihood"

            value={formData.likelihood}

            onChange={handleChange}

          >

            <option>
              Rare
            </option>

            <option>
              Possible
            </option>

            <option>
              Likely
            </option>

            <option>
              Almost Certain
            </option>


          </select>






          <input

            type="number"

            name="riskScore"

            placeholder="Risk Score"

            value={formData.riskScore}

            onChange={handleChange}

          />





          <input

            name="owner"

            placeholder="Owner"

            value={formData.owner}

            onChange={handleChange}

          />






          <textarea

            name="mitigationPlan"

            placeholder="Mitigation Plan"

            value={formData.mitigationPlan}

            onChange={handleChange}

          />






          <div>

            <button type="submit">

              Save Risk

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


export default CreateRiskModal;