import React, { useState } from 'react'
import "./App.css"

import Userinfo from './Userinfo'
import Avtar from './Avtar'


function Home() {
    const [showUserInfo, setShowUserInfo] = useState(false)
    const [showAvtar, setShowAvtar] = useState(false)
    const [input, setInput] = useState("")
    const [avtars, setAvtars] = useState([])

    function getFirstLetter() {
        const firstLetter = input.slice(0, 1).toUpperCase();

        setAvtars([...avtars, { id: Date.now(), avatar: firstLetter }]);

        setInput("")
        setShowAvtar(true)
        setShowUserInfo(false)
    }

    function handleDelete(id) {
        setAvtars(avtars.filter((avatar) => avatar.id !== id))
    }

    // console.log(avtars)



    return (
        <>
            {!showUserInfo && <button className='main' onClick={() => { setShowUserInfo(true) }}>+</button>}

            {showUserInfo && (<Userinfo
                setShowUserInfo={setShowUserInfo}
                input={input}
                setInput={setInput}
                getFirstLetter={getFirstLetter}
            />)}
            {showAvtar && <Avtar avtars={avtars}
                handleDelete={handleDelete} />}


        </>
    )
}

export default Home

