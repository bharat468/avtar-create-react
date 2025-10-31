import React from 'react'
import "./App.css"

function Userinfo({ setShowUserInfo, input, setInput, getFirstLetter }) {
    return (
        <div id='userInfo'>
            <span onClick={() => setShowUserInfo(false)}>&times;</span>
            <div>
                <input
                    type="text"
                    placeholder='Enter your Name'
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button className='cancel' onClick={() => setShowUserInfo(false)}>Cancel</button>
                <button className='confirm' onClick={getFirstLetter}>Confirm</button>
            </div>
        </div>
    )
}

export default Userinfo
