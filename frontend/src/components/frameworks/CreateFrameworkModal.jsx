import { useState } from "react";
import axios from "axios";


function CreateFrameworkModal({

    isOpen,
    onClose,
    onSave

}) {


    const [formData,setFormData] = useState({

        name:"",
        description:"",
        version:"",
        totalControls:0,
        implementedControls:0,
        complianceScore:0,
        status:"Active"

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

                "http://localhost:5000/api/frameworks",

                {

                    ...formData,

                    totalControls:Number(
                        formData.totalControls
                    ),

                    implementedControls:Number(
                        formData.implementedControls
                    ),

                    complianceScore:Number(
                        formData.complianceScore
                    )

                }

            );



            onSave(response.data);


            onClose();



        }catch(error){


            console.log(

                "Framework save error:",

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

                    Create Framework

                </h2>





                <form onSubmit={handleSubmit}>



                    <input

                        name="name"

                        placeholder="Framework Name"

                        value={formData.name}

                        onChange={handleChange}

                        required

                    />




                    <input

                        name="version"

                        placeholder="Version"

                        value={formData.version}

                        onChange={handleChange}

                    />




                    <textarea

                        name="description"

                        placeholder="Description"

                        value={formData.description}

                        onChange={handleChange}

                    />




                    <input

                        type="number"

                        name="totalControls"

                        placeholder="Total Controls"

                        value={formData.totalControls}

                        onChange={handleChange}

                    />




                    <input

                        type="number"

                        name="implementedControls"

                        placeholder="Implemented Controls"

                        value={formData.implementedControls}

                        onChange={handleChange}

                    />




                    <input

                        type="number"

                        name="complianceScore"

                        placeholder="Compliance Score %"

                        value={formData.complianceScore}

                        onChange={handleChange}

                    />





                    <select

                        name="status"

                        value={formData.status}

                        onChange={handleChange}

                    >

                        <option>
                            Active
                        </option>


                        <option>
                            Inactive
                        </option>


                    </select>






                    <button type="submit">

                        Save Framework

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


export default CreateFrameworkModal;