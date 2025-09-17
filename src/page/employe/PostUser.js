import { useState } from "react";
import "./PostUser.css";
import { Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const PostUser = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    departement: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitted data:", formData);

    try {
      const response = await fetch("http://localhost:8080/api/v2/employe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      console.log("Employee created:", data);
      navigate("/");
    } catch (error) {
      console.log("Error creating employee", error.message);
    }
  };


  return (
    <div className="center-form">
      <h1>Post New Employee</h1>
      <Form onSubmit={handleSubmit}>
        {/* Champ Name */}
        <Form.Group controlId="formName">
          <Form.Control
            type="text"
            name="name"
            placeholder="Enter name"
            value={formData.name}
            onChange={handleInputChange}
          />
        </Form.Group>

        {/* Champ Email */}
        <Form.Group controlId="formEmail">
          <Form.Control
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleInputChange}
          />
        </Form.Group>

        {/* Champ Phone */}
        <Form.Group controlId="formPhone">
          <Form.Control
            type="text"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleInputChange}
          />
        </Form.Group>

        {/* Champ Departement */}
        <Form.Group controlId="formDepartment">
          <Form.Control
            type="text"
            name="departement" // Correction ici
            placeholder="Enter departement"
            value={formData.departement} // Correction ici
            onChange={handleInputChange}
          />
        </Form.Group>

        {/* Bouton de soumission */}
        <Button variant="primary" type="submit" className="w-100">
          Post Employee
        </Button>
      </Form>
    </div>
  );
};

export default PostUser;
