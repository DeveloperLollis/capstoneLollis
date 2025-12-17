import { useNavigate } from 'react-router-dom'
import React from 'react'
import { Link } from 'react-router-dom';
import axios from 'axios'
import { useEffect, useState } from "react";


export default function PendingList() {
  const navigation = useNavigate();
  const [lists, setLists] = useState([])

  useEffect(() => {

    axios
      .get("http://localhost:8080/list")
      .then((res) => {

        setLists(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  const handleDelete = (e) => {
    e.stopPropagation(); // Prevent triggering the li's onClick
    const deletedItem = e.target.value;

    axios.delete(`http://localhost:8080/list/${deletedItem}`)
      .then((res) => {
        console.log("Dream deleted: " + res.data);
        setLists(lists.filter((list) => list._id !== deletedItem));
      })
      .catch((error) => {
        console.log(error);
      });

  };
  const handleActive = (id) => {
    // Find and update the dream first
    const updatedDream = lists.find((dream) => dream._id === id);
    if (!updatedDream) return;

    const newActiveState = !updatedDream.isActive;
    const dreamToUpdate = { ...updatedDream, isActive: newActiveState };

    // Update the state
    setLists(
      lists.map((dream) => {
        if (dream._id === id) {
          return dreamToUpdate;
        }
        return dream;
      })
    );

    // Send the updated dream to the server
    axios
      .put(
        `http://localhost:8080/list/${id}`,
        dreamToUpdate
      )
      .then((res) => {
        console.log("Dream updated: " + res.data);
      })
      .catch((err) => {
        console.log(err);
        // Revert state on error
        setLists(
          lists.map((dream) => {
            if (dream._id === id) {
              return updatedDream;
            }
            return dream;
          })
        );
      });
  }

  return (
    <div id="list">
      <h3>Your Dream Vacation</h3>
      <h3>Pending List</h3>

      {lists.map((list) => {
        return (
          <li key={list._id}
            onClick={() => handleActive(list._id)} className={list.isActive ? "" : "red"}>
            {`${list.dream} `}
            <button value={list._id} onClick={handleDelete}>Delete</button>
          </li>
        )
      })}

      <br />

      <Link id='link' to="/vacation">Back to Dream page</Link>
      <br />
      <br />
      <Link to="/">Back to Home Page</Link>


    </div>
  )

}
