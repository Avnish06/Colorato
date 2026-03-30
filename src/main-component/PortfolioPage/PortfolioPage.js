import React, { Fragment, useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle';
import Scrollbar from '../../components/scrollbar/scrollbar';
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import axios from 'axios';
import { Fade, Slide } from "react-awesome-reveal";

const PortfolioPage = (props) => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState('all');

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/portfolio');
                setProjects(data);
            } catch (error) {
                console.error('Error fetching projects:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    const handleFilterClick = (filter) => {
        setActiveFilter(filter);
    }

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(project => project.category === activeFilter);

    const categories = ['all', ...new Set(projects.map(p => p.category))];

    return (
        <Fragment>
            <div className="portfolio_theme_premium">
                <Header />
                <main className="page_content">
                    <PageTitle pageTitle={'Our Impactful Projects'} />

                    <section className="portfolio_section py-5">
                        <div className="container py-lg-5">
                            <div className="text-center mb-5">
                                <Fade direction="up" cascade triggerOnce>
                                    <div className="portfolio_badge mb-3">
                                        <span className="dot"></span> Case Studies
                                    </div>
                                    <h2 className="display-4 fw-black text-dark mb-4">
                                        Innovative solutions for <span className="text_blue">Modern Challenges</span>
                                    </h2>
                                    <p className="text-muted max-700 mx-auto body-lg">
                                        Explore our diverse portfolio of successful projects across healthcare, education, and various industry sectors.
                                    </p>
                                </Fade>
                            </div>

                            <div className="filter_elements_nav mb-5">
                                <Fade direction="up" triggerOnce delay={200}>
                                    <ul className="unordered_list justify-content-center filter_pills">
                                        {categories.map((cat, index) => (
                                            <li 
                                                key={index}
                                                className={activeFilter === cat ? 'active' : ''} 
                                                onClick={() => handleFilterClick(cat)}
                                            >
                                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                            </li>
                                        ))}
                                    </ul>
                                </Fade>
                            </div>

                            {loading ? (
                                <div className="text-center py-5">
                                    <div className="spinner-border text-primary"></div>
                                </div>
                            ) : (
                                <div className="filter_elements_wrapper row g-4">
                                    {filteredProjects.length > 0 ? (
                                        filteredProjects.map((project, index) => (
                                            <div className="col-lg-6" key={index}>
                                                <Slide direction="up" triggerOnce delay={index * 100}>
                                                    <div className="portfolio_card_new group">
                                                        <div className="portfolio_image_container">
                                                            <img src={project.image} alt={project.title} className="portfolio_img" />
                                                            <div className="portfolio_overlay">
                                                                <div className="overlay_content text-center">
                                                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary rounded-pill px-4 me-2">
                                                                        <i className="fa-solid fa-link me-2"></i> Live Demo
                                                                    </a>
                                                                    <Link onClick={ClickHandler} to={`/portfolio_details/${project.slug}`} className="btn btn-light rounded-pill px-4">
                                                                        Details
                                                                    </Link>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="portfolio_info p-4">
                                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                                <span className="category_tag">{project.category}</span>
                                                                <div className="project_meta small text-muted">
                                                                    <i className="fa-solid fa-calendar-days me-1"></i> {new Date(project.createdAt).getFullYear()}
                                                                </div>
                                                            </div>
                                                            <h3 className="project_name_v2 mb-3">
                                                                <a href={project.url} target="_blank" rel="noopener noreferrer">
                                                                    {project.title}
                                                                </a>
                                                            </h3>
                                                            <p className="project_desc_v2 mb-4 line-clamp-2">{project.description}</p>
                                                            <div className="project_footer d-flex flex-wrap gap-2">
                                                                {project.thumb1 && <span className="badge-outline">{project.thumb1}</span>}
                                                                {project.thumb2 && <span className="badge-outline">{project.thumb2}</span>}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Slide>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="col-12 text-center py-5">
                                            <h3 className="text-muted">No projects found in this category.</h3>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </section>

                    <CtaSection />
                </main>
                <Footer />
                <Scrollbar />
import './PortfolioPage.css';
            </div>
        </Fragment>
    )
};

export default PortfolioPage;
