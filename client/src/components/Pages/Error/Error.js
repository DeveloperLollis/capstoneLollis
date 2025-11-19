import React from 'react'
import Photo from '../Photo/photo'
import { useNavigate } from 'react-router-dom'
import Europe from '../../../assets/Europe.jpg'
export default function Error() {
    const navigation = useNavigate();

    return (
        <div>
            <br/>
            <Photo id="picture" source={Europe} alt="vacation" />

            <h1>Oops! The page you're trying to reach doesn't exist.</h1>

            <button onClick={() => {
                navigation('/')
            }} >click</button>
        </div>
    )
}