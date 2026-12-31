import StatusPage from '@/components/site/StatusPage';

export default function UnauthorizedPage() {
  return (
    <StatusPage
      code="403"
      title="You don’t have access to this page"
      message="Sign in with an account that has permission, or head back to the site."
      primary={{ href: '/user/login', label: 'Sign in' }}
      secondary={{ href: '/', label: 'Back to home' }}
    />
  );
}
