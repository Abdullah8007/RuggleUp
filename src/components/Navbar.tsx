import logo from "@/assets/logoruggleNew11.png"

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-center h-16 sm:h-20">
        <a href="https://www.ruggleup.com/" className="font-display text-xl sm:text-2xl font-bold text-foreground tracking-wider">
          <img src={logo} alt="" className="logo" />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
