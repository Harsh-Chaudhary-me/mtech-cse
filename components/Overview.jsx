// File path: /components/Overview.jsx
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { BookOpen, Users, Award, TrendingUp, Briefcase, GraduationCap, Rocket } from 'lucide-react';
import PathwaysModal from './PathwaysModal'; 
import { pathwaysData } from './pathwaysData'; 

export default function Overview() {
  const [imageHovered, setImageHovered] = useState(false);
  const [selectedPathway, setSelectedPathway] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedActionCard, setSelectedActionCard] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [hoveredPathwayId, setHoveredPathwayId] = useState(null);
  const [hoveredPathwayBtnId, setHoveredPathwayBtnId] = useState(null); // Safely handle button hovers

  const buttons = [
    { id: 'curriculum', label: 'View Curriculum', icon: BookOpen, description: 'Semester-wise subjects, labs & electives' },
    { id: 'eligibility', label: 'Eligibility', icon: Users, description: 'Qualification criteria & age limit' },
    { id: 'scholarship', label: 'Fee & Scholarship', icon: Award, description: 'Tuition, hostel & merit scholarships' },
    { id: 'apply', label: 'Apply Now', icon: TrendingUp, description: 'Applications open for 2026-27' },
  ];

  const handlePathwayClick = (pathway) => {
    setSelectedPathway(pathway);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedPathway(null), 300);
  };

  const handleActionCardClick = (id) => {
    if (id === 'apply') return;
    if (id === 'curriculum') {
      // Safe document check for Next.js SSR
      if (typeof document !== 'undefined') {
        const pathwaysSection = document.getElementById('pathways-section');
        if (pathwaysSection) pathwaysSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      setSelectedActionCard(id);
    }
  };

  return (
    <section id="overview" className="py-5 bg-white">
      <div className="container py-4">
        
        {/* Header */}
        <h2 className="display-6 fw-bold text-center kiet-text-tertiary mb-2">
          M.Tech (CSE) Overview
        </h2>
        <div className="d-flex justify-content-center mb-5">
          <div className="kiet-bg-secondary rounded-pill" style={{ width: '100px', height: '4px' }}></div>
        </div>

        {/* Content & Image Row */}
        <div className="row align-items-center gy-5">
          
          {/* Text Content */}
          <div className="col-lg">
            <div className="bg-white rounded-4 p-4 shadow-sm border border-light" style={{ borderLeft: '4px solid #f15b20' }}>
              <h3 className="h2 fw-bold mb-4 kiet-text-tertiary">Dear Aspirants,</h3>
              
              <div className="text-muted" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                <p className="fw-medium fst-italic mb-4 text-dark">
                  &quot;It is my privilege to welcome you to the Department of Computer Science &amp; 
                  Engineering, accredited by NBA until June 2027. The department offers 
                  well-structured 4-year B.Tech and 2-year M.Tech programmes designed to build 
                  strong computational foundations and prepare students for the evolving global 
                  technology landscape.&quot;
                </p>
                <p className="mb-3">
                  Our academic framework integrates core computer science with emerging domains 
                  such as Artificial Intelligence, Data Science, Cloud Computing, and Cyber Security, 
                  enabling students to develop strong technical depth and advanced problem-solving 
                  abilities required in modern industries.
                </p>
                <p className="mb-3">
                  Students benefit from a premium learning ecosystem supported by modern laboratories, 
                  research-driven initiatives, and continuous industry exposure. Opportunities such as 
                  internships, live projects, technical competitions, and collaborative activities help 
                  transform academic learning into real-world competence.
                </p>
                <p className="mb-0">
                  With focused placement orientation, dedicated faculty mentorship, and structured skill 
                  development support, we aim to nurture confident engineers, innovative thinkers, and 
                  responsible technology professionals ready to build impactful and successful careers.
                </p>
              </div>
            </div>
          </div>

          {/* Dean's Image */}
          <div className="col-lg-5 text-center position-relative">
            <div 
              className="position-relative mx-auto rounded-4 shadow" 
              style={{ maxWidth: '450px', backgroundColor: '#F8FAFC', transition: 'all 0.3s ease', transform: imageHovered ? 'translateY(-5px)' : 'none' }}
              onMouseEnter={() => setImageHovered(true)}
              onMouseLeave={() => setImageHovered(false)}
            >
              {/* Ensure dean-profile.webp is inside your /public folder */}
              <Image
                src="/dean-profile.webp"
                alt="Dr. Vineet Kumar Sharma - Dean, CSE"
                width={450}
                height={537}
                className="img-fluid rounded-4 object-fit-contain align-bottom"
                style={{ filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.08))' }}
                priority // Added priority to load image faster without SSR errors
              />
              
              <div 
                className="position-absolute start-50 translate-middle-x kiet-bg-tertiary rounded-3 p-3 shadow-lg w-75"
                style={{ bottom: '-30px', borderBottom: '4px solid #f15b20' }}
              >
                <h4 className="fw-bold fs-5 mb-1 text-white">Dr. Vineet Kumar Sharma</h4>
                <p className="small text-white-50 text-uppercase tracking-wide mb-0">Senior Professor & Dean, CSE</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Cards Grid */}
        <div className="row g-4 mt-5 pt-4">
          {buttons.map((button) => {
            const Icon = button.icon;
            const isApplyButton = button.id === 'apply';
            const isHovered = hoveredCardId === button.id;
            
            const Wrapper = isApplyButton ? 'a' : 'div';
            const wrapperProps = isApplyButton 
              ? { href: 'https://admission.kiet.edu/', target: '_blank', rel: 'noopener noreferrer' } 
              : { onClick: () => handleActionCardClick(button.id), role: 'button', tabIndex: 0 };

            return (
              <div className="col-md-6 col-lg-3" key={button.id}>
                <Wrapper
                  {...wrapperProps}
                  className={`card h-100 border-0 p-4 text-decoration-none transition-all shadow-sm ${isApplyButton ? 'kiet-bg-tertiary text-white' : 'bg-white'}`}
                  style={{ 
                    cursor: 'pointer', 
                    borderTop: `4px solid ${isApplyButton ? '#f15b20' : '#164265'}`,
                    transform: isHovered ? 'translateY(-5px)' : 'none',
                    boxShadow: isHovered ? '0 .5rem 1rem rgba(0,0,0,.15)' : 'none'
                  }}
                  onMouseEnter={() => setHoveredCardId(button.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                >
                  <div className="mb-3">
                    <div className={`p-2 rounded-3 d-inline-block ${isApplyButton ? 'kiet-text-secondary bg-white bg-opacity-10' : 'kiet-text-tertiary bg-light'}`}>
                      <Icon size={24} strokeWidth={2.5} />
                    </div>
                  </div>
                  <h4 className={`fs-5 fw-bold mb-2 ${isApplyButton ? 'text-white' : 'kiet-text-tertiary'}`}>
                    {button.label}
                  </h4>
                  <p className={`small mb-4 ${isApplyButton ? 'text-white-50' : 'text-muted'}`}>
                    {button.description}
                  </p>
                  <div className={`mt-auto small fw-bold text-uppercase ${isApplyButton ? 'kiet-text-secondary' : 'kiet-text-tertiary'}`}>
                    {isApplyButton ? 'Apply Now' : 'Learn more'} &rarr;
                  </div>
                </Wrapper>
              </div>
            );
          })}
        </div>

        {/* Pathways Section */}
        <div id="pathways-section" className="mt-5 pt-5">
          <div className="text-center mb-5">
            <h3 className="display-6 fw-bold mb-3">Three Distinct Pathways. One Unified Excellence.</h3>
            <p className="text-muted fs-5">Choose the pathway that aligns with your career aspirations and professional goals</p>
            <div className="d-flex justify-content-center mt-3">
              <div className="kiet-bg-secondary rounded-pill" style={{ width: '80px', height: '4px' }}></div>
            </div>
          </div>

          <div className="row g-4">
            {pathwaysData?.map((pathway) => {
              const isHovered = hoveredPathwayId === pathway.id;
              const isBtnHovered = hoveredPathwayBtnId === pathway.id;
              
              return (
                <div className="col-md-4" key={pathway.id}>
                  <div
                    onClick={() => handlePathwayClick(pathway)}
                    className="card h-100 border border-light p-4 text-center cursor-pointer shadow-sm transition-all"
                    style={{ 
                      cursor: 'pointer',
                      borderBottom: `4px solid ${pathway.color || '#164265'}`,
                      transform: isHovered ? 'translateY(-5px)' : 'none',
                    }}
                    onMouseEnter={() => setHoveredPathwayId(pathway.id)}
                    onMouseLeave={() => setHoveredPathwayId(null)}
                  >
                    <h4 className="fs-5 fw-bold mb-3 text-dark">{pathway.title}</h4>
                    <p className="small fw-bold text-secondary mb-3" style={{ minHeight: '40px' }}>{pathway.subtitle}</p>
                    <p className="small text-muted mb-4" style={{ minHeight: '80px' }}>{pathway.shortDesc}</p>
                    
                    {/* Safely implemented hover logic */}
                    <button 
                      className="btn text-white w-100 fw-bold transition-all"
                      style={{
                        backgroundColor: isBtnHovered ? '#085290' : '#164265',
                        borderColor: isBtnHovered ? '#085290' : '#164265'
                      }}
                      onMouseEnter={(e) => {
                        e.stopPropagation(); // Prevent card hover from triggering
                        setHoveredPathwayBtnId(pathway.id);
                      }}
                      onMouseLeave={(e) => {
                        e.stopPropagation();
                        setHoveredPathwayBtnId(null);
                      }}
                    >
                      View Curriculum &rarr;
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pathways Modal */}
      {isModalOpen && (
        <PathwaysModal open={isModalOpen} onClose={closeModal} pathway={selectedPathway} />
      )}
    </section>
  );
}