import React from 'react'
import Bg from '../../images/hero/breadcumb.jpg'


const PageTitle = (props) => {
    return (
        <section className="page_banner_section text-center position-relative overflow-hidden" style={{ 
            backgroundImage: `linear-gradient(135deg, rgba(0, 68, 235, 0.9) 0%, rgba(11, 17, 32, 0.95) 100%), url(${Bg})`,
            padding: '120px 0',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}>
            <div className="container position-relative z-1">
                <div className="page_title_badge mb-4 animate__animated animate__fadeInDown">
                    <span className="badge rounded-pill bg_orange_premium px-4 py-2 text-uppercase fw-bold" style={{ backgroundColor: '#f97316', fontSize: '13px', letterSpacing: '1px' }}>
                        {props.pageTop} {props.pagesub}
                    </span>
                </div>
                <h1 className="display-3 fw-black text-white mb-0 animate__animated animate__zoomIn" style={{ fontWeight: 900, textShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
                    {props.pageTitle}
                </h1>
            </div>
            {/* Decorative elements */}
            <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '200px', height: '200px', background: 'rgba(249, 115, 22, 0.1)', filter: 'blur(50px)', borderRadius: '50%' }}></div>
        </section>
    )
}

export default PageTitle;
