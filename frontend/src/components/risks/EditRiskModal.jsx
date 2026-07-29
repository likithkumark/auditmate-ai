import { useState, useEffect } from "react";
import axios from "axios";


function EditRiskModal({

    isOpen,
    onClose,
    risk,
    onUpdate

}) {


    const [formData, setFormData] = useState({

        riskName:"",
        description:"",
        category:"",
        impact:"Medium",
        likelihood:"Possible",
        riskScore:0,
        owner:"",
        status:"Open",
        mitigationPlan:""

    });





    useEffect(()=>{


        if(risk){


            setFormData({

                riskName:risk.riskName || "",

                description:risk.description || "",

                category:risk.category || "",

                impact:risk.impact || "Medium",

                likelihood:risk.likelihood || "Possible",

                riskScore:risk.riskScore || 0,

                owner:risk.owner || "",

                status:risk.status || "Open",

                mitigationPlan:risk.mitigationPlan || ""

            });


        }


    },[risk]);







    const handleChange=(e)=>{


        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });


    };







    const handleSubmit=async(e)=>{


        e.preventDefault();


        try{


            const response = await axios.put(

                `http://localhost:5000/api/risks/${risk._id}`,

                formData

            );


            onUpdate(response.data);


            onClose();



        }catch(error){


            console.log(

                "Update risk error:",

                error.message

            );


        }


    };






    if(!isOpen){

        return null;

    }







    return (

        <div className="modal-overlay">


            <div className="modal-box">


                <h2>
                    Edit Risk
                </h2>



                <form onSubmit={handleSubmit}>



                    <input

                    name="riskName"

                    value={formData.riskName}

                    onChange={handleChange}

                    placeholder="Risk Name"

                    />




                    <textarea

                    name="description"

                    value={formData.description}

                    onChange={handleChange}

                    placeholder="Description"

                    />





                    <select

                    name="impact"

                    value={formData.impact}

                    onChange={handleChange}

                    >

                    <option>Low</option>

                    <option>Medium</option>

                    <option>High</option>

                    <option>Critical</option>

                    </select>





                    <select

                    name="status"

                    value={formData.status}

                    onChange={handleChange}

                    >

                    <option>Open</option>

                    <option>In Progress</option>

                    <option>Mitigated</option>

                    <option>Closed</option>

                    </select>





                    <textarea

                    name="mitigationPlan"

                    value={formData.mitigationPlan}

                    onChange={handleChange}

                    placeholder="Mitigation Plan"

                    />





                    <button type="submit">

                        Update Risk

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


export default EditRiskModal;