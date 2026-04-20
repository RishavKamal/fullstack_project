import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
 const { pathname } = useLocation();

 useEffect(() => {
 // Scroll the window if it's a global scrolling page
 window.scrollTo(0, 0);
 // Scroll the inner container if we are inside the authenticated layout
 const container = document.getElementById('scroll-container');
 if (container) {
 container.scrollTo(0, 0);
 }
 }, [pathname]);

 return null;
};

export default ScrollToTop;
