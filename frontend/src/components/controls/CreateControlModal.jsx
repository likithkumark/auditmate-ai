import { useState } from "react";
import axios from "axios";


function CreateControlModal({

    isOpen,
    onClose,
    onSave,
    frameworkId

}) {


    const [formData,setFormData] = useState({

        controlId:"",
        controlName:"",
        requirement:"",
        category:"General",
        owner:"Admin",
        status:"Not Started",
        riskLevel:"Medium",
        notes:""

    });







    const handleChange = (e)=>{


        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });


    };







    const handleSubmit = async(e)=>{


        e.preventDefault();


        try{


            const response = await axios.post(

                "http://localhost:5000/api/controls",

                {

                    ...formData,

                    frameworkId:frameworkId

                }

            );



            onSave(response.data);



            onClose();



        }catch(error){


            console.log(

                "Control save error:",

                error.message

            );


        }


    };







    if(!isOpen){

        return null;

    }







    return(


        <div className="modal-overlay">


            <div className="modal-box">


                <h2>

                    Create Control

                </h2>





                <form onSubmit={handleSubmit}>



                    <input

                        name="controlId"

                        placeholder="Control ID (Example A.5.1)"

                        value={formData.controlId}

                        onChange={handleChange}

                        required

                    />





                    <input

                        name="controlName"

                        placeholder="Control Name"

                        value={formData.controlName}

                        onChange={handleChange}

                        required

                    />





                    <textarea

                        name="requirement"

                        placeholder="Control Requirement"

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







                    <select

                        name="riskLevel"

                        value={formData.riskLevel}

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







                    <textarea

                        name="notes"

                        placeholder="Notes"

                        value={formData.notes}

                        onChange={handleChange}

                    />








                    <button type="submit">

                        Save Control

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



export default CreateControlModal;