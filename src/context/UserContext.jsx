import React, { createContext, useState } from 'react'
export const dataContext = createContext()
export let user = {
    data: null,
    mime_type: null,
    imgUrl: null
}
export let prevUser = {
    data: null,
    mime_type: null,
    Prompt: null,
    imgUrl: null


}

function UserContext({ children }) {
    let [startRes, setstartRes] = useState(false);
    let [popUp, setpopUP] = useState(false)
    let [input, setInput] = useState("")
    let [feature, setFeature] = useState("chat")
    let[ShowResult,setShowResult]=useState("")
    let[prevFeature,setprevFeature]=useState("chat")


    let value = {
        startRes, setstartRes,
        popUp, setpopUP,
        input, setInput,
        feature, setFeature,
        ShowResult,setShowResult,
        prevFeature,setprevFeature
    }
    return (
        <div>
            <dataContext.Provider value={value}>
                {children}
            </dataContext.Provider>
        </div>
    )
}

export default UserContext