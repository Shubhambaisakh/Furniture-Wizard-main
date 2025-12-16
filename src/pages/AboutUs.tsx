
import Layout from "@/components/layout/Layout";
import { HeroSection } from "@/components/ui/hero-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { OptimizedImage } from "@/components/ui/optimized-image";

const AboutUs = () => {
  return (
    <Layout>
      <HeroSection
        title="About Shubham Baisakh"
        subtitle="Computer Science Student & Aspiring Developer"
        backgroundImage="/lovable-uploads/ca8b310e-1143-40ef-a0e2-ba0cb1813938.png"
      />

      {/* Welcome Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <SectionHeading 
              title="Welcome to My Portfolio" 
              subtitle="Passionate about Technology and Problem-Solving"
            />
            
            <p className="text-lg text-center mb-10">
              I am a fourth-year/final year B.Tech student in Computer Science and Engineering with a strong interest in technology, coding, and problem-solving. I have successfully completed projects that enabled me to implement my technical skills in real-world environments, improving my programming, teamwork, and application skills. I'm a fast learner, highly motivated, and always keen to learn new technologies and tools.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Craftsmanship Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="glass-card p-8 rounded-lg bg-white/10 backdrop-blur-sm border border-white/30 shadow-lg relative overflow-hidden">
                <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-resin-blue opacity-10"></div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">My Vision</h2>
                <p className="text-gray-600 mb-6 relative z-10">
                  My aspiration is to develop as a programmer, work on impactful projects, and keep enhancing my skills. With a positive attitude and strong work ethic, I am eager to be part of a dynamic organization where I can utilize my skills, learn from seasoned professionals, and help create innovative solutions.
                </p>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Technical Expertise</h2>
                <p className="text-gray-600 relative z-10">
                  I specialize in Java, JavaScript, Python, C++, MySQL, and MongoDB. I have hands-on experience with modern web technologies including React, Node.js, Express, Socket.io, and tools like Vite, Bun, and TypeScript. My projects demonstrate my ability to build full-stack applications and integrate advanced features.
                </p>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <OptimizedImage 
                src="/lovable-uploads/0ff33cf4-2703-4c3b-8c94-0bbd1a527396.png" 
                alt="Craftsmanship in resin furniture"
                className="rounded-lg shadow-lg w-full h-auto" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability & Process Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <OptimizedImage 
                src="/lovable-uploads/259375d5-63bb-4c1a-be27-08bf75e2cf58.png" 
                alt="Sustainable materials for resin furniture"
                className="rounded-lg shadow-lg w-full h-auto" 
              />
            </div>
            
            <div>
              <div className="glass-card p-8 rounded-lg bg-white/10 backdrop-blur-sm border border-white/30 shadow-lg relative overflow-hidden">
                <div className="absolute -left-20 -top-20 w-64 h-64 rounded-full bg-resin-green opacity-10"></div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Education</h2>
                <p className="text-gray-600 mb-6 relative z-10">
                  Currently pursuing B.Tech. in Computer Science and Engineering at Parul University (2022-2026) with a CGPA of 6.50/10. Completed 12th grade with 64.40% and 10th grade with 77% from CBSE board.
                </p>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Interests</h2>
                <p className="text-gray-600 relative z-10">
                  Outside of coding, I enjoy playing football and guitar. These hobbies help me relax and bring creativity to my work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients & Why Choose Us Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="glass-card p-8 rounded-lg bg-white/10 backdrop-blur-sm border border-white/30 shadow-lg relative overflow-hidden">
                <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-resin-amber opacity-10"></div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">My Projects</h2>
                <p className="text-gray-600 mb-6 relative z-10">
                  I have worked on several projects including SingleSufer (a ride-sharing app for campuses), The Furniture Wizard (an e-commerce platform with 3D model integration), and The German Cuisine (a responsive recipe website). These projects showcase my ability to work with modern technologies and deliver functional applications.
                </p>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Certifications & Achievements</h2>
                <ul className="text-gray-600 list-disc pl-5 space-y-2 relative z-10">
                  <li>Java Programming Certification (28/30)</li>
                  <li>Computer Networks Certification (52/100)</li>
                  <li>AI Engineer Certification (48/50)</li>
                  <li>Active participation in seminars on Tableau and Cybersecurity</li>
                </ul>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <OptimizedImage 
                src="/lovable-uploads/f8ec4bff-6896-465a-8910-3c3bbbe58654.png" 
                alt="Elegant resin dining table"
                className="rounded-lg shadow-lg w-full h-auto" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-resin-blue text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Connect?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            I'm always open to new opportunities, collaborations, and learning experiences. Feel free to reach out for projects, internships, or just to chat about technology.
          </p>
          <Button 
            asChild
            size="lg"
            variant="outline" 
            className="border-white text-white hover:bg-white hover:text-resin-blue"
          >
            <a href="/contact">Contact Me</a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default AboutUs;
