import { prevUser } from "./context/UserContext";

const Api_Url =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + import.meta.env.VITE_GEMINI_API_KEY;
export async function generateResponse() {
    let RequestOption = {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            "contents": [
                {
                    "parts": [

                        { "text": prevUser.Prompt },
                        ...(prevUser.data ? [{
                            "inline_data": {
                                "mime_type": prevUser.mime_type,
                                "data": prevUser.data
                            }
                        }] : [])

                    ]
                }
            ]
        })
    }
    console.log("Prompt:", prevUser.Prompt)
    console.log("Mime Type:", prevUser.mime_type)
    console.log("Image Data:", prevUser.data ? "Image exists" : "No image")

    try {
        let response = await fetch(Api_Url, RequestOption)
        
            let data = await response.json()
            console.log(data)

            let apiResponse = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1")
            return apiResponse
        }
        catch {

        }
    }