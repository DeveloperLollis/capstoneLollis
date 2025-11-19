
import { useNavigate } from 'react-router-dom'
import React from 'react';
import skiing from '../../../assets/skiing.jpg'
import Photo from '../Photo/photo'
import beach from '../../../assets/beach.jpg'
import cabin from '../../../assets/cabin.jpg'
import Italy from '../../../assets/Italy.jpg'
export default function Hom() {

    const navigation = useNavigate();


    return (
        <div>
            <header>Dream Vactions</header>
            <h3>Keep track of the vactions of your dreams</h3>
            <Photo id="main-photo" source={beach} alt="vacation" />
            <h3>Below is some examples of some places you may want to visit. It is to give you an idea on where you might want to take a vacation and add it to your list!</h3>
            <br />
            <div id='flex-container'>

                <div className="card" style={{ width: "400px" }}>
                    <div className="card-body">
                        <h4 className="card-title">Getaway cabin</h4>

                    </div>
                    <img className="card-img-bottom" src={cabin} alt="Card image" style={{ width: "50%", height: "200px" }} />
                    <p className="card-text">Maybe you want to stay in a cabin...</p>
                    <button className='btn' onClick={() => {
                        navigation('/cabin')
                    }}>View</button>
                </div>
                <br />

                <div className="card" style={{ width: "400px" }}>
                    <div className="card-body">
                        <h4 className="card-title">Take to the Slopes</h4>

                    </div>
                    <img className="card-img-bottom" src={skiing} alt="Card image" style={{ width: "50%", height: "200px" }} />
                    <p className="card-text">How about hitting the slopes...</p>

                    <button className='btn' onClick={() => {
                        navigation('/skiing')
                    }}>View</button>
                </div>
                <div className="card" style={{ width: "400px" }}>
                    <div className="card-body">
                        <h4 className="card-title">Italy</h4>

                    </div>
                    <img className="card-img-bottom" src={Italy} alt="Card image" style={{ width: "50%", height: "200px" }} />
                    <p className="card-text">Prehaps you want to go see Italy or visit Europe...</p>
                    <button className='btn' onClick={() => {
                        navigation('/europe')
                    }}>View</button>
                </div>


            </div>
            <h2>Your options are endless... Its your vacation!</h2>

            <br />
            <br />
            <button onClick={() => {
                navigation('/login')
            }}>Login</button>
            <button className='btn' onClick={() => {
                navigation('/vacation')
            }}>Add Dream</button>
            <br />
            <br />
        </div>
    )
}