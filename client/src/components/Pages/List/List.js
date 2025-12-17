
import React from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios";
import { useEffect, useState } from "react";
import Photo from '../Photo/photo'
import SeaTurtle2 from '../../../assets/SeaTurtle2.jpg'

export default function List() {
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
      <h3>Your Dream Vacation List</h3>
      <Photo id="picture" source={SeaTurtle2} alt="vacation" />


      {lists.map((list) => {
        return (
          <li id='li' key={list._id}
            onClick={() => handleActive(list._id)} className={list.isActive ? "" : "red"}>
            {`${list.dream} `}
            <button value={list._id} onClick={handleDelete}>Delete</button>
          </li>
        )
      })}

      <br />
      <button className='btn' onClick={() => {
        navigation('/vacation')
      }}>Add another Dream</button><br /><br />
      <button className='btn' onClick={() => {
        navigation('/pendingList')
      }}>See All Dreams</button>
      <br />
      <br />
    </div>
  )
}