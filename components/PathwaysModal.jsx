// File path: /components/PathwaysModal.jsx
"use client";

import React from 'react';

export default function PathwaysModal({ open, onClose, pathway }) {
  if (!open || !pathway) return null;

  return (
    <div 
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center animate-fade-in px-3" 
      style={{ zIndex: 1050, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      onClick={onClose} // Optional: closes modal when clicking outside
    >
      <div 
        className="bg-white rounded-4 shadow-lg w-100 position-relative animate-slide-up custom-scrollbar overflow-auto"
        style={{ maxWidth: '900px', maxHeight: '90vh' }}
        onClick={(e) => e.stopPropagation()} // Prevents click-outside from closing when clicking inside modal
      >
        
        {/* Close Button - Using Bootstrap's native close button */}
        <button
          type="button"
          className="btn-close position-absolute top-0 end-0 m-4 z-3"
          aria-label="Close"
          onClick={onClose}
          style={{ backgroundColor: 'white', padding: '10px', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
        ></button>

        {/* Header Section */}
        <div className="p-4 p-md-5 border-bottom">
          <div className="pe-5"> {/* Padding end to prevent text overlapping with close button */}
            <h2 className="display-6 fw-bold mb-2 text-dark">
              {pathway.title}
            </h2>
            <p className="fs-5 text-secondary fw-medium mb-3">
              {pathway.subtitle}
            </p>
            <p className="text-muted mb-0 lh-lg">
              {pathway.shortDesc}
            </p>
          </div>
        </div>

        {/* Curriculum Flow Section */}
        <div className="p-4 p-md-5">
         <h3 className="h4 fw-bold mb-4 pb-3 border-bottom kiet-text-tertiary">
         Complete Curriculum Flow
         </h3>

          <div className="d-flex flex-column gap-4">
            {pathway.details?.map((section, idx) => (
              <div 
                key={idx} 
                className="bg-light rounded-4 p-4 border-start border-4 shadow-sm transition-all"
                style={{ borderLeftColor: pathway.color || '#164265' }}
              >
                {/* Phase Header */}
                <div className="mb-4">
                  <div className="d-flex align-items-center gap-3 mb-2">
                    <span 
                      className="badge rounded-pill text-white py-2 px-3 shadow-sm"
                      style={{ backgroundColor: pathway.color || '#164265' }}
                    >
                      {section.semester}
                    </span>
                    <h4 
                      className="h5 fw-bold mb-0"
                      style={{ color: pathway.color || '#164265' }}
                    >
                      {section.phase}
                    </h4>
                  </div>
                  <p className="small text-muted fw-bold fst-italic mb-0">
                    {section.description}
                  </p>
                </div>

                {/* Points List */}
                <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                  {section.points?.map((point, i) => (
                    <li 
                      key={i} 
                      className="d-flex align-items-start gap-3 text-dark"
                    >
                      <span 
                        className="rounded-circle flex-shrink-0 mt-2"
                        style={{ 
                          backgroundColor: pathway.color || '#164265', 
                          width: '8px', 
                          height: '8px' 
                        }}
                      ></span>
                      <span className="small lh-lg">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}