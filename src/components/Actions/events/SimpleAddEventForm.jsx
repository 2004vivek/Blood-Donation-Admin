import React, { useState } from "react";
import {
  Row,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
} from "reactstrap";
import axios from "axios";

const SimpleAddEventForm = ({ isOpen, toggle, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    venue: "",
    date: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Event name is required";
    if (!formData.venue.trim()) newErrors.venue = "Venue is required";
    if (!formData.date) newErrors.date = "Date is required";
    return newErrors;
  };

  const handleSave = async (event) => {
    event.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    const port = import.meta.env.VITE_BACKEND_PORT;

    // Prepare data to match the existing API structure
    const eventData = {
      EventName: formData.name,
      Date: formData.date,
      Colleges: JSON.stringify([
        {
          name: "Default College",
          bloodBanks: [
            {
              nameOfTheBloodBank: "Default Blood Bank",
              Venue: formData.venue,
              RoomNo: "N/A"
            }
          ]
        }
      ])
    };

    try {
      const result = await axios.post(port + "add-event", eventData);
      setFormData({ name: "", venue: "", date: "" });
      toggle();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error uploading event:", error);
    }
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle}>
      <ModalHeader toggle={toggle}>Add New Event</ModalHeader>
      <form onSubmit={handleSave}>
        <ModalBody>
          <Row className="details_group">
            <div className="mb-3 col-lg-12">
              <span>Event Name:</span>
              <Input
                type="text"
                name="name"
                value={formData.name}
                placeholder={errors.name || "Enter event name"}
                onChange={handleChange}
                className={errors.name ? "is-invalid" : ""}
              />
              {errors.name && (
                <div className="text-danger" style={{ marginTop: "8px" }}>
                  {errors.name}
                </div>
              )}
            </div>
          </Row>

          <Row className="details_group">
            <div className="mb-3 col-lg-12">
              <span>Venue:</span>
              <Input
                type="text"
                name="venue"
                value={formData.venue}
                placeholder={errors.venue || "Enter venue"}
                onChange={handleChange}
                className={errors.venue ? "is-invalid" : ""}
              />
              {errors.venue && (
                <div className="text-danger" style={{ marginTop: "8px" }}>
                  {errors.venue}
                </div>
              )}
            </div>
          </Row>

          <Row className="details_group">
            <div className="mb-3 col-lg-12">
              <span>Date:</span>
              <Input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={errors.date ? "is-invalid" : ""}
              />
              {errors.date && (
                <div className="text-danger" style={{ marginTop: "8px" }}>
                  {errors.date}
                </div>
              )}
            </div>
          </Row>
        </ModalBody>
        <ModalFooter>
          <Button type="submit" className="btn-outline-primary">
            Save
          </Button>
          <Button
            type="button"
            className="btn-outline-warning"
            onClick={toggle}
          >
            Close
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
};

export default SimpleAddEventForm;