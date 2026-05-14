import ProjectLayout from '../../components/ProjectLayout.jsx'

export default function UrbanDecorPage() {
  return (
    <ProjectLayout
      title="Urban Decor"
      year="2024"
      liveUrl="https://urban-decor.netlify.app/"
      githubUrl="https://github.com/shubhranshux/urban-decor.git"
      imageSrc="/projects/urbandecor.png"
      imageAlt="Urban Decor — Fullstack furniture selling platform"
      overview="Urban Decor is a comprehensive, full-stack e-commerce platform dedicated to selling premium furniture. It provides a seamless shopping experience for buyers while offering powerful management tools for administrators and moderators. I built this platform to feature a robust role-based access control system, ensuring secure and tailored interfaces for different user types. By integrating AWS Cognito for authentication and AWS S3 for media storage, the application delivers high performance, security, and scalability to handle a large inventory of high-quality furniture."
      technologies={['React', 'Node.js', 'AWS S3', 'AWS Cognito', 'Tailwind CSS', 'MongoDB']}
      features={[
        'Role-based access control (Admin, Moderator, Buyer)',
        'Secure user authentication and authorization using AWS Cognito',
        'Scalable image and media storage with AWS S3',
        'Comprehensive product inventory management',
        'Responsive and modern e-commerce UI design',
        'Shopping cart and seamless checkout experience',
      ]}
      themeColor="#f59e0b" // Amber/Orange to match furniture/decor vibes
    />
  )
}
