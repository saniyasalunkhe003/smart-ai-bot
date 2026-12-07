
import React, { useContext } from 'react'
import { dataContext, prevUser } from '../context/UserContext'

const Chat = () => {

    let {
        input,
        setInput,
        prevInput,
        setPrevInput,
        ShowResult,
        setShowResult,
        feature,
        setFeature,
        prevFeature,
        setprevFeature
    } = useContext(dataContext)

    return (

        <div className='chat-page'>

            <div className='user'>

                
                {prevFeature !== "genImg" && prevUser.imgUrl ? (
                    <>
                        <img src={prevUser.imgUrl} alt="" />
                        <span>{prevUser.Prompt}</span>
                    </>
                ) : (
                    <span>{prevUser.Prompt}</span>
                )}

            </div>


            <div className='Ai'>

                {prevFeature == "genImg" ? (

                    <>
                        {!ShowResult ? (
                            <span>Generating Image...</span>
                        ) : (
                            <img src={ShowResult} alt="Generated" />
                        )}
                    </>

                ) : (

                    <>
                        {!ShowResult ? (
                            <span>Loading...</span>
                        ) : (
                            <span>{ShowResult}</span>
                        )}
                    </>

                )}

            </div>

        </div>
    )
}

export default Chat
