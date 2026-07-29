import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import CreateFrameworkModal from "../components/frameworks/CreateFrameworkModal";
import FrameworkControls from "../components/frameworks/FrameworkControls";



function Frameworks(){


    const [frameworks,setFrameworks] = useState([]);

    const [loading,setLoading] = useState(false);

    const [showModal,setShowModal] = useState(false);

    const [selectedFramework,setSelectedFramework] = useState(null);





    const fetchFrameworks = async()=>{


        try{


            setLoading(true);



            const response = await axios.get(

                "http://localhost:5000/api/frameworks"

            );



            setFrameworks(response.data);



        }catch(error){


            console.log(

                "Framework fetch error:",

                error.message

            );


        }finally{


            setLoading(false);


        }


    };







    useEffect(()=>{


        fetchFrameworks();


    },[]);







    const handleSaveFramework = ()=>{


        fetchFrameworks();


    };








    const totalFrameworks = frameworks.length;







    const totalControls = frameworks.reduce(

        (sum,framework)=>

            sum + Number(framework.totalControls || 0),

        0

    );







    const implementedControls = frameworks.reduce(

        (sum,framework)=>

            sum + Number(framework.implementedControls || 0),

        0

    );







    const controlGaps =

        totalControls - implementedControls;







    const complianceScore = totalControls > 0

        ?

        Math.round(

            (implementedControls / totalControls) * 100

        )

        :

        0;








    return(



        <div className="dashboard-layout">



            <Sidebar />





            <div className="dashboard-main">



                <Topbar />







                <main className="dashboard-home">






                    <h2>

                        Compliance Frameworks

                    </h2>







                    <button

                        className="upload-btn"

                        onClick={()=>setShowModal(true)}

                    >

                        + Create Framework

                    </button>







                    <p>

                        Manage security standards and compliance mappings

                    </p>









                    {

                        loading &&

                        <p>

                            Loading frameworks...

                        </p>

                    }









                    <div className="stats-grid">





                        <div className="stat-card">


                            <h3>

                                Total Frameworks

                            </h3>


                            <h1>

                                {totalFrameworks}

                            </h1>


                        </div>








                        <div className="stat-card">


                            <h3>

                                Total Controls

                            </h3>


                            <h1>

                                {totalControls}

                            </h1>


                        </div>








                        <div className="stat-card">


                            <h3>

                                Implemented

                            </h3>


                            <h1 style={{

                                color:"#10b981"

                            }}>

                                {implementedControls}

                            </h1>


                        </div>








                        <div className="stat-card">


                            <h3>

                                Control Gaps

                            </h3>


                            <h1 style={{

                                color:"#ef4444"

                            }}>

                                {controlGaps}

                            </h1>


                        </div>





                    </div>









                    <div className="stat-card">


                        <h3>

                            Overall Compliance Score

                        </h3>



                        <h1 style={{

                            color:"#2563eb"

                        }}>

                            {complianceScore}%

                        </h1>


                    </div>









                    <table className="evidence-table">



                        <thead>


                            <tr>


                                <th>
                                    Framework
                                </th>


                                <th>
                                    Version
                                </th>


                                <th>
                                    Controls
                                </th>


                                <th>
                                    Compliance
                                </th>


                                <th>
                                    Status
                                </th>


                                <th>
                                    Action
                                </th>


                            </tr>


                        </thead>








                        <tbody>



                        {

                            frameworks.length === 0 ?



                            (

                                <tr>


                                    <td

                                        colSpan="6"

                                        style={{

                                            textAlign:"center",

                                            padding:"20px"

                                        }}

                                    >

                                        No frameworks found

                                    </td>


                                </tr>


                            )



                            :



                            frameworks.map(

                                (framework)=>(


                                    <tr key={framework._id}>


                                        <td>

                                            {framework.name}

                                        </td>




                                        <td>

                                            {framework.version || "N/A"}

                                        </td>




                                        <td>

                                            {framework.totalControls || 0}

                                        </td>




                                        <td>

                                            {framework.complianceScore || 0}%

                                        </td>




                                        <td>

                                            {framework.status || "Active"}

                                        </td>




                                        <td>


                                            <button

                                                className="upload-btn"

                                                onClick={()=>setSelectedFramework(framework._id)}

                                            >

                                                View Controls

                                            </button>


                                        </td>



                                    </tr>


                                )

                            )


                        }



                        </tbody>





                    </table>









                    {

                        selectedFramework &&


                        <div className="framework-controls-container">


                            <FrameworkControls

                                frameworkId={selectedFramework}

                            />


                        </div>


                    }









                    <CreateFrameworkModal


                        isOpen={showModal}


                        onClose={()=>setShowModal(false)}


                        onSave={handleSaveFramework}


                    />







                </main>






            </div>






        </div>



    );


}



export default Frameworks;