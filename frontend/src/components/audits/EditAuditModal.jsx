import { useEffect, useState } from "react";
import axios from "axios";


function EditAuditModal({

    isOpen,
    onClose,
    audit,
    onUpdate

}) {


    const [formData, setFormData] = useState({

        name:"",
        framework:"",
        auditor:"",
        dueDate:"",
        status:"Planned"

    });





    useEffect(()=>{


        if(audit){


            setFormData({

                name:audit.name || "",

                framework:audit.framework || "",

                auditor:audit.auditor || "",

                dueDate:audit.dueDate
                ? audit.dueDate.substring(0,10)
                : "",

                status:audit.status || "Planned"

            });


        }


    },[audit]);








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

                `http://localhost:5000/api/audits/${audit._id}`,

                formData

            );


            onUpdate(response.data);


            onClose();



        }catch(error){


            console.log(

                "Update audit error:",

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
                    Edit Audit
                </h2>



                <form onSubmit={handleSubmit}>



                    <input

                    name="name"

                    value={formData.name}

                    onChange={handleChange}

                    placeholder="Audit Name"

                    />




                    <input

                    name="framework"

                    value={formData.framework}

                    onChange={handleChange}

                    placeholder="Framework"

                    />





                    <input

                    name="auditor"

                    value={formData.auditor}

                    onChange={handleChange}

                    placeholder="Auditor"

                    />





                    <input

                    type="date"

                    name="dueDate"

                    value={formData.dueDate}

                    onChange={handleChange}

                    />






                    <select

                    name="status"

                    value={formData.status}

                    onChange={handleChange}

                    >

                        <option>
                            Planned
                        </option>

                        <option>
                            In Progress
                        </option>

                        <option>
                            Completed
                        </option>


                    </select>





                    <button type="submit">

                        Update Audit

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


export default EditAuditModal;