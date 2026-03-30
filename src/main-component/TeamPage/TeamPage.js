import React, { Fragment, useState, useEffect } from 'react';
import { Link } from 'react-router-dom'
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import axios from 'axios';

const TeamPage = (props) => {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/team');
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
            <main className="page_content">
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

            <style jsx>{`
                .team-page-header {
                    background: linear-gradient(to bottom, #f8fafc, #ffffff);
                }
                .badge-aesthetic-team {
                    background: rgba(59, 130, 246, 0.1);
                    color: #3b82f6;
                    padding: 8px 16px;
                    border-radius: 100px;
                    font-size: 14px;
                    font-weight: 700;
                    letter-spacing: 1px;
                }
                .team-showcase-card {
                    display: flex;
                    align-items: center;
                    gap: 60px;
                    margin-bottom: 80px;
                    background: #fff;
                    border-radius: 30px;
                    overflow: hidden;
                    box-shadow: 0 20px 50px rgba(0,0,0,0.05);
                    transition: all 0.4s ease;
                }
                .team-showcase-card:hover {
                    box-shadow: 0 30px 60px rgba(59, 130, 246, 0.1);
                }
                .team-showcase-card.reverse {
                    flex-direction: row-reverse;
                }
                .showcase-image-wrapper {
                    flex: 1;
                    max-width: 500px;
                }
                .showcase-image-wrapper img {
                    width: 100%;
                    height: 500px;
                    object-fit: cover;
                }
                .showcase-content {
                    flex: 1;
                    padding: 40px;
                }
                .showcase-role {
                    color: #3b82f6;
                    font-weight: 700;
                    font-size: 16px;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    margin-bottom: 15px;
                }
                .showcase-name {
                    font-size: 42px;
                    font-weight: 800;
                    margin-bottom: 25px;
                    color: #0f172a;
                }
                .showcase-divider {
                    width: 80px;
                    height: 4px;
                    background: #3b82f6;
                    margin-bottom: 30px;
                    border-radius: 2px;
                }
                .showcase-bio {
                    font-size: 18px;
                    line-height: 1.8;
                    color: #64748b;
                    margin-bottom: 35px;
                }
                .showcase-socials {
                    display: flex;
                    gap: 15px;
                    list-style: none;
                    padding: 0;
                }
                .showcase-socials a {
                    width: 45px;
                    height: 45px;
                    background: #f1f5f9;
                    color: #0f172a;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                    text-decoration: none;
                }
                .showcase-socials a:hover {
                    background: #3b82f6;
                    color: #fff;
                    transform: translateY(-5px);
                }
                @media (max-width: 991px) {
                    .team-showcase-card, .team-showcase-card.reverse {
                        flex-direction: column;
                        gap: 0;
                    }
                    .showcase-image-wrapper {
                        max-width: 100%;
                    }
                    .showcase-image-wrapper img {
                        height: 400px;
                    }
                }
            `}</style>
        </Fragment>
    )
};
export default TeamPage;
