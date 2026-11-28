import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from 'react';

import Layout from './Components/Layout';
import Page1 from './Pages/Page1';
import Page2 from './Pages/Page2';
import Page3 from './Pages/Page3';
import Summary from './Pages/Summary';


const initialFormData = {
  name: "",
  email: "",
  age: "",
  mobile: "",
  dob: "",
  image: null,
  gender: "",
  hobbies: [],
  portfolio: "",
  experience: "0"
}


function App() {
  const [formData, setFormData] = useState(initialFormData);

  const [submissions, setSubmissions] = useState([]);

  const [editingId, setEditingId] = useState(null);

  //Save a new submission
  const handleSubmitForm = () => {

    if(editingId !== null){
      
      setSubmissions(
        submissions.map((item) => 
          item.id === editingId 
            ? {...formData, id: editingId} 
            : item
        )
      );

    } else{
      
      const newSubmission = {
        ...formData,
        id: Date.now()
      };

      setSubmissions([...submissions, newSubmission]);
    }

    setFormData({...initialFormData});
    setEditingId(null);
  };

  // Edit existing card
  const handleEdit = (item) => {
    setFormData({
      ...item
    });

    setEditingId(item.id);
  }

  //Start a new submission
  const handleNewForm = () => {
    setFormData({ ...initialFormData });
    setEditingId(null);
  };

  // Delete a submission
  const handleDelete = (id) => {
    setSubmissions(
      submissions.filter((item) => item.id != id)
    );
  };

  return (
    <BrowserRouter>
      <Layout>
        <Routes>

          <Route path="/" element={<Page1 formData={formData} setFormData={setFormData} />} />
          <Route path="/page2" element={<Page2 formData={formData} setFormData={setFormData} />} />
          <Route path="/page3" element={<Page3 formData={formData} setFormData={setFormData} handleSubmitForm={handleSubmitForm} />} />

          <Route path="/summary"
            element={<Summary
              submissions={submissions}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
              handleNewForm={handleNewForm}
            />
            }
          />

        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App;
