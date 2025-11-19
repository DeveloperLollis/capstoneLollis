
import { useNavigate } from 'react-router-dom'
import React from 'react';
import cabins from '../../../assets/cabins.jpg'
import cabin from '../../../assets/cabin.jpg'
import Photo from '../Photo/photo'
import cabins8 from '../../../assets/cabins8.jpg'
import cabins9 from '../../../assets/cabins9.jpg'

export default function Cabin() {
    const navigation = useNavigate();


    return (
        <div>
            <header>Dream Vactions</header>
            <h3>Keep track of the vactions of your dreams</h3>
            <Photo id="main-photo" source={cabins} alt="vacation" />
            <Photo id="photo" source={cabins8} alt="vacation" />
            <h3>This cabin is surronded by water and is a beautiful quiet place that seems enchanted.</h3>
            <br />
            <Photo id="main-photo" source={cabin} alt="vacation" />
            <Photo id="photo" source={cabins9} alt="vacation" />

            <h3>This cabin is beautiful and cozy in the winter. It is serene and private, perfect for a getaway.</h3>
            <br />

            <button onClick={() => {
                navigation('/')
            }}>Back</button>
            <br />
            <br />
        </div>
    )
}