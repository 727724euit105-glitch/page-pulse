import Loader from "./Loader";


export default function AuditResult({
    result,
    loading
}) {


    // Show loader while auditing
    if (loading) {

        return (

            <div className="card">

                <Loader />

            </div>

        );

    }



    // Initial state
    if (!result) {

        return (

            <div className="card">

                <h2>
                    Audit Result
                </h2>


                <p>
                    No audit completed yet.
                </p>


            </div>

        );

    }



    // Show audit data
    return (

        <div className="card">


            <h2>
                Audit Result
            </h2>



            <div className="result-grid">


                <p>

                    <strong>
                        URL:
                    </strong>

                    <br />

                    {result.url}

                </p>




                <p>

                    <strong>
                        Status:
                    </strong>

                    <br />

                    {result.status}

                </p>





                <p>

                    <strong>
                        HTTPS:
                    </strong>

                    <br />

                    {
                        result.https
                        ? "✅ Yes"
                        : "❌ No"
                    }

                </p>





                <p>

                    <strong>
                        Response Time:
                    </strong>

                    <br />

                    {result.responseTime} ms

                </p>





                <p>

                    <strong>
                        Title:
                    </strong>

                    <br />

                    {result.title || "N/A"}

                </p>





                <p>

                    <strong>
                        Server:
                    </strong>

                    <br />

                    {result.server || "N/A"}

                </p>





                <p>

                    <strong>
                        Content Type:
                    </strong>

                    <br />

                    {result.contentType || "N/A"}

                </p>




            </div>


        </div>

    );

}