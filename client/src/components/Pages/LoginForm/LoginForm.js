

import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Photo from '../Photo/photo'
import lodge from '../../../assets/lodge.jpg'
import React, { useEffect, useState } from "react"

export default function LoginForm() {
    const navigation = useNavigate();
    const [people, setPeople] = useState([])
    const [username, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [respond, setRespond] = useState("")

    const apiUrl = 'http//localhost:8080/login';
    useEffect(() => {
        fetchUsers();
    }, []);
    const fetchUsers = () => {
        axios.get(apiUrl)

            .then(response => {
                setPeople(response.data);
            })
            .catch(error => {
                console.error('Error:', error)
            })
    };
    const handleUsername = (e) => {
        setUserName(e.target.value)
    };

    const handlePassword = (e) => {
        setPassword(e.target.value);
    };
    const handleSubmit = (event) => {
        event.preventDefault();
        const loginData = {
            username: username,
            password: password
        }

        axios
            .post("http://localhost:8080/login", loginData)
            .then((res) => {
                console.log("POST response:", res.data);
                setUserName("");
                setPassword("")
                setRespond(res.data)
                alert('Welcome back! Add a dream!')
            })
            .then(() => {
                axios
                    .get("http://localhost:8080/login")
                    .then((response) => {
                        setPeople(response.data);
                    })
                    .then(() => console.log(people))
                    .catch((error) => {
                        console.error("Error fetching data:", error);
                    });
            })
            .catch((error) => {
                console.error("Error:", error);
            });
    };
    return (
        <div>

            <h1>Login</h1>
            <Photo id="photo" source={lodge} alt="vacation" />

            <div id='box'>
                <form onSubmit={handleSubmit}>
                    <label>Username:</label>
                    <input
                        type="text"
                        value={username}
                        onChange={handleUsername}
                        required
                    />
                    <br />
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={handlePassword}
                        required
                    />
                    <br />
                    <br />
                    {/* <h3>{respond}</h3> */}
                    <br/>
                    <button type="submit">Submit</button>

                </form>
                <br />
                <button type='submit' className='btn' onClick={() => {
                    navigation('/vacation')
                }}>Add Dream</button>
                <br />
                <br />
            </div>
        </div>
    )
}