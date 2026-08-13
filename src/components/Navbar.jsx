import {Link} from 'react-router-dom';
export default function Navbar(){
    return(
        <nav style={{ padding: '1rem', background: '#333', color: '#fff', display: 'flex', gap: '1rem'}}>
            <Link to="/" style={{color:'#fff', textDecoration: 'none'}}>Home</Link>
            <Link to="/shop" style={{color: '#fff', textDecoration: 'none'}}>Shop</Link>
        </nav>
    );
}