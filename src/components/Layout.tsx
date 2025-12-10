import { Outlet, NavLink } from "react-router-dom";

export default function Layout() {
  

 

  return (
    <div className="layout">
      <nav className="fixed top-0 left-0 w-full flex justify-around p-4 bg-gray-800 z-50">
        <NavLink to="/" >Home</NavLink>
        <NavLink to="/login" >Login</NavLink>
        <NavLink to="/login" >Login</NavLink>
        <NavLink to="/login" >Login</NavLink>
        <NavLink to="/login" >Login</NavLink>

        {/* <button className="menu-btn" onClick={openMenu(true)}>Toggle</button> */}

      </nav>

      <main className="content" style={{ marginTop: '60px', padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  );
}
