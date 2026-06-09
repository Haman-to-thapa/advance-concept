import React from 'react'

interface UserProfileProps {
  params: {
    id: string;
  };
}


const UserProfile = ({ params }: UserProfileProps) => {
  return (
    <div>
      <h1>User Profile: {params.id}</h1>
    </div>
  );
};

export default UserProfile;