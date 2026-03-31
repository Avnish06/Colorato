import React, { Fragment, useState, useEffect } from 'react';
import { Link } from 'react-router-dom'
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import axios from 'axios';
import '../AboutUsPage/ModernDark.css';

const TeamPage = (props) => {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const { data } = await axios.get('/api/team');
                setTeams(data);
            } catch (error) {
                console.error('Error fetching team:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTeams();
    }, []);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <Fragment>
            <Header />
            <main className="page_content team-page-wrapper">
                <PageTitle pageTitle={'Team Members'} />
                
                {/* Premium Showcase Header */}
                <section className="team-page-header py-5">
                    <div className="container text-center py-4">
                        <span className="badge-aesthetic-team mb-3 d-inline-block">MEET OUR EXPERTS</span>
                        <h2 className="aesthetic-heading display-4 fw-bold mb-4">
                            The Visionaries Behind<br/>Colorato Global Innovations
                        </h2>
                        <p className="aesthetic-team-desc lead mx-auto mb-0" style={{ maxWidth: '800px' }}>
                            We are a passionate core team of innovators and strategists dedicated to turning your visionary ideas into world-class digital experiences. Get to know the leaders driving our success.
                        </p>
                    </div>
                </section>

                <section className="team_section pb-5">
                    <div className="container">
                        {loading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-primary"></div>
                            </div>
                        ) : (
                            <div className="row">
                                <div className="col-12">
                                    {teams.length > 0 ? (
                                        teams.map((team, tm) => (
                                            <div className={`team-showcase-card ${tm % 2 !== 0 ? 'reverse' : ''}`} key={tm}>
                                                <div className="showcase-image-wrapper">
                                                    <img src={team.image || team.tImg} alt={team.name} />
                                                </div>
                                                <div className="showcase-content">
                                                    <h4 className="showcase-role">{team.title}</h4>
                                                    <h3 className="showcase-name">
                                                        <Link onClick={ClickHandler} to={`/team-single/${team.slug}`} style={{color: 'inherit', textDecoration: 'none'}}>
                                                            {team.name}
                                                        </Link>
                                                    </h3>
                                                    <div className="showcase-divider"></div>
                                                    <p className="showcase-bio">
                                                        {team.bio || `With deep expertise in the tech and digital agency landscape, ${team.name} has been instrumental in driving innovation and operational excellence at Colorato.`}
                                                    </p>
                                                    <ul className="showcase-socials">
                                                        {team.socials?.linkedin && (
                                                            <li><a href={team.socials.linkedin} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin-in"></i></a></li>
                                                        )}
                                                        {team.socials?.twitter && (
                                                            <li><a href={team.socials.twitter} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-twitter"></i></a></li>
                                                        )}
                                                        {team.socials?.github && (
                                                            <li><a href={team.socials.github} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-github"></i></a></li>
                                                        )}
                                                    </ul>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center py-5">
                                            <h3>Our team is currently growing!</h3>
                                            <p className="text-muted">Check back soon to see our updated roster.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <CtaSection />
            <Footer />
            <Scrollbar />

        </Fragment>
    )
};
export default TeamPage;
