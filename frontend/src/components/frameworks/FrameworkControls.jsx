import { useEffect, useState } from "react";
import axios from "axios";

import CreateControlModal from "../controls/CreateControlModal";



function FrameworkControls({ frameworkId }) {


    const [controls,setControls] = useState([]);

    const [loading,setLoading] = useState(false);

    const [showModal,setShowModal] = useState(false);







    const fetchControls = async()=>{


        if(!frameworkId){

            return;

        }



        try{


            setLoading(true);



            const response = await axios.get(

                `http://localhost:5000/api/controls/framework/${frameworkId}`

            );



            setControls(

                response.data

            );



        }catch(error){


            console.log(

                "Control mapping fetch error:",

                error.message

            );


        }finally{


            setLoading(false);


        }


    };







    useEffect(()=>{


        fetchControls();


    },[frameworkId]);







    const handleSaveControl = ()=>{


        fetchControls();


    };








    if(!frameworkId){


        return null;


    }








    return(



        <div className="stat-card">





            <h3>

                Framework Controls

            </h3>







            <button

                className="upload-btn"

                onClick={()=>setShowModal(true)}

            >

                + Add Control

            </button>








            {

                loading &&

                <p>

                    Loading controls...

                </p>

            }









            <table className="evidence-table">



                <thead>


                    <tr>


                        <th>

                            Control ID

                        </th>


                        <th>

                            Control Name

                        </th>


                        <th>

                            Status

                        </th>


                        <th>

                            Score

                        </th>



                    </tr>


                </thead>







                <tbody>



                {


                    controls.length === 0 ?



                    (

                        <tr>

                            <td

                                colSpan="4"

                                style={{

                                    textAlign:"center"

                                }}

                            >

                                No controls mapped

                            </td>

                        </tr>


                    )



                    :



                    controls.map(


                        (control)=>(



                            <tr key={control._id}>



                                <td>

                                    {control.controlId}

                                </td>





                                <td>

                                    {control.controlName}

                                </td>





                                <td>

                                    {control.status}

                                </td>





                                <td>

                                    {control.complianceScore}%

                                </td>





                            </tr>



                        )


                    )


                }



                </tbody>



            </table>









            <CreateControlModal


                isOpen={showModal}


                onClose={()=>setShowModal(false)}


                onSave={handleSaveControl}


                frameworkId={frameworkId}


            />






        </div>


    );


}



export default FrameworkControls;