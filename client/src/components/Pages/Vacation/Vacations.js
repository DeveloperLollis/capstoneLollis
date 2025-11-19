import { useState } from 'react';
import React from "react";
import { useNavigate } from 'react-router-dom'
import Photo from '../Photo/photo'
import axios from 'axios'
import roman from '../../../assets/roman.jpg'

export default function Vacation() {
    const navigate = useNavigate();
    const [dream, setDream] = useState("")

    const [active, setActive] = useState(true)
    const handleSubmit = (e) => {
        e.preventDefault();
        const listData = {
            dream: dream,
            active: active
        };
        axios
            .post("http://localhost:8080/list", listData)
            .then((res) => {
                console.log(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
        setDream("");

        navigate("/list")
    };


    return (
        <div>
            <h1>Put in your dream vaction</h1>
            <Photo id="picture" source={roman} alt="vacation" />

            <form>
                <label>Your Dream</label>

                <input className='tasks'
                    type="text"
                    value={dream}
                    onChange={(e) =>
                        setDream(e.target.value)}
                    placeholder='Enter dream vacation'

                />
                <br />
                <br />

                <button className='dream' type="submit" onClick={handleSubmit}>Add Vacation</button>
            </form>

        </div>
    )
}