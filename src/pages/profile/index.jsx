import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const Profile = () => {
  const [user, setUser] = useState({
    id: 1,
    name: "NAGA LAKSHMI",
    email: "nagalakshmi@gmail.com",
    phone: "+91 98765 43210",
    role: "Software Engineer",
    location: "Bangalore, Karnataka",
    bio: "Passionate software engineer with 3+ years of experience in React and Node.js",
    skills: ["React", "JavaScript", "Node.js", "Python", "MongoDB"],
    experience: "3 years",
    education: "B.Tech in Computer Science",
    profilePicture: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...user });

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setUser({ ...formData });
    setIsEditing(false);
    // TODO: Save to backend
    alert('Profile updated successfully!');
  };

  const handleCancel = () => {
    setFormData({ ...user });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLogout={handleLogout} />
      
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary">Profile Settings</h1>
          <p className="text-text-secondary mt-2">
            Manage your personal information and preferences
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-card border border-border rounded-lg shadow-subtle overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-primary to-primary/80 h-32"></div>
          
          <div className="px-8 pb-8">
            {/* Profile Picture */}
            <div className="flex items-end justify-between -mt-16 mb-6">
              <div className="flex items-end space-x-4">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-4 border-card overflow-hidden bg-muted">
                    <img
                      src={user.profilePicture}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-smooth">
                      <Icon name="Camera" size={16} />
                    </button>
                  )}
                </div>
                <div className="pb-2">
                  <h2 className="text-2xl font-bold text-text-primary">{user.name}</h2>
                  <p className="text-text-secondary">{user.role}</p>
                </div>
              </div>
              
              {!isEditing ? (
                <Button
                  variant="default"
                  iconName="Edit3"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </Button>
              ) : (
                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="default"
                    iconName="Check"
                    onClick={handleSave}
                  >
                    Save Changes
                  </Button>
                </div>
              )}
            </div>

            {/* Form Sections */}
            <div className="space-y-8">
              {/* Personal Information */}
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                  <Icon name="User" size={20} className="mr-2" />
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    type="text"
                    value={isEditing ? formData.name : user.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    disabled={!isEditing}
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={isEditing ? formData.email : user.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    disabled={!isEditing}
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    value={isEditing ? formData.phone : user.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    disabled={!isEditing}
                  />
                  <Input
                    label="Location"
                    type="text"
                    value={isEditing ? formData.location : user.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              {/* Professional Information */}
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                  <Icon name="Briefcase" size={20} className="mr-2" />
                  Professional Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Current Role"
                    type="text"
                    value={isEditing ? formData.role : user.role}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    disabled={!isEditing}
                  />
                  <Input
                    label="Experience"
                    type="text"
                    value={isEditing ? formData.experience : user.experience}
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                    disabled={!isEditing}
                  />
                  <div className="md:col-span-2">
                    <Input
                      label="Education"
                      type="text"
                      value={isEditing ? formData.education : user.education}
                      onChange={(e) => handleInputChange('education', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Bio
                    </label>
                    <textarea
                      value={isEditing ? formData.bio : user.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      disabled={!isEditing}
                      rows={4}
                      className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-primary bg-input disabled:bg-muted disabled:cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                  <Icon name="Code" size={20} className="mr-2" />
                  Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium flex items-center space-x-2"
                    >
                      <span>{skill}</span>
                      {isEditing && (
                        <button className="hover:text-destructive transition-smooth">
                          <Icon name="X" size={14} />
                        </button>
                      )}
                    </span>
                  ))}
                  {isEditing && (
                    <button className="px-3 py-1 border-2 border-dashed border-border hover:border-primary text-text-secondary hover:text-primary rounded-full text-sm font-medium transition-smooth">
                      + Add Skill
                    </button>
                  )}
                </div>
              </div>

              {/* Account Settings */}
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                  <Icon name="Settings" size={20} className="mr-2" />
                  Account Settings
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/30 transition-smooth">
                    <div>
                      <p className="font-medium text-text-primary">Change Password</p>
                      <p className="text-sm text-text-secondary">Update your password regularly</p>
                    </div>
                    <Button variant="outline" size="sm" iconName="Lock">
                      Change
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/30 transition-smooth">
                    <div>
                      <p className="font-medium text-text-primary">Email Notifications</p>
                      <p className="text-sm text-text-secondary">Receive job alerts and updates</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg hover:bg-destructive/5 transition-smooth">
                    <div>
                      <p className="font-medium text-destructive">Delete Account</p>
                      <p className="text-sm text-text-secondary">Permanently delete your account</p>
                    </div>
                    <Button variant="outline" size="sm" iconName="Trash2" className="text-destructive border-destructive hover:bg-destructive hover:text-white">
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;