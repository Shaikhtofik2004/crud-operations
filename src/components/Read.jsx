import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Read = () => {
  const [data, setData] = useState([]);
  const [tabledark, setTableDark] = useState('');
  function getData() {
    axios
      .get('https://6a2a3cb6b687a7d5cbc35c52.mockapi.io/user')
      .then((res) => {
        console.log(res.data);
        setData(res.data);
      });
  }

  function handleDelete(id) {
    axios
      .delete(`https://6a2a3cb6b687a7d5cbc35c52.mockapi.io/user/${id}`)
      .then(() => {
        getData();
      });
  }

  function setLocalStorage(id, name, email) {
    localStorage.setItem('id', id);
    localStorage.setItem('name', name);
    localStorage.setItem('email', email);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div class="form-check form-switch">
        <input
          class="form-check-input"
          type="checkbox"
          onClick={() => {
            if (tabledark === 'table-dark') setTableDark('');
            else setTableDark('table-dark');
          }}
        />
      </div>

      <div className="d-flex justify-content-between">
        <h2>Reade Opearation</h2>

        <Link to="/">
          <button className="btn btn-secondary">Create</button>
        </Link>
      </div>
      <table className={`table ${tabledark}`}>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col"></th>
            <th scope="col"></th>
          </tr>
        </thead>

        {data.map((item) => {
          return (
            <>
              <tbody key={item.id}>
                <tr>
                  <th scope="row">{item.id}</th>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>
                    <Link to="/update">
                      <button
                        className="btn-success"
                        onClick={() =>
                          setLocalStorage(item.id, item.name, item.email)
                        }
                      >
                        Edit
                      </button>
                    </Link>
                  </td>
                  <td>
                    <button
                      className="btn-danger"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              </tbody>
            </>
          );
        })}
      </table>
    </>
  );
};

export default Read;
