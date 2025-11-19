import { useNavigate } from 'react-router-dom'
import React from 'react';

import Photo from '../Photo/photo'
import roman4 from '../../../assets/roman4.jpg'
import roman3 from '../../../assets/roman3.jpg'
import Paris from '../../../assets/Paris.jpg'
export default function Europe() {

    const navigation = useNavigate();

    return (
        <div>
            <header>Go To Europe</header>

            <Photo id="main-photo" source={roman3} alt="vacation" />
            <h3>There is so many places to visit in Europe that are beautiful.</h3>
            <br />
            <Photo id="main-photo" source={Paris} alt="vacation" />
            <h3>How about Paris go view the Effile Tower.</h3>
            <br />
            <Photo id="main-photo" source={roman4} alt="vacation" />
            <h3>Rome is beautful all year round.</h3>
            <br />

            <button onClick={() => {
                navigation('/')
            }}>Back</button>
            <br />
            <br />
        </div>
    )
}