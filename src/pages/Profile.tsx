import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthLayout from '../layouts/AuthLayout';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import * as userApi from '../api/user.api';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  
  // Profile Information State
  const [profileData, setProfileData] = useState({
    username: '',
    email: '',
    firstname: '',
    lastname: '',
    dateOfBirth: '',
  });

  // Change Password State
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
  });

  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [isLoadingPassword, setIsLoadingPassword] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  // Load profile data on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await userApi.getMe();
        setProfileData({
          username: data.username || '',
          email: data.email || '',
          firstname: data.firstname || '',
          lastname: data.lastname || '',
          dateOfBirth: data.dateOfBirth || '',
        });
      } catch (error: any) {
        const errorMessage = error?.response?.data?.message || 'Failed to load profile';
        toast.error(errorMessage);
      } finally {
        setIsLoadingData(false);
      }
    };

    loadProfile();
  }, []);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoadingProfile(true);

    try {
      const { email, ...updateData } = profileData;
      await userApi.updateProfile(updateData);
      toast.success('Profile updated');
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || 'Failed to update profile';
      toast.error(errorMessage);
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoadingPassword(true);

    try {
      await userApi.changePassword(passwordData);
      toast.success('Password updated');
      setPasswordData({ oldPassword: '', newPassword: '' });
      
      // Redirect to login page after successful password update
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || 'Failed to update password';
      toast.error(errorMessage);
    } finally {
      setIsLoadingPassword(false);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-4xl space-y-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 
            className="text-3xl md:text-4xl font-bold text-white mb-2"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            MY ACCOUNT PROFILE
          </h1>
          <p className="text-gray-400">Manage your personal information and security settings</p>
        </div>

        {/* Loading Skeleton */}
        {isLoadingData ? (
          <div className="space-y-8 animate-pulse">
            <div className="bg-gray-900/80 rounded-2xl p-6 md:p-8 h-96"></div>
            <div className="bg-gray-900/80 rounded-2xl p-6 md:p-8 h-80"></div>
          </div>
        ) : (
          <>
            {/* Profile Information Section */}
            <div className="relative">{/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-2xl blur-lg opacity-10"></div>
          
          {/* Card content */}
          <div className="relative bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl">
            {/* Section Header */}
            <div className="flex items-center mb-6 pb-4 border-b border-gray-800">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-yellow-500/20">
                <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Profile Information
                </h2>
                <p className="text-sm text-gray-400">Update your personal details</p>
              </div>
            </div>

            {/* Profile Form */}
            <form onSubmit={handleProfileSubmit} className="space-y-5">
              {/* Username (Editable) */}
              <Input
                label="USERNAME"
                type="text"
                name="username"
                value={profileData.username}
                onChange={handleProfileChange}
                required
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
              />

              {/* Email */}
              <Input
                label="EMAIL ADDRESS"
                type="email"
                name="email"
                value={profileData.email}
                onChange={handleProfileChange}
                placeholder="your.email@example.com"
                disabled
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                }
              />

              {/* First Name & Last Name - Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input
                  label="FIRST NAME"
                  type="text"
                  name="firstname"
                  value={profileData.firstname}
                  onChange={handleProfileChange}
                  placeholder="Enter your first name"
                  required
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  }
                />

                <Input
                  label="LAST NAME"
                  type="text"
                  name="lastname"
                  value={profileData.lastname}
                  onChange={handleProfileChange}
                  placeholder="Enter your last name"
                  required
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  }
                />
              </div>

              {/* Date of Birth */}
              <Input
                label="DATE OF BIRTH"
                type="date"
                name="dateOfBirth"
                value={profileData.dateOfBirth}
                onChange={handleProfileChange}
                required
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                }
              />

              {/* Submit Button - Right aligned on desktop, full width on mobile */}
              <div className="flex justify-end pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={isLoadingProfile}
                  disabled={isLoadingProfile}
                  className="w-full md:w-auto md:min-w-[200px]"
                >
                  {isLoadingProfile ? 'SAVING...' : 'SAVE CHANGES'}
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Change Password Section */}
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-2xl blur-lg opacity-10"></div>
          
          {/* Card content */}
          <div className="relative bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl">
            {/* Section Header */}
            <div className="flex items-center mb-6 pb-4 border-b border-gray-800">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-yellow-500/20">
                <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Change Password
                </h2>
                <p className="text-sm text-gray-400">Update your account security</p>
              </div>
            </div>

            {/* Password Form */}
            <form onSubmit={handlePasswordSubmit} className="space-y-5">
              {/* Old Password */}
              <Input
                label="CURRENT PASSWORD"
                type="password"
                name="oldPassword"
                value={passwordData.oldPassword}
                onChange={handlePasswordChange}
                placeholder="Enter your current password"
                autoComplete="current-password"
                required
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                }
              />

              {/* New Password */}
              <div>
                <Input
                  label="NEW PASSWORD"
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter your new password"
                  autoComplete="new-password"
                  required
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                    </svg>
                  }
                />
                <p className="mt-2 text-xs text-gray-500 flex items-center">
                  <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Minimum 8 characters required
                </p>
              </div>

              {/* Submit Button - Right aligned on desktop, full width on mobile */}
              <div className="flex justify-end pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={isLoadingPassword}
                  disabled={isLoadingPassword}
                  className="w-full md:w-auto md:min-w-[200px]"
                >
                  {isLoadingPassword ? 'UPDATING...' : 'UPDATE PASSWORD'}
                </Button>
              </div>
            </form>

            {/* Security Notice */}
            <div className="mt-6 pt-6 border-t border-gray-800">
              <div className="flex items-start space-x-2 text-xs text-gray-500">
                <svg className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span>For security reasons, you'll be logged out from all devices after changing your password.</span>
              </div>
            </div>
          </div>
        </div>
          </>
        )}
      </div>
    </AuthLayout>
  );
};

export default Profile;
