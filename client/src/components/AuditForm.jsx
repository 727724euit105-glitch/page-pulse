import { useState } from "react";
import API from "../services/api";

export default function AuditForm({ 
    setResult,
    refreshHistory,
    setLoading,
    setError
}) {

    const [url, setUrl] = useState("");


    const handleSubmit = async (e) => {
        setError("");
        e.preventDefault();


        if (!url.trim()) {
            setError("Please enter a website URL.");
return;
        }


        try {

            setLoading(true);


            const response = await API.post("/audit", {
                url
            });


            setResult(response.data.data);


            refreshHistory();


        }catch(error){

    setError(
        error.response?.data?.error?.message ||
        "Website audit failed."
    );

} 
         finally {

            setLoading(false);

        }

    };


    return (

        <form onSubmit={handleSubmit}>


            <input

                type="text"

                placeholder="https://example.com"

                value={url}

                onChange={(e)=>setUrl(e.target.value)}

            />


            <button type="submit">

                🚀 Audit Website

            </button>


        </form>

    );

}