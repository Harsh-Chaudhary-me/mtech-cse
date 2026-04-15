// File path: /components/Highlights.jsx
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Award, Medal, Clock, GraduationCap, Wallet, Lightbulb, Rocket, Briefcase, Star } from 'lucide-react';

export default function Highlights() {
  // State handlers for pure React-based hover effects (no custom CSS required)
  const [hoveredProg, setHoveredProg] = useState(null);
  const [hoveredDept, setHoveredDept] = useState(null);
  const [hoveredStat, setHoveredStat] = useState(null);

  const highlights = [
    {
      id: 1,
      title: 'Strong Industry Connect & Collaboration',
      description: 'The department maintains a robust industry ecosystem, connecting students with leading tech companies, startups, and R&D organizations. Through internships, live projects, expert talks, and mentorship, students gain real-world exposure, making them industry-ready and highly employable from day one.',
      image: '/highlight-1.webp',
    },
    {
      id: 2,
      title: 'Curriculum Highlights',
      description: 'The M.Tech (CSE) curriculum is designed to deliver a perfect blend of strong fundamentals, emerging technologies, and real-world application. Students build expertise in core areas like Data Structures, DBMS, and Software Engineering, while advancing into AI, Machine Learning, Blockchain, and Quantum Computing.',
      image: '/highlight-2.webp',
    },
    {
      id: 3,
      title: 'Outstanding Placements',
      description: 'Our graduates secure highly competitive roles at top multinational companies and promising startups. With dedicated placement cell support, rigorous interview preparation, and skill enhancement programs, we ensure a smooth transition from academics to successful professional careers.',
      image: '/highlight-3.webp',
    },
    {
      id: 4,
      title: 'Cutting-Edge Research',
      description: 'Engage in groundbreaking research across specialized domains like AI, Data Science, and Cyber Security. We provide extensive support for publishing in reputed journals, participating in international conferences, and collaborating on government-funded and industry-sponsored projects.',
      image: '/highlight-4.webp',
    },
    {
      id: 5,
      title: 'State-of-the-art Infrastructure',
      description: 'Experience learning in world-class facilities equipped with high-end computing laboratories, smart classrooms, and collaborative workspaces. Our advanced labs are powered by the latest software and hardware to support intensive computing tasks and complex project developments.',
      image: '/highlight-5.webp',
    },
    {
      id: 6,
      title: 'Best Results & Academic Excellence',
      description: 'Our students consistently top university examinations and secure prestigious awards. This legacy of academic brilliance is driven by experienced faculty, continuous evaluations, and a learning environment that encourages analytical thinking and problem-solving.',
      image: '/highlight-6.webp',
    },
  ];

  const programHighlights = [
    { text: '15+ Years of Academic Excellence in postgraduate computing education', icon: Award },
    { text: 'A Legacy of University Medalist', icon: Medal },
    { text: 'Full-time programme with flexible schedule and extended laboratory access', icon: Clock },
    { text: 'GATE scholarships (GoI norms)', icon: GraduationCap },
    { text: 'Fee reimbursement for eligible SC/ST & EWS students', icon: Wallet },
    { text: 'Financial & mentorship support for Research publications', icon: Lightbulb },
    { text: 'Startup grants up to ₹10 Lakhs via KIET Technology Business Incubator', icon: Rocket },
    { text: '100% placement support', icon: Briefcase },
    { text: 'Merit-Based Scholarships', icon: Star },
  ];

  const stats = [
    { number: '18+', label: 'Years of Excellence' },
    { number: '100+', label: 'Industry Partners' },
    { number: '95%', label: 'Placement Rate' },
  ];

  return (
    <section id="highlights" className="py-5 bg-light">
      <div className="container py-5">
        
        {/* --- Program Highlights Section --- */}
        <div className="mb-5 pb-4">
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold text-dark mb-2">
              Program Highlights
            </h2>
            <div className="d-flex justify-content-center mb-4">
              <div className="kiet-bg-secondary rounded-pill" style={{ width: '100px', height: '4px' }}></div>
            </div>
          </div>

          <div className="row g-4">
            {programHighlights.map((item, index) => {
              const Icon = item.icon;
              const isHovered = hoveredProg === index;
              
              return (
                <div className="col-md-6 col-lg-4" key={index}>
                  <div 
                    className="card h-100 border-0 shadow-sm transition-all rounded-4 overflow-hidden"
                    style={{ transform: isHovered ? 'translateY(-5px)' : 'none' }}
                    onMouseEnter={() => setHoveredProg(index)}
                    onMouseLeave={() => setHoveredProg(null)}
                  >
                    {/* Animated Accent Line */}
                    <div 
                      className="kiet-bg-secondary" 
                      style={{ 
                        height: '4px', 
                        width: isHovered ? '100%' : '0%', 
                        transition: 'width 0.4s ease-out' 
                      }}
                    ></div>
                    
                    <div className="card-body p-4 d-flex align-items-start gap-3">
                      <div 
                        className={`p-3 rounded-4 d-flex align-items-center justify-content-center transition-all ${isHovered ? 'kiet-bg-tertiary' : 'bg-white border'}`}
                        style={{ width: '60px', height: '60px' }}
                      >
                        <Icon 
                          size={28} 
                          className={`transition-all ${isHovered ? 'text-white' : 'kiet-text-tertiary'}`} 
                          strokeWidth={1.5} 
                        />
                      </div>
                      <div className="flex-grow-1">
                        <p className={`mb-0 fw-semibold transition-all ${isHovered ? 'kiet-text-secondary' : 'text-dark'}`}>
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- Department's Highlights Section --- */}
        <div className="mt-5 pt-5">
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold text-dark mb-2">
              Department&apos;s Highlights
            </h2>
            <div className="d-flex justify-content-center mb-4">
              <div className="kiet-bg-secondary rounded-pill" style={{ width: '100px', height: '4px' }}></div>
            </div>
          </div>

          <div className="row g-4">
            {highlights.map((highlight, index) => {
              const isHovered = hoveredDept === index;

              return (
                <div className="col-lg-6" key={highlight.id}>
                  <div
                    className="card h-100 border-0 shadow-sm p-4 rounded-4 transition-all"
                    style={{ transform: isHovered ? 'translateY(-5px)' : 'none' }}
                    onMouseEnter={() => setHoveredDept(index)}
                    onMouseLeave={() => setHoveredDept(null)}
                  >
                    <div className="d-flex flex-column flex-sm-row gap-4 align-items-center align-items-sm-start">
                      
                      {/* Image Container */}
                      <div className="flex-shrink-0">
                        <Image
                          src={highlight.image}
                          alt={highlight.title}
                          width={120}
                          height={120}
                          className="rounded-4 object-fit-cover shadow-sm border"
                        />
                      </div>

                      {/* Content */}
                      <div>
                        <h3 className="h5 fw-bold text-dark mb-2 text-center text-sm-start">
                          {highlight.title}
                        </h3>
                        <p className="text-muted small mb-0 lh-lg" style={{ textAlign: 'justify' }}>
                          {highlight.description}
                        </p>
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- Why Choose Our Program Section --- */}
        <div className="mt-5 pt-5 text-center">
          <h3 className="display-6 fw-bold text-dark mb-5">
            Why Choose Our Program?
          </h3>
          
          <div className="row g-4 justify-content-center">
            {stats.map((stat, index) => {
              const isHovered = hoveredStat === index;

              return (
                <div className="col-md-4" key={index}>
                  <div
                    className="card h-100 border-0 p-5 rounded-4 transition-all"
                    style={{
                      backgroundColor: '#ffffff',
                      boxShadow: isHovered ? '0 1rem 3rem rgba(0,0,0,.15)' : '0 .125rem .25rem rgba(0,0,0,.05)',
                      transform: isHovered ? 'translateY(-10px)' : 'none'
                    }}
                    onMouseEnter={() => setHoveredStat(index)}
                    onMouseLeave={() => setHoveredStat(null)}
                  >
                    <div className="display-4 fw-bolder kiet-text-secondary mb-3">
                      {stat.number}
                    </div>
                    <div className="h5 fw-bold text-dark mb-0">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}