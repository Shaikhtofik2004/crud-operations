import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Update = () => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    setId(localStorage.getItem('id'));
    setName(localStorage.getItem('name'));
    setEmail(localStorage.getItem('email'));
  }, []);

  const handaleUpdate = (e) => {
    e.preventDefault();
    axios
      .put(`https://6a2a3cb6b687a7d5cbc35c52.mockapi.io/user/${id}`, {
        name: name,
        email: email,
      })
      .then(() => {
        navigate('/read');
      });
  };

  return (
    <>
      <h2>UpDate</h2>
      <form>
        <div className="mb-3">
          <label className="form-label">Name</label>

          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email address</label>

          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary mx-2"
          onClick={handaleUpdate}
        >
          Update
        </button>
        <Link to="/read">
          <button className="btn btn-warning mx-2">Back</button>
        </Link>
      </form>
    </>
  );
};

export default Update;
