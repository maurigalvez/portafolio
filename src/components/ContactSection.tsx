import { Mail } from "lucide-react";
import { siteConfig, socialLinks } from "@/lib/data";
import { Github, Linkedin, Instagram } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-12">
            Get In Touch
          </h2>
        </AnimatedSection>

        <AnimatedSection>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            <Mail size={18} />
            Email Me
          </a>
          <p className="mt-4 text-gray-600 dark:text-gray-300 select-all">
            {siteConfig.email}
          </p>
        </AnimatedSection>

        <AnimatedSection className="mt-12">
          <div className="flex justify-center gap-4">
            {socialLinks.map((link) => {
              const Icon = socialIcons[link.icon];
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
                  aria-label={link.name}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
