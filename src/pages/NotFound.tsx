
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.6px] text-sky">Page not found</p>
      <h1 className="text-[56px] font-bold leading-[62px] tracking-[-1.5px]">404</h1>
      <Link to="/" className="btn-primary">
        Return to Home
      </Link>
    </main>
  );
};

export default NotFound;
