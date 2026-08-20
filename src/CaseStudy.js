import React from "react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import "./style.css";
import welcomeLowFidelity from "./images/welcomeLowFidelity.png";
import careerAssessmentLowFidelity from "./images/careerAssessmentLowFidelity.png";
import careerRecommendationLowFidelity from "./images/careerRecommendationLowFidelity.png";
import careerDetailsLowFidelity from "./images/careerDetailsLowFidelity.png";
import roadmapLowFidelity from "./images/roadmapLowFidelity.png";
import homeLowFidelity from "./images/homeLowFidelity.png";
import profileLowFidelity from "./images/profileLowFidelity.png";
import settingLowFidelity from "./images/settingLowFidelity.png";
import menuOpenLowFidelity from "./images/menuOpenLowFidelity.png";
import welcomeHighFidelity from "./images/welcomeHighFidelity.png";
import careerAssessmentHighFidelity from "./images/careerAssessmentHighFidelity.png";
import careerRecommendationHighFidelity from "./images/careerRecommendationHighFidelity.png";
import careerDetailsHighFidelity from "./images/careerDetailsHighFidelity.png";
import roadmapHighFidelity from "./images/roadmapHighFidelity.png";
import homeHighFidelity from "./images/homeHighFidelity.png";
import profileHighFidelity from "./images/profileHighFidelity.png";
import settingHighFidelity from "./images/settingHighFidelity.png";
import menuOpenHighFidelity from "./images/menuOpenHighFidelity.png";
import paperWireframe from "./images/paperWireframe.jpeg";
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};
const AnimatedSection = ({ children, className = "", id }) => {
  return (
    <motion.section
      id={id}
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.05,
      }}
    >
      {children}
    </motion.section>
  );
};
function CaseStudy() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;
      setScrollProgress(progress);
      setShowScrollTop(scrollTop > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div>
      {selectedImage && (
        <div className="image-lightbox" onClick={() => setSelectedImage(null)}>
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
          <img
            src={selectedImage}
            alt="Expanded case study screen"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
      {/*  SCROLL PROGRESS  */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      ></div>
      {/*  HERO SECTION  */}
      <motion.section
        className="hero-section"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
      >
        <span className="hero-badge">UX Case Study</span>
        <h1 className="hero-title">Digital Career Guidance Platform</h1>
        <p className="hero-description">
          A user-centered digital platform designed to help fresh graduates make
          confident career decisions through personalized guidance, skill
          assessments, career recommendations, and structured learning roadmaps.
        </p>
        <div className="hero-tags">
          <span className="tag">UX Design</span>
          <span className="tag">Case Study</span>
          <span className="tag">Career Guidance</span>
          <span className="tag">Accessibility</span>
        </div>
      </motion.section>
      {/*  PROJECT OVERVIEW  */}
      <AnimatedSection id="overview" className="content-section">
        <h2>Project Overview</h2>
        <p>
          <strong>Digital Career Guidance Platform</strong> is a UX design
          project focused on helping fresh graduates make better career
          decisions. The platform aims to understand graduates' challenges,
          provide personalized career guidance, identify skill gaps, and help
          users discover suitable career opportunities.
        </p>
        <div className="overview-grid">
          <div className="overview-card">
            <i className="fa-solid fa-compass"></i>
            <h3>Project Type</h3>
            <p>Digital Career Guidance Platform</p>
          </div>
          <div className="overview-card">
            <i className="fa-solid fa-user-graduate"></i>
            <h3>Target Users</h3>
            <p>Fresh Graduates</p>
          </div>
          <div className="overview-card">
            <i className="fa-solid fa-bullseye"></i>
            <h3>Primary Goal</h3>
            <p>Help graduates make confident career decisions.</p>
          </div>
          <div className="overview-card">
            <i className="fa-solid fa-road"></i>
            <h3>Core Focus</h3>
            <p>Personalized Guidance, Skill Insights & Career Roadmaps</p>
          </div>
        </div>
      </AnimatedSection>
      {/*  RESEARCH METHODS  */}
      <AnimatedSection id="research" className="content-section">
        <h2>Research Methods</h2>
        <div className="research-grid">
          <div className="research-card">
            <i className="fa-solid fa-comments"></i>
            <h3>User Interviews</h3>
            <p>
              Conducted interviews to understand graduates' career confusion,
              decision-making challenges, and guidance requirements.
            </p>
          </div>
          <div className="research-card">
            <i className="fa-solid fa-square-poll-vertical"></i>
            <h3>Surveys</h3>
            <p>
              Collected insights about users' career goals, skill gaps, and
              expectations from a career guidance platform.
            </p>
          </div>
          <div className="research-card">
            <i className="fa-solid fa-chart-column"></i>
            <h3>Competitor Analysis</h3>
            <p>
              Analyzed existing career platforms to identify their strengths,
              weaknesses, and opportunities for improvement.
            </p>
          </div>
          <div className="research-card">
            <i className="fa-solid fa-flask"></i>
            <h3>Usability Testing</h3>
            <p>
              Evaluated how easily users can navigate the platform and complete
              career-related tasks.
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/*  USER PERSONA  */}
      <AnimatedSection id="persona" className="content-section">
        <h2>User Persona</h2>
        <div className="persona-container">
          <div className="persona-header">
            <div className="persona-avatar">
              <i className="fa-solid fa-user"></i>
            </div>
            <div>
              <h3>Sara Ahmed</h3>
              <p>22 Years Old · Fresh Graduate</p>
            </div>
          </div>
          <div className="persona-background">
            <h3>Background</h3>
            <p>
              Recently graduated and looking for her first professional
              opportunity.
            </p>
          </div>
          <div className="persona-grid">
            {/* Goals */}
            <div className="persona-card">
              <i className="fa-solid fa-bullseye"></i>
              <h3>Goals</h3>
              <ul>
                <li>Find the right career path</li>
                <li>Understand required skills</li>
                <li>Discover suitable job opportunities</li>
                <li>Create a career growth plan</li>
              </ul>
            </div>
            {/* Pain Points */}
            <div className="persona-card">
              <i className="fa-solid fa-triangle-exclamation"></i>
              <h3>Pain Points</h3>
              <ul>
                <li>Confused about which career field to choose</li>
                <li>Doesn't know which skills are required</li>
                <li>Too much scattered information online</li>
                <li>Lacks personalized guidance</li>
              </ul>
            </div>
            {/* Needs */}
            <div className="persona-card">
              <i className="fa-solid fa-lightbulb"></i>
              <h3>Needs</h3>
              <ul>
                <li>Career recommendations based on interests and skills</li>
                <li>Skill assessment</li>
                <li>Learning roadmap</li>
                <li>Reliable career resources</li>
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>
      {/*  USER JOURNEY  */}
      <AnimatedSection id="journey" className="content-section">
        <h2>User Journey</h2>
        <div className="journey-container">
          <div className="journey-step">
            <span className="journey-number">01</span>
            <div>
              <i className="fa-solid fa-globe"></i>
              <h3>Open the Platform</h3>
              <p>User opens the Digital Career Guidance Platform.</p>
            </div>
          </div>
          <div className="journey-step">
            <span className="journey-number">02</span>
            <div>
              <i className="fa-solid fa-user-pen"></i>
              <h3>Create Profile</h3>
              <p>
                User adds education, skills, interests, and career goals to
                create a personalized profile.
              </p>
            </div>
          </div>
          <div className="journey-step">
            <span className="journey-number">03</span>
            <div>
              <i className="fa-solid fa-clipboard-check"></i>
              <h3>Complete Skill Assessment</h3>
              <p>
                User completes a skill assessment to understand strengths and
                areas that need improvement.
              </p>
            </div>
          </div>
          <div className="journey-step">
            <span className="journey-number">04</span>
            <div>
              <i className="fa-solid fa-compass"></i>
              <h3>Explore Career Recommendations</h3>
              <p>
                User explores personalized career recommendations based on their
                profile and interests.
              </p>
            </div>
          </div>
          <div className="journey-step">
            <span className="journey-number">05</span>
            <div>
              <i className="fa-solid fa-briefcase"></i>
              <h3>View Career Details</h3>
              <p>
                User views required skills, job roles, learning resources, and
                career growth opportunities.
              </p>
            </div>
          </div>
          <div className="journey-step">
            <span className="journey-number">06</span>
            <div>
              <i className="fa-solid fa-road"></i>
              <h3>Select Career Path</h3>
              <p>
                User selects a suitable career path and receives a personalized
                learning roadmap.
              </p>
            </div>
          </div>
          <div className="journey-step">
            <span className="journey-number">07</span>
            <div>
              <i className="fa-solid fa-chart-line"></i>
              <h3>Track Progress</h3>
              <p>
                User tracks progress, improves skills, and moves toward their
                career goals.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>
      {/*  KEY INSIGHTS  */}
      <AnimatedSection id="insights" className="content-section">
        <h2>Key Insights</h2>
        <div className="insights-grid">
          <div className="insight-card">
            <i className="fa-solid fa-user-check"></i>
            <h3>Personalized Guidance</h3>
            <p>
              Fresh graduates need personalized career advice instead of generic
              information.
            </p>
          </div>
          <div className="insight-card">
            <i className="fa-solid fa-chart-simple"></i>
            <h3>Understand Strengths</h3>
            <p>
              Users want to understand their strengths before choosing a career
              path.
            </p>
          </div>
          <div className="insight-card">
            <i className="fa-solid fa-map"></i>
            <h3>Clear Learning Roadmaps</h3>
            <p>
              Clear learning roadmaps can increase users' confidence and provide
              direction.
            </p>
          </div>
          <div className="insight-card">
            <i className="fa-solid fa-folder-open"></i>
            <h3>Organized Resources</h3>
            <p>
              Users prefer simple and organized career resources instead of
              scattered information.
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/*  EDGE CASES  */}
      <AnimatedSection id="edge-cases" className="content-section">
        <h2>Edge Cases</h2>
        <div className="edge-cases-grid">
          <div className="edge-case-card">
            <i className="fa-solid fa-circle-question"></i>
            <p>Users with no clear career interests</p>
          </div>
          <div className="edge-case-card">
            <i className="fa-solid fa-arrows-rotate"></i>
            <p>Users changing careers after graduation</p>
          </div>
          <div className="edge-case-card">
            <i className="fa-solid fa-laptop"></i>
            <p>Users with limited technical knowledge</p>
          </div>
          <div className="edge-case-card">
            <i className="fa-solid fa-graduation-cap"></i>
            <p>Users from different educational backgrounds</p>
          </div>
          <div className="edge-case-card">
            <i className="fa-solid fa-wifi"></i>
            <p>Users with limited internet access</p>
          </div>
        </div>
      </AnimatedSection>
      {/*  ACCESSIBILITY  */}
      <AnimatedSection id="accessibility" className="content-section">
        <h2>Accessibility Needs</h2>
        <div className="accessibility-grid">
          <div className="accessibility-card">
            <i className="fa-solid fa-language"></i>
            <h3>Simple Language</h3>
            <p>
              Use simple and clear language so information is easy to
              understand.
            </p>
          </div>
          <div className="accessibility-card">
            <i className="fa-solid fa-universal-access"></i>
            <h3>Screen Reader Support</h3>
            <p>
              Provide support for screen readers to make the platform accessible
              to users with visual difficulties.
            </p>
          </div>
          <div className="accessibility-card">
            <i className="fa-solid fa-circle-half-stroke"></i>
            <h3>High Color Contrast</h3>
            <p>
              Maintain sufficient color contrast for better readability and
              visual accessibility.
            </p>
          </div>
          <div className="accessibility-card">
            <i className="fa-solid fa-keyboard"></i>
            <h3>Keyboard Navigation</h3>
            <p>
              Allow users to navigate important platform features using a
              keyboard.
            </p>
          </div>
          <div className="accessibility-card">
            <i className="fa-solid fa-microphone"></i>
            <h3>Voice Assistance</h3>
            <p>
              Provide a voice assistance option to support users with different
              abilities.
            </p>
          </div>
          <div className="accessibility-card">
            <i className="fa-solid fa-icons"></i>
            <h3>Clear Instructions</h3>
            <p>
              Use easy-to-understand icons and instructions to guide users
              through the platform.
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/*  DEFINE PHASE  */}
      <AnimatedSection id="define" className="content-section">
        <div className="phase-label">Define Phase</div>
        <h2>Problem Statement</h2>
        <div className="statement-card">
          <i className="fa-solid fa-circle-exclamation"></i>
          <p>
            Fresh graduates often struggle to choose the right career path
            because they lack personalized guidance, knowledge of required
            skills, and a clear roadmap for professional growth.
          </p>
        </div>
      </AnimatedSection>
      {/*  HYPOTHESIS  */}
      <AnimatedSection id="hypothesis" className="content-section">
        <h2>Hypothesis Statement</h2>
        <div className="statement-card">
          <i className="fa-solid fa-lightbulb"></i>
          <p>
            We believe that a digital career guidance platform providing
            personalized career recommendations, skill assessments, and
            structured learning roadmaps will help fresh graduates make
            confident career decisions and prepare better for their professional
            journey.
          </p>
        </div>
      </AnimatedSection>
      {/*  VALUE PROPOSITION  */}
      <AnimatedSection id="value-proposition" className="content-section">
        <h2>Value Proposition</h2>
        <div className="value-proposition-card">
          <div className="value-icon">
            <i className="fa-solid fa-gem"></i>
          </div>
          <p>
            For fresh graduates who are confused about their career direction,
            the <strong>Digital Career Guidance Platform</strong> provides
            personalized guidance, skill insights, and career roadmaps to help
            them discover suitable career paths and achieve their professional
            goals.
          </p>
        </div>
      </AnimatedSection>
      {/*  IDEATE PHASE  */}
      <AnimatedSection id="ideate" className="content-section">
        <div className="phase-label">Ideate Phase</div>
        <h2>Competitive Audit</h2>
        <div className="competitive-intro">
          <p>
            I analyzed career guidance platforms such as
            <strong> LinkedIn, Coursera Career Academy, and Glassdoor </strong>
            to understand their strengths, weaknesses, and user experience.
            These platforms provide valuable career resources, job
            opportunities, and skill development options but still face
            challenges related to personalized guidance, unclear career paths,
            and difficulty identifying required skills.
          </p>
          <p>
            Some key issues identified included generic career recommendations,
            scattered learning resources, and limited support for fresh
            graduates who are unsure about their career direction.
          </p>
          <p>
            Based on these findings, the proposed design focuses on personalized
            career recommendations, skill gap analysis, and structured learning
            roadmaps to help graduates make confident career decisions.
          </p>
        </div>
        <div className="competitor-grid">
          <div className="competitor-card">
            <i className="fa-brands fa-linkedin"></i>
            <h3>LinkedIn</h3>
            <p>
              Provides professional networking, career opportunities, and job
              discovery.
            </p>
          </div>
          <div className="competitor-card">
            <i className="fa-solid fa-graduation-cap"></i>
            <h3>Coursera Career Academy</h3>
            <p>
              Provides learning resources and skill development opportunities
              for career growth.
            </p>
          </div>
          <div className="competitor-card">
            <i className="fa-solid fa-briefcase"></i>
            <h3>Glassdoor</h3>
            <p>
              Helps users discover jobs, companies, reviews, and career-related
              information.
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/*  HMW QUESTIONS  */}
      <AnimatedSection id="hmw" className="content-section">
        <h2>How Might We?</h2>
        <div className="hmw-grid">
          <div className="hmw-card">
            <span className="hmw-number">01</span>
            <i className="fa-solid fa-compass"></i>
            <p>
              How might we help fresh graduates discover the right career path
              easily?
            </p>
          </div>
          <div className="hmw-card">
            <span className="hmw-number">02</span>
            <i className="fa-solid fa-chart-line"></i>
            <p>
              How might we help users identify their skills and areas for
              improvement?
            </p>
          </div>
          <div className="hmw-card">
            <span className="hmw-number">03</span>
            <i className="fa-solid fa-road"></i>
            <p>
              How might we help graduates create a clear roadmap to achieve
              their career goals?
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/*  CRAZY EIGHTS  */}
      <AnimatedSection id="crazy-eights" className="content-section">
        <h2>Crazy Eights</h2>
        <p className="section-intro">
          During rapid ideation, multiple traditional and digital ways of
          finding career guidance were explored. These ideas helped identify
          possible solutions before selecting the final design direction.
        </p>
        <div className="crazy-grid">
          <div className="crazy-card">
            <i className="fa-solid fa-user-tie"></i>
            <span className="crazy-number">01</span>
            <h3>Career Advice</h3>
            <p>
              Students ask seniors or professionals for career advice and
              guidance.
            </p>
          </div>
          <div className="crazy-card">
            <i className="fa-solid fa-magnifying-glass"></i>
            <span className="crazy-number">02</span>
            <h3>Online Research</h3>
            <p>
              Graduates search different websites to find career information and
              opportunities.
            </p>
          </div>
          <div className="crazy-card">
            <i className="fa-solid fa-laptop-code"></i>
            <span className="crazy-number">03</span>
            <h3>Online Courses</h3>
            <p>
              Students use online courses to improve their skills and prepare
              for professional opportunities.
            </p>
          </div>
          <div className="crazy-card">
            <i className="fa-solid fa-users"></i>
            <span className="crazy-number">04</span>
            <h3>Career Communities</h3>
            <p>
              Graduates rely on social media communities for career suggestions
              and experiences.
            </p>
          </div>
          <div className="crazy-card">
            <i className="fa-solid fa-user-doctor"></i>
            <span className="crazy-number">05</span>
            <h3>Career Counseling</h3>
            <p>
              Students attend career counseling sessions to receive professional
              guidance.
            </p>
          </div>
          <div className="crazy-card">
            <i className="fa-solid fa-file-lines"></i>
            <span className="crazy-number">06</span>
            <h3>Resume & Job Search</h3>
            <p>
              Graduates create resumes and apply for jobs without proper career
              guidance.
            </p>
          </div>
          <div className="crazy-card">
            <i className="fa-solid fa-code-compare"></i>
            <span className="crazy-number">07</span>
            <h3>Compare Career Paths</h3>
            <p>
              Students manually compare different career paths to decide which
              option suits them.
            </p>
          </div>
          <div className="crazy-card">
            <i className="fa-solid fa-list-check"></i>
            <span className="crazy-number">08</span>
            <h3>Random Learning Resources</h3>
            <p>
              Users follow different learning resources without a structured
              plan or clear direction.
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/*  PAPER WIREFRAME  */}
      <AnimatedSection id="paper-wireframe" className="content-section">
        <h2>Paper Wireframe</h2>
        <p className="section-intro">
          Initial ideas were explored through paper wireframes to quickly test
          different layouts, navigation structures, and user flows before moving
          into digital wireframes.
        </p>
        <div className="wireframe-showcase">
          <div className="wireframe-image-wrapper">
            <img
              src={paperWireframe}
              alt="Digital Career Guidance Platform paper wireframe"
              onClick={() => setSelectedImage(paperWireframe)}
              className="wireframe-image"
            />
          </div>
        </div>
      </AnimatedSection>
      {/*  LOW-FIDELITY WIREFRAMES  */}
      <AnimatedSection id="low-fidelity" className="content-section">
        <h2>Low-Fidelity Wireframes</h2>
        <p className="section-intro">
          Low-fidelity wireframes were created to organize the main user flows,
          navigation, and content structure before moving to the final visual
          design.
        </p>
        <div className="wireframe-grid">
          <div className="wireframe-card">
            <img
              src={welcomeLowFidelity}
              alt="Welcome screen low-fidelity wireframe"
              onClick={() => setSelectedImage(welcomeLowFidelity)}
            />
            <h3>Welcome</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={careerAssessmentLowFidelity}
              alt="Career assessment low-fidelity wireframe"
              onClick={() => setSelectedImage(careerAssessmentLowFidelity)}
            />
            <h3>Career Assessment</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={careerRecommendationLowFidelity}
              alt="Career recommendation low-fidelity wireframe"
              onClick={() => setSelectedImage(careerRecommendationLowFidelity)}
            />
            <h3>Career Recommendation</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={careerDetailsLowFidelity}
              alt="Career details low-fidelity wireframe"
              onClick={() => setSelectedImage(careerDetailsLowFidelity)}
            />
            <h3>Career Details</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={roadmapLowFidelity}
              alt="Learning roadmap low-fidelity wireframe"
              onClick={() => setSelectedImage(roadmapLowFidelity)}
            />
            <h3>Learning Roadmap</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={homeLowFidelity}
              alt="Home screen low-fidelity wireframe"
              onClick={() => setSelectedImage(homeLowFidelity)}
            />
            <h3>Home</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={profileLowFidelity}
              alt="Profile screen low-fidelity wireframe"
              onClick={() => setSelectedImage(profileLowFidelity)}
            />
            <h3>Profile</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={settingLowFidelity}
              alt="Settings screen low-fidelity wireframe"
              onClick={() => setSelectedImage(settingLowFidelity)}
            />
            <h3>Settings</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={menuOpenLowFidelity}
              alt="Open menu low-fidelity wireframe"
              onClick={() => setSelectedImage(menuOpenLowFidelity)}
            />
            <h3>Open Menu</h3>
          </div>
        </div>
        <div className="prototype-button-container">
          <a
            href="https://www.figma.com/proto/XtRJeWQlB9n22AgqJhJ9Ss/Digital-Career-Guidance-Platform?node-id=1-2&t=e0AeolbjlDEUoPAu-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2"
            target="_blank"
            rel="noopener noreferrer"
            className="prototype-button"
          >
            <i className="fa-solid fa-arrow-up-right-from-square"></i>
            View Low Fidelity Prototype
          </a>
        </div>
      </AnimatedSection>
      {/*  HIGH-FIDELITY DESIGN  */}
      <AnimatedSection id="high-fidelity" className="content-section">
        <h2>High-Fidelity Design</h2>
        <p className="section-intro">
          The selected wireframe concepts were transformed into high-fidelity
          screens with a focus on visual hierarchy, accessibility, intuitive
          navigation, and a clear career guidance experience.
        </p>
        <div className="wireframe-grid">
          <div className="wireframe-card">
            <img
              src={welcomeHighFidelity}
              alt="Welcome screen high-fidelity design"
              onClick={() => setSelectedImage(welcomeHighFidelity)}
            />
            <h3>Welcome</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={careerAssessmentHighFidelity}
              alt="Career assessment high-fidelity design"
              onClick={() => setSelectedImage(careerAssessmentHighFidelity)}
            />
            <h3>Career Assessment</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={careerRecommendationHighFidelity}
              alt="Career recommendation high-fidelity design"
              onClick={() => setSelectedImage(careerRecommendationHighFidelity)}
            />
            <h3>Career Recommendation</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={careerDetailsHighFidelity}
              alt="Career details high-fidelity design"
              onClick={() => setSelectedImage(careerDetailsHighFidelity)}
            />
            <h3>Career Details</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={roadmapHighFidelity}
              alt="Learning roadmap high-fidelity design"
              onClick={() => setSelectedImage(roadmapHighFidelity)}
            />
            <h3>Learning Roadmap</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={homeHighFidelity}
              alt="Home screen high-fidelity design"
              onClick={() => setSelectedImage(homeHighFidelity)}
            />
            <h3>Home</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={profileHighFidelity}
              alt="Profile screen high-fidelity design"
              onClick={() => setSelectedImage(profileHighFidelity)}
            />
            <h3>Profile</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={settingHighFidelity}
              alt="Settings screen high-fidelity design"
              onClick={() => setSelectedImage(settingHighFidelity)}
            />
            <h3>Settings</h3>
          </div>
          <div className="wireframe-card">
            <img
              src={menuOpenHighFidelity}
              alt="Open menu high-fidelity design"
              onClick={() => setSelectedImage(menuOpenHighFidelity)}
            />
            <h3>Open Menu</h3>
          </div>
        </div>
        <div className="prototype-button-container">
          <a
            href="https://www.figma.com/proto/XtRJeWQlB9n22AgqJhJ9Ss/Digital-Career-Guidance-Platform?node-id=22-2&p=f&t=GQEapzzvNb9lZOPz-1&scaling=scale-down&content-scaling=fixed&page-id=21%3A441&starting-point-node-id=22%3A2"
            target="_blank"
            rel="noopener noreferrer"
            className="prototype-button"
          >
            <i className="fa-solid fa-arrow-up-right-from-square"></i>
            View High Fidelity Prototype
          </a>
        </div>
      </AnimatedSection>
      {/*  FINAL DESIGN DIRECTION  */}
      <AnimatedSection id="final-design" className="content-section">
        <h2>Final Design Direction</h2>
        <div className="final-design-card">
          <div className="final-design-icon">
            <i className="fa-solid fa-compass-drafting"></i>
          </div>
          <div>
            <h3>Personalized Career Guidance</h3>
            <p>
              The final design direction focuses on helping fresh graduates move
              from career confusion to a clear and structured career path
              through personalized recommendations, skill assessment, career
              details, and learning roadmaps.
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/*  PROJECT OUTCOME  */}
      <AnimatedSection id="outcome" className="content-section">
        <h2>Project Outcome</h2>
        <div className="outcome-grid">
          <div className="outcome-card">
            <i className="fa-solid fa-route"></i>
            <h3>Clear Career Direction</h3>
            <p>
              Helps graduates explore suitable career paths based on their
              interests and skills.
            </p>
          </div>
          <div className="outcome-card">
            <i className="fa-solid fa-chart-line"></i>
            <h3>Skill Awareness</h3>
            <p>
              Helps users understand their strengths and identify areas that
              need improvement.
            </p>
          </div>
          <div className="outcome-card">
            <i className="fa-solid fa-map"></i>
            <h3>Structured Roadmap</h3>
            <p>
              Provides a clear learning roadmap to help users progress toward
              their career goals.
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/*  KEY LEARNINGS  */}
      <AnimatedSection id="learnings" className="content-section">
        <h2>Key Learnings</h2>
        <div className="learnings-list">
          <div className="learning-item">
            <i className="fa-solid fa-magnifying-glass"></i>
            <p>
              Personalized guidance is more useful than generic career
              information for users who are unsure about their direction.
            </p>
          </div>
          <div className="learning-item">
            <i className="fa-solid fa-user-check"></i>
            <p>
              Understanding users' strengths and skill gaps can help them make
              more informed career decisions.
            </p>
          </div>
          <div className="learning-item">
            <i className="fa-solid fa-road"></i>
            <p>
              A structured learning roadmap can give users a clearer path toward
              their professional goals.
            </p>
          </div>
          <div className="learning-item">
            <i className="fa-solid fa-universal-access"></i>
            <p>
              Accessibility should be considered throughout the design process
              to create a more inclusive experience.
            </p>
          </div>
        </div>
      </AnimatedSection>
      {/*  FOOTER  */}
      <footer className="case-study-footer">
        <h2>Thank You for Reading</h2>
        <p>
          Thank you for exploring this UX case study. This project reflects my
          user-centered design process—from research and ideation to wireframes,
          high-fidelity design, and final career guidance experience.
        </p>
      </footer>
      {/*  IMAGE MODAL  */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <button
            className="modal-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
          <img
            src={selectedImage}
            alt="Full size preview"
            className="modal-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
      {/*  SCROLL TO TOP  */}
      {showScrollTop && (
        <button
          className="scroll-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          <i className="fa-solid fa-arrow-up"></i>
        </button>
      )}
    </div>
  );
}
export default CaseStudy;
