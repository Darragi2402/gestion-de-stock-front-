import { useEffect, useState } from "react";
import { Button, Container, Row, Col, Modal, Form } from "react-bootstrap";
import Table from "react-bootstrap/Table";

const Dashboard = () => {
    const [employe, setEmploye] = useState([]);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [selectedEmploye, setSelectedEmploye] = useState(null);

    // Fetch employee data
    useEffect(() => {
        const fetchEmploye = async () => {
            try {
                const response = await fetch("http://localhost:8080/api/v2/employe");
                const data = await response.json();
                setEmploye(data);
            } catch (error) {
                console.error("Error fetching employe:", error.message);
            }
        };
        fetchEmploye();
    }, []);

    // Delete an employee
    const handleDelete = async (id) => {
        try {
            const response = await fetch(`http://localhost:8080/api/v2/employe/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setEmploye((prevEmployes) => prevEmployes.filter((employe) => employe.id !== id));
                console.log("Employee deleted successfully");
            } else {
                console.error("Error deleting employee");
            }
        } catch (error) {
            console.error("Error during delete operation:", error.message);
        }
    };

    // Open the update modal and set selected employee
    const handleUpdate = (emp) => {
        setSelectedEmploye(emp);
        setShowUpdateModal(true);
    };

    // Handle form submission for updating an employee
    const handleSubmitUpdate = async (event) => {
        event.preventDefault();
        const updatedEmploye = {
            ...selectedEmploye,
            name: event.target.name.value,
            email: event.target.email.value,
            phone: event.target.phone.value,
            departement: event.target.departement.value,
        };

        try {
            const response = await fetch(`http://localhost:8080/api/v2/employe/${updatedEmploye.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedEmploye),
            });

            if (response.ok) {
                setEmploye((prevEmployes) =>
                    prevEmployes.map((emp) => (emp.id === updatedEmploye.id ? updatedEmploye : emp))
                );
                setShowUpdateModal(false);
                console.log("Employee updated successfully");
            } else {
                console.error("Error updating employee");
            }
        } catch (error) {
            console.error("Error during update operation:", error.message);
        }
    };

    return (
        <>
            <Container className="mt-5">
                <Row>
                    <Col>
                        <h1 className="text-center">Employees</h1>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Department</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {employe.map((emp) => (
                                    <tr key={emp.id}>
                                        <td>{emp.name}</td>
                                        <td>{emp.email}</td>
                                        <td>{emp.phone}</td>
                                        <td>{emp.departement}</td>
                                        <td>
                                            <Button
                                                variant="outline-secondary"
                                                onClick={() => handleUpdate(emp)}
                                            >
                                                Update
                                            </Button>{" "}
                                            <Button
                                                variant="outline-danger"
                                                onClick={() => handleDelete(emp.id)}
                                            >
                                                Delete
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Col>
                </Row>
            </Container>

            {/* Update Modal */}
            {selectedEmploye && (
                <Modal show={showUpdateModal} onHide={() => setShowUpdateModal(false)}>
                    <Modal.Header closeButton>
                        <Modal.Title>Update Employee</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form onSubmit={handleSubmitUpdate}>
                            <Form.Group controlId="name">
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    defaultValue={selectedEmploye.name}
                                    required
                                />
                            </Form.Group>

                            <Form.Group controlId="email">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    defaultValue={selectedEmploye.email}
                                    required
                                />
                            </Form.Group>

                            <Form.Group controlId="phone">
                                <Form.Label>Phone</Form.Label>
                                <Form.Control
                                    type="text"
                                    defaultValue={selectedEmploye.phone}
                                    required
                                />
                            </Form.Group>

                            <Form.Group controlId="departement">
                                <Form.Label>Department</Form.Label>
                                <Form.Control
                                    type="text"
                                    defaultValue={selectedEmploye.departement}
                                    required
                                />
                            </Form.Group>

                            <Button variant="primary" type="submit">
                                Update
                            </Button>
                        </Form>
                    </Modal.Body>
                </Modal>
            )}
        </>
    );
};

export default Dashboard;
