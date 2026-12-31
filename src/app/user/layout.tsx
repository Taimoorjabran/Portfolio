import SiteNavbar from '@/components/site/SiteNavbar';

// Every account page (sign in, sign up, forgot and reset password) gets the site navbar.
export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteNavbar />
      {children}
    </>
  );
}
