
import { useNavigate } from 'react-router-dom'
import React from 'react';

import Photo from '../Photo/photo'
import skiing from '../../../assets/skiing.jpg'
import skis from '../../../assets/skis.jpg'

export default function Skiing() {
    const navigation = useNavigate();



    return (
        <div>
            <header>Go Skiing</header>

            <Photo id="main-photo" source={skis} alt="vacation" />
            <h3>Colorado is a lovely place to ski.</h3>
            <br />
            <Photo id="main-photo" source={skiing} alt="vacation" />
            <h3>Maybe you would rather ski in Aspen the choice is yours.</h3>
            <br />

            <button onClick={() => {
                navigation('/')
            }}>Back</button>
            <br />
            <br />
        </div>
    )
}