import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

const BASE_URL = "http://localhost:3005";

function App() {
  const getAllUsers = async () => {
    const response = await axios.get(BASE_URL + "/users");
    console.log(response.data);
  }

  const getUserById = async (userId) => {
    const response = await axios.get(`${BASE_URL}/users/${userId}`);
    console.log(response.data);
  }

  const createUser = async (newUser) => {
    const response = await axios.post(`${BASE_URL}/users`, newUser);
    console.log("response", response.data);
  }

  const updateUser = async (userId, updatedUser) => {
    await axios.put(`${BASE_URL}/users/${userId}`, updatedUser);
  }

  const deleteUserById = async (userId) => {
    const deletedResponse = await axios.delete(`${BASE_URL}/users/${userId}`);
    console.log(deletedResponse.data);
  }

  useEffect(() => {
    // getAllUsers();
    // getUserById(2);

    // const newUser = {
    //   "username": "bilal",
    //   "password": "3636"
    // }
    // createUser(newUser);

    // updateUser("2", {
    //   "username": "harun_guncel",
    //   "password": "999"
    // });

    //deleteUserById("2");
  }, [])

  return (
    <div>
      
    </div>
  )
}

export default App
