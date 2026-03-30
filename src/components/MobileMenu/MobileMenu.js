import React, { Fragment, useState } from 'react';
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Collapse from "@mui/material/Collapse";
import { Link } from "react-router-dom";

const menus = [
  {
    id: 1,
    title: 'Home',
    link: '/',
  },
  {
    id: 3,
    title: 'About us',
    link: '/about',
    submenu: [
      { id: 31, title: 'Our Company', link: '/about' },
      { id: 32, title: 'Founder Message', link: '/about#founder' },
      { id: 33, title: 'Vision & Mission', link: '/about#vision' },
      { id: 34, title: 'Core Values', link: '/about#values' },
      { id: 35, title: 'Our Team', link: '/team' },
    ]
  },
  {
    id: 4,
    title: 'Services',
    link: '/service',
    submenu: [
      { id: 41, title: 'UI/UX Designing', link: '/service' },
      { id: 42, title: 'Website Development', link: '/service' },
      { id: 43, title: 'Digital Marketing', link: '/service' },
      { id: 44, title: 'SEO & Content Marketing', link: '/service' },
      { id: 45, title: 'Graphics Designing', link: '/service' },
      { id: 46, title: 'Software Development', link: '/service-s1' },
    ]
  },
  {
    id: 89,
    title: 'Blog',
    link: '/blog',
  }
];

const RenderSubMenu = ({ submenu, level = 1 }) => {
  const [openIds, setOpenIds] = useState([]);

  const toggleOpen = (id) => {
    setOpenIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <List className={`subMenu level-${level}`}>
      {submenu.map((item) => (
        <Fragment key={item.id}>
          <ListItem>
            {item.submenu ? (
              <div onClick={() => toggleOpen(item.id)} style={{ cursor: 'pointer', width: '100%' }}>
                {item.title}
                <i className={openIds.includes(item.id) ? 'fa fa-angle-up' : 'fa fa-angle-down'} style={{ float: 'right' }}></i>
              </div>
            ) : (
              <Link to={item.link} className="active">
                {item.title}
              </Link>
            )}
          </ListItem>
          {item.submenu && (
            <Collapse in={openIds.includes(item.id)} timeout="auto" unmountOnExit>
              <RenderSubMenu submenu={item.submenu} level={level + 1} />
            </Collapse>
          )}
        </Fragment>
      ))}
    </List>
  );
};

const MobileMenu = () => {
  const [openId, setOpenId] = useState(0);

  const ClickHandler = () => {
    window.scrollTo(10, 0);
  };

  return (
    <ul
      className="main_menu_list clearfix"
      style={{
        maxHeight: '100dvh',
        overflowY: 'auto',
        padding: '1rem',
        backgroundColor: '#fff'
      }}
    >
      {menus.map((item, index) => (
        <ListItem className={item.id === openId ? 'active' : null} key={index}>
          {item.submenu ? (
            <Fragment>
              <p onClick={() => setOpenId(item.id === openId ? 0 : item.id)} style={{ cursor: 'pointer' }}>
                {item.title}
                <i className={item.id === openId ? 'fa fa-angle-up' : 'fa fa-angle-down'}></i>
              </p>
              <Collapse in={item.id === openId} timeout="auto" unmountOnExit>
                <RenderSubMenu submenu={item.submenu} />
              </Collapse>
            </Fragment>
          ) : (
            <Link className="active" to={item.link} onClick={ClickHandler}>
              {item.title}
            </Link>
          )}
        </ListItem>
      ))}
    </ul>
  );
};

export default MobileMenu;
