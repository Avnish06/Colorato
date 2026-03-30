import React from 'react';
import { Link } from 'react-router-dom';
import { Fade } from 'react-awesome-reveal';
import blogs from '../../api/blogs';
import './BlogSectionPremium.css';

const BlogSectionPremium = () => {
    const ClickHandler = () => {
        window.scrollTo(10, 0);
    };

    return (
        <section className="blog_section_premium">
            <div className="container">
                <div className="row justify-content-center mb-5">
                    <div className="col-lg-7 text-center">
                        <Fade direction="up" triggerOnce>
                            <span className="badge bg-orange-subtle text-orange mb-3 px-3 py-2 rounded-pill fw-bold">OUR LATEST INSIGHTS</span>
                            <h2 className="section_title_premium">
                                Exploring Our <span>Modern</span> <br /> 
                                Knowledge Hub
                            </h2>
                        </Fade>
                    </div>
                </div>

                <div className="row g-4">
                    {blogs.slice(0, 3).map((blog, index) => (
                        <div className="col-lg-4 col-md-6" key={blog.id}>
                            <Fade direction="up" delay={index * 100} triggerOnce>
                                <div className="premium_blog_card">
                                    <div className="premium_blog_image">
                                        <div className="blog_badge">{blog.thumb}</div>
                                        <Link onClick={ClickHandler} to={`/blog-single/${blog.slug}`}>
                                            <img src={blog.screens} alt={blog.title} />
                                        </Link>
                                    </div>
                                    <div className="premium_blog_content">
                                        <div className="premium_blog_meta">
                                            <span><i className="fa-regular fa-calendar-days me-1"></i> {blog.create_at}</span>
                                            <span><i className="fa-regular fa-comments me-1"></i> {blog.comment} Comments</span>
                                        </div>
                                        <h3 className="premium_blog_title">
                                            <Link onClick={ClickHandler} to={`/blog-single/${blog.slug}`}>
                                                {blog.title}
                                            </Link>
                                        </h3>
                                        <Link onClick={ClickHandler} to={`/blog-single/${blog.slug}`} className="read_more_premium">
                                            Read Full Article <i className="fa-solid fa-arrow-right"></i>
                                        </Link>
                                    </div>
                                </div>
                            </Fade>
                        </div>
                    ))}
                </div>

                <div className="row mt-5">
                    <div className="col-12 text-center">
                        <Fade direction="up" delay={400} triggerOnce>
                            <Link onClick={ClickHandler} to="/blog" className="btn btn-outline-orange px-5 py-3 rounded-pill fw-bold">
                                View All Articles
                            </Link>
                        </Fade>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogSectionPremium;
