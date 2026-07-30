import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Container, Row, Col, Card, Form, Button, Alert, Tab, Tabs, Image } from "react-bootstrap";
import { toast } from "react-toastify";

import { updateProfile, changePassword } from "../api/authApi";
import { uploadProfileImage } from "../api/userApi";
import { loginSuccess } from "../redux/authSlice";
import { getImageUrl } from "../utils/helpers";

function Profile() {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    contactNo: user?.contactNo || "",
    street: user?.address?.street || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    country: user?.address?.country || "",
    pincode: user?.address?.pincode || "",
  });

  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "" });
  const [error, setError] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const handleProfileChange = (e) =>
    setProfileForm({ ...profileForm, [e.target.name]: e.target.value });

  const handlePasswordChange = (e) =>
    setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value });

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setSavingProfile(true);
      const res = await updateProfile({
        name: profileForm.name,
        contactNo: profileForm.contactNo,
        address: {
          street: profileForm.street,
          city: profileForm.city,
          state: profileForm.state,
          country: profileForm.country,
          pincode: profileForm.pincode,
        },
      });
      dispatch(loginSuccess({ user: res.data, token }));
      toast.success("Profile updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setSavingPassword(true);
      await changePassword(passwordForm);
      toast.success("Password changed successfully.");
      setPasswordForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Could not change password.");
    } finally {
      setSavingPassword(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profileImage", file);

    try {
      const res = await uploadProfileImage(formData);
      dispatch(loginSuccess({ user: res.data, token }));
      toast.success("Profile image updated.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not upload image.");
    }
  };

  return (
    <Container>
      <h3 className="fw-bold mb-4">My Profile</h3>

      <Row className="g-4">
        <Col md={4}>
          <Card className="p-4 text-center shadow-sm border-0">
            <Image
              src={getImageUrl(user?.profileImage)}
              roundedCircle
              className="mx-auto mb-3"
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
              onError={(e) => (e.target.src = "/placeholder.svg")}
            />
            <h5 className="fw-bold">{user?.name}</h5>
            <p className="text-muted small">{user?.email}</p>
            <p className="text-muted small text-uppercase">{user?.role}</p>

            <Form.Group>
              <Form.Label className="small">Update Photo</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={handleImageUpload} />
            </Form.Group>
          </Card>
        </Col>

        <Col md={8}>
          <Card className="p-4 shadow-sm border-0">
            {error && <Alert variant="danger">{error}</Alert>}

            <Tabs defaultActiveKey="profile" className="mb-3">
              <Tab eventKey="profile" title="Profile Info">
                <Form onSubmit={handleProfileSubmit}>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        name="name"
                        value={profileForm.name}
                        onChange={handleProfileChange}
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>Contact Number</Form.Label>
                      <Form.Control
                        name="contactNo"
                        value={profileForm.contactNo}
                        onChange={handleProfileChange}
                      />
                    </Col>
                    <Col xs={12}>
                      <Form.Label>Street</Form.Label>
                      <Form.Control
                        name="street"
                        value={profileForm.street}
                        onChange={handleProfileChange}
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>City</Form.Label>
                      <Form.Control
                        name="city"
                        value={profileForm.city}
                        onChange={handleProfileChange}
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>State</Form.Label>
                      <Form.Control
                        name="state"
                        value={profileForm.state}
                        onChange={handleProfileChange}
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>Country</Form.Label>
                      <Form.Control
                        name="country"
                        value={profileForm.country}
                        onChange={handleProfileChange}
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>Pincode</Form.Label>
                      <Form.Control
                        name="pincode"
                        value={profileForm.pincode}
                        onChange={handleProfileChange}
                      />
                    </Col>
                  </Row>
                  <Button type="submit" className="mt-4" disabled={savingProfile}>
                    {savingProfile ? "Saving..." : "Save Changes"}
                  </Button>
                </Form>
              </Tab>

              <Tab eventKey="password" title="Change Password">
                <Form onSubmit={handlePasswordSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Current Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="currentPassword"
                      value={passwordForm.currentPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>New Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="newPassword"
                      value={passwordForm.newPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </Form.Group>
                  <Button type="submit" disabled={savingPassword}>
                    {savingPassword ? "Updating..." : "Update Password"}
                  </Button>
                </Form>
              </Tab>
            </Tabs>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Profile;
