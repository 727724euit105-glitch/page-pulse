import { useEffect, useState } from "react";

import API from "../services/api";

import AuditForm from "../components/AuditForm";
import AuditResult from "../components/AuditResult";
import HistoryTable from "../components/HistoryTable";


export default function Home() {

    const [result, setResult] = useState(null);

    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Load previous audits from MongoDB
    const loadHistory = async () => {

        try {

            const response = await API.get("/history");

            setHistory(response.data.data);

        } catch (error) {

            console.error(
                "History loading failed:",
                error
            );

        }

    };


    // Run once when page opens
    useEffect(() => {

        loadHistory();

    }, []);



    return (

        <div className="container">


            <h1>
                Page Pulse
            </h1>


            <AuditForm
    setResult={setResult}
    refreshHistory={loadHistory}
    setLoading={setLoading}
    setError={setError}
/>
  {
    error && (
        <div className="error-box">
            {error}
        </div>
    )
}



            <AuditResult

                result={result}

                loading={loading}

            />



            <HistoryTable

                history={history}

            />


        </div>

    );

}