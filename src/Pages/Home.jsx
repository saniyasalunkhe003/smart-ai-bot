import React, { useContext } from 'react'
import "../App.css"
import { RiImageAiLine } from "react-icons/ri";
import { RiImageAddLine } from "react-icons/ri";
import { MdOutlineChatBubbleOutline } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
import { FaLongArrowAltUp } from "react-icons/fa";
import { dataContext, prevUser, user } from '../context/UserContext';
import Chat from './Chat';
import { generateResponse } from '../gemini';
import { query } from '../huggingFace';

const Home = () => {

    let {
        startRes,
        setstartRes,
        popUp,
        setpopUP,
        input,
        setInput,
        feature,
        setFeature,
        ShowResult,
        setShowResult,
        prevFeature,
        setprevFeature
    } = useContext(dataContext)


    async function handleSubmit(e) {

        setstartRes(true)
        setprevFeature(feature)

        prevUser.data = user.data;
        prevUser.mime_type = user.mime_type;
        prevUser.imgUrl = user.imgUrl;
        prevUser.Prompt = input

        console.log("USER IMAGE:", user.imgUrl);
        console.log("PREV IMAGE:", prevUser.imgUrl);
        console.log("FEATURE:", feature);

        setInput("")


        if (feature === "chat" || feature === "upImg") {
            let result = await generateResponse()

            setShowResult(result)
        }

        user.data = null
        user.mime_type = null
        user.imgUrl = null
    }


    function handleImage(e) {

        setFeature("upImg")

        let file = e.target.files[0]

        let reader = new FileReader()

        reader.onload = (event) => {

            let base64 = event.target.result.split(",")[1]

            user.data = base64
            user.mime_type = file.type

            user.imgUrl = `data:${user.mime_type};base64,${user.data}`
        }

        reader.readAsDataURL(file)
    }


    async function handleGeneratingImg() {

        setstartRes(true)
        setprevFeature(feature)

        prevUser.Prompt = input

        try {

            let result = await query(input)

            setShowResult(result)

            setInput("")

        } catch (error) {

            console.log("Image generation error:", error)

            setShowResult("Image generation failed")
        }
    }


    return (
        <div className='home'>

            <nav>

                <div className='logo'>
                    Smart AI Bot
                </div>

            </nav>


            {!startRes ? (

                <div className='hero'>

                    <span id='tag'>
                        What Can I help With ?
                    </span>


                    <div className='cate'>

                        <div
                            className="upImg"
                            onClick={() => {
                                document.getElementById("inputImg").click()
                            }}
                        >

                            <RiImageAddLine />

                            <span>
                                Upload Image
                            </span>

                        </div>


                        <div
                            className="genImg"
                            onClick={() => setFeature("genImg")}
                        >

                            <RiImageAiLine />

                            <span>
                                Generate Image
                            </span>

                        </div>


                        <div
                            className="chat"
                            onClick={() => setFeature("chat")}
                        >

                            <MdOutlineChatBubbleOutline />

                            <span>
                                Let's Chat
                            </span>

                        </div>

                    </div>

                </div>

            ) : (

                <Chat></Chat>

            )}


            <input
                type="file"
                accept='images/*'
                hidden
                id='inputImg'
                onChange={handleImage}
            />


            <form
                className="input-box"
                onSubmit={(e) => {

                    e.preventDefault()

                    if (input) {

                        if (feature == "genImg") {

                            handleGeneratingImg()

                        } else {

                            handleSubmit(e)

                        }

                    }

                }}
            >
                {user.imgUrl && (
    <div className="image-preview">
        <img src={user.imgUrl} alt="" />
    </div>
)}

                {popUp ? (

                    <div className="pop-up">

                        <div
                            className="select-up"
                            onClick={() => {

                                setpopUP(false)

                                document.getElementById("inputImg").click()

                            }}
                        >

                            <RiImageAddLine />

                            <span>
                                Upload Image
                            </span>

                        </div>


                        <div
                            className="select-gen"
                            onClick={() => {

                                setpopUP(false)

                                setFeature("genImg")

                            }}
                        >

                            <RiImageAiLine />

                            <span>
                                Generate Image
                            </span>

                        </div>

                    </div>

                ) : null}


                <div
                    id='add'
                    onClick={() => {
                        setpopUP(prev => !prev)
                    }}
                >

                    {feature == "upImg" ? (

                        <RiImageAddLine id="upImg" />

                    ) : feature == "genImg" ? (

                        <RiImageAiLine id="genImg" />

                    ) : (

                        <FaPlus />

                    )}

                </div>


                <input
                    type='text'
                    placeholder='Ask Something....'
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />


                {input ? (

                    <button type="submit" id="submit">
                        <FaLongArrowAltUp />
                    </button>

                ) : null}


            </form>

        </div>
    )
}


export default Home