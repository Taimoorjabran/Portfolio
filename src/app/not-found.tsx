import StatusPage from '@/components/site/StatusPage';

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      title="This page doesn’t exist"
      message="The link may be broken or the page may have moved."
      primary={{ href: '/', label: 'Back to home' }}
      secondary={{ href: '/#contact', label: 'Contact me' }}
    />
  );
}
