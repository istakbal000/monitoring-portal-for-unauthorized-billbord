import React from 'react';
import { styled } from '@mui/material/styles';

const AvatarContainer = styled('div')({
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  position: 'relative',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#EBE9DB', // Off-white background
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  '&:hover': {
    transform: 'scale(1.05)',
    transition: 'transform 0.2s ease-in-out',
  },
});

const FaceShape = styled('div')({
  width: '70%',
  height: '70%',
  borderRadius: '50%',
  backgroundColor: '#B9D2B2', // Sage green face
  position: 'relative',
  overflow: 'hidden',
});

const Eye = styled('div')({
  position: 'absolute',
  width: '20%',
  height: '20%',
  borderRadius: '50%',
  backgroundColor: '#1B4644', // Dark teal eyes
  '&:first-of-type': {
    top: '30%',
    left: '25%',
  },
  '&:last-of-type': {
    top: '30%',
    right: '25%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    width: '40%',
    height: '40%',
    borderRadius: '50%',
    backgroundColor: '#EBE9DB', // Off-white eye highlight
    top: '20%',
    left: '20%',
  },
});

const Mouth = styled('div')({
  position: 'absolute',
  width: '40%',
  height: '15%',
  borderRadius: '0 0 20px 20px',
  backgroundColor: '#8F7300', // Mustard mouth
  bottom: '25%',
  left: '30%',
  '&::before': {
    content: '""',
    position: 'absolute',
    width: '100%',
    height: '30%',
    backgroundColor: '#CF9910', // Golden yellow mouth highlight
    top: '0',
    borderRadius: '0 0 10px 10px',
  },
});

const Decoration = styled('div')({
  position: 'absolute',
  '&:first-of-type': {
    width: '30%',
    height: '15%',
    backgroundColor: '#1B4644', // Dark teal decoration
    borderRadius: '10px',
    top: '15%',
    left: '35%',
  },
  '&:last-of-type': {
    width: '15%',
    height: '8%',
    backgroundColor: '#CF9910', // Golden yellow decoration
    borderRadius: '5px',
    top: '20%',
    left: '42.5%',
  },
});

const UserAvatar = ({ size = 40 }) => {
  return (
    <AvatarContainer style={{ width: `${size}px`, height: `${size}px` }}>
      <FaceShape>
        <Eye />
        <Eye />
        <Mouth />
        <Decoration />
        <Decoration />
      </FaceShape>
    </AvatarContainer>
  );
};

export default UserAvatar;
