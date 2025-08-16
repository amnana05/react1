import React from 'react';
import './LoadingSpinner.css';

export default function LoadingSpinner() {
  return (
    <div className="spinner-wrap" aria-hidden>
      <div className="spinner" />
    </div>
  );
}
