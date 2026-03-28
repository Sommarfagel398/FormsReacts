import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './form.css';

function MyForm() {
  const [formData, setFormData] = useState({
    lname: "",
    fname: "",
    user: "",
    pass: "",
    email: "",
    describe: "",
    sports: "",
    gender: "",
    languages: []
  });

  const [submittedData, setSubmittedData] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedData(formData);
  }

  function handleCheckbox(e){
    const {value, checked} = e.target;
    setFormData(prev =>({
      ...prev,
      languages: checked ? [...prev.languages, value]
      : prev.languages.filter(lang=> lang != value)
    }));
  }


  return (
    <>
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h1>My Form</h1>

        <input type="text" name="lname" placeholder="Last Name" value={formData.lname} onChange={handleChange} />

        <input type="text" name="fname" placeholder="First Name" value={formData.fname} onChange={handleChange} />

        <input type="text" name="user" placeholder="Username" value={formData.user} onChange={handleChange} />

        <input type="password" name="pass" placeholder="Password" value={formData.pass} onChange={handleChange} />

        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />

        <textarea name="describe" placeholder="Describe yourself..." value={formData.describe} onChange={handleChange} />

        <select name="sports" value={formData.sports} onChange={handleChange}>
          <option value="">Select Sport</option>
          <option value="Basketball">Basketball</option>
          <option value="Volleyball">Volleyball</option>
          <option value="Soccer">Soccer</option>
        </select>

        <div className="group">
          <p>Gender:</p>
          <label><input type="radio" name="gender" value="Male" onChange={handleChange}/> Male</label>
          <label><input type="radio" name="gender" value="Female" onChange={handleChange}/> Female</label>
        </div>

        <div className="group">
          <p>Languages:</p>
          <label><input type="checkbox" value="English" onChange={handleCheckbox}/> English</label>
          <label><input type="checkbox" value="Tagalog" onChange={handleCheckbox}/> Tagalog</label>
          <label><input type="checkbox" value="Bisaya" onChange={handleCheckbox}/> Bisaya</label>
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>


      {submittedData && (
        <div>
          <h2>Submitted Data</h2>
          <p>Last Name: {submittedData.lname}</p>
          <p>First Name: {submittedData.fname}</p>
          <p>Username: {submittedData.user}</p>
          <p>Password: {submittedData.pass}</p>
          <p>Email: {submittedData.email}</p>
          <p>Describe Yourself: {submittedData.describe}</p>
          <p>Most Favorite Sport: {submittedData.sports}</p>
          <p>Gender:{submittedData.gender}</p>
          <p>Language i can speak: {submittedData.languages}</p>

         
        </div>
      )}
    </>
  );
}


export default MyForm;