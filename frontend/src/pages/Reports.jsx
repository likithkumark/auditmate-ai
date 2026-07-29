import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";


function Reports(){


    const [audits,setAudits] = useState([]);

    const [risks,setRisks] = useState([]);

    const [controls,setControls] = useState([]);

    const [evidence,setEvidence] = useState([]);

    const [loading,setLoading] = useState(false);





    const fetchReports = async()=>{


        try{


            const auditsResponse = await axios.get(
                "http://localhost:5000/api/audits"
            );


            const risksResponse = await axios.get(
                "http://localhost:5000/api/risks"
            );


            const controlsResponse = await axios.get(
                "http://localhost:5000/api/controls"
            );


            const evidenceResponse = await axios.get(
                "http://localhost:5000/api/evidence"
            );



            setAudits(
                auditsResponse.data
            );


            setRisks(
                risksResponse.data
            );


            setControls(
                controlsResponse.data
            );


            setEvidence(
                evidenceResponse.data
            );



        }catch(error){


            console.log(

                "Report loading error:",

                error.message

            );


        }


    };







    useEffect(()=>{


        fetchReports();


    },[]);









    // Generate PDF Report

    const generateReport = async()=>{


        try{


            setLoading(true);



            const response = await axios.get(

                "http://localhost:5000/api/reports/generate",

                {

                    responseType:"blob"

                }

            );





            const pdfFile = new Blob(

                [

                    response.data

                ],

                {

                    type:"application/pdf"

                }

            );






            const fileURL =

                window.URL.createObjectURL(

                    pdfFile

                );






            const link =

                document.createElement("a");



            link.href = fileURL;


            link.download =

                "AuditMate_Compliance_Report.pdf";



            document.body.appendChild(link);



            link.click();



            link.remove();



            window.URL.revokeObjectURL(fileURL);




        }catch(error){



            console.log(

                "PDF download error:",

                error.message

            );



        }finally{


            setLoading(false);


        }



    };









    const completedAudits =

        audits.filter(

            (audit)=>

            audit.status==="Completed"

        ).length;






    const openRisks =

        risks.filter(

            (risk)=>

            risk.status==="Open"

        ).length;







    const implementedControls =

        controls.filter(

            (control)=>

            control.status==="Implemented"

        ).length;








    const complianceScore =

        controls.length > 0

        ?

        Math.round(

            (

                implementedControls /

                controls.length

            ) * 100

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

                        Reports Management

                    </h2>






                    <p>

                        Generate compliance and audit reports

                    </p>







                    <button


                        className="upload-btn"


                        onClick={generateReport}


                    >


                        {

                            loading

                            ?

                            "Generating Report..."

                            :

                            "📄 Generate Compliance Report"

                        }


                    </button>









                    <div className="stats-grid">





                        <div className="stat-card">


                            <h3>

                                Total Audits

                            </h3>


                            <h1>

                                {audits.length}

                            </h1>


                        </div>









                        <div className="stat-card">


                            <h3>

                                Completed Audits

                            </h3>


                            <h1 style={{

                                color:"#10b981"

                            }}>


                                {completedAudits}


                            </h1>


                        </div>









                        <div className="stat-card">


                            <h3>

                                Total Risks

                            </h3>


                            <h1 style={{


                                color:"#ef4444"


                            }}>


                                {risks.length}


                            </h1>


                        </div>









                        <div className="stat-card">


                            <h3>

                                Compliance Score

                            </h3>


                            <h1 style={{


                                color:"#2563eb"


                            }}>


                                {complianceScore}%


                            </h1>


                        </div>





                    </div>









                    <table className="evidence-table">



                        <thead>


                            <tr>


                                <th>

                                    Report

                                </th>


                                <th>

                                    Count

                                </th>


                                <th>

                                    Status

                                </th>


                            </tr>


                        </thead>







                        <tbody>



                            <tr>


                                <td>

                                    Evidence Documents

                                </td>


                                <td>

                                    {evidence.length}

                                </td>


                                <td>

                                    Available

                                </td>



                            </tr>







                            <tr>


                                <td>

                                    Security Controls

                                </td>


                                <td>

                                    {controls.length}

                                </td>


                                <td>

                                    {complianceScore}% Implemented

                                </td>



                            </tr>








                            <tr>


                                <td>

                                    Open Risks

                                </td>


                                <td>

                                    {openRisks}

                                </td>


                                <td>

                                    Review Required

                                </td>



                            </tr>





                        </tbody>



                    </table>







                </main>




            </div>




        </div>



    );


}



export default Reports;
