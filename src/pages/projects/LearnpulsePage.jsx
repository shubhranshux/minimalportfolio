import ProjectLayout from '../../components/ProjectLayout.jsx'

export default function LearnpulsePage() {
  return (
    <ProjectLayout
      title="Learnpulse"
      year="2024"
      liveUrl="https://learn-pulse-dusky.vercel.app/"
      githubUrl="https://github.com/shubhranshux/learn-pulse.git"
      imageSrc="/projects/learnpulse.png"
      imageAlt="Learnpulse — Course selling platform"
      overview="A comprehensive course selling platform designed for both students and instructors. Learnpulse offers a seamless learning experience, enabling educators to create and manage courses while providing students with an intuitive interface to browse, purchase, and consume educational content. I built this platform from the ground up, focusing on a robust backend and a highly responsive, modern frontend."
      technologies={['React', 'Express.js', 'MongoDB', 'Cloudinary', 'Razorpay', 'Tailwind CSS']}
      features={[
        'Dedicated student and instructor dashboards',
        'Secure video hosting and streaming via Cloudinary',
        'Seamless payment integration with Razorpay',
        'Responsive and modern UI with Tailwind CSS',
        'Course creation and management tools',
        'Progress tracking for students',
      ]}
      themeColor="#6366f1" // Indigo
    />
  )
}
