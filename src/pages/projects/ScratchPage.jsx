import ProjectLayout from '../../components/ProjectLayout.jsx'

export default function ScratchPage() {
  return (
    <ProjectLayout
      title="Scratch"
      year="2024"
      liveUrl="https://scratchthenotetaking.netlify.app/"
      githubUrl="https://github.com/shubhranshux/notes-server"
      imageSrc="/projects/scratch.png"
      imageAlt="Scratch — A simple note-taking app"
      overview="Scratch is a full-stack, serverless note-taking application designed for simplicity and speed. Built with modern web technologies, it allows users to securely create, manage, and store their notes in the cloud. I developed this application to challenge myself with AWS Serverless architecture, ensuring high availability, scalability, and secure user authentication. For the database layer, I heavily utilized Amazon DynamoDB to efficiently store and retrieve note data with low latency, designing the partition and sort keys for optimized query performance."
      technologies={['React', 'Tailwind CSS', 'Serverless Framework', 'AWS Cognito', 'AWS S3', 'Amazon DynamoDB']}
      features={[
        'Secure user authentication with AWS Cognito',
        'Serverless backend API for scalable performance',
        'NoSQL data storage using Amazon DynamoDB',
        'File attachments support with AWS S3',
        'Responsive and clean UI built with Tailwind CSS',
        'Fast and reliable note management',
      ]}
      themeColor="#38bdf8" // Sky blue
    />
  )
}
