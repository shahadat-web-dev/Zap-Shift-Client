import Logo from '../../../components/Logo/Logo';
import { Link, NavLink } from 'react-router';
import useAuth from '../../../hooks/useAuth';

const Navbar = () => {

  const { user, logOut } = useAuth();
  const handleLogOut = () => {
    logOut()
      .then()
      .catch(error => {
        console.log(error);

      })
  }

  const links = (
    <>
      <li>
        <NavLink
          to="/services"
          className={({ isActive }) =>
            isActive ? "nav-active" : "nav-link"
          }
        >
          Services
        </NavLink>
      </li>

      

      <li>
        <NavLink
          to="/send-parcel"
          className={({ isActive }) =>
            isActive ? "nav-active" : "nav-link"
          }
        >
          Send Parcel
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/rider"
          className={({ isActive }) =>
            isActive ? "nav-active" : "nav-link"
          }
        >
          Be a Rider
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/coverage"
          className={({ isActive }) =>
            isActive ? "nav-active" : "nav-link"
          }
        >
          Coverage
        </NavLink>
      </li>
      
      {
        user && <>
          <li>
            <NavLink
              to="/dashboard/my-parcels"
              className={({ isActive }) =>
                isActive ? "nav-active" : "nav-link"
              }
            >
              My Parcels
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? "nav-active" : "nav-link"
              }
            >
              Dashboard
            </NavLink>
          </li>

        </>
      }
      <li>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-active" : "nav-link"
          }
        >
          About Us
        </NavLink>
      </li>
    </>
  );
  return (
    <div>
      <div className="navbar md:rounded-xl bg-base-100 md:mb-12 p-4 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              {links}
            </ul>
          </div>
          <span className="text-xl">
            <Logo />
          </span>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {links}
          </ul>
        </div>
        <div className="navbar-end">
          {
            user ? <a onClick={handleLogOut} className="btn font-bold">Sing Out</a> : <Link className="btn font-bold" to='/login'>Sing in</Link>
          }
          <Link className="btn btn-primary mx-4 text-black font-bold" to='/rider'>Be a Rider</Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;