'use client';

import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

export default function ContactSection() {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    emailjs
      .sendForm('service_lh1i6dd', 'template_3bdyaj5', form.current!, {
        publicKey: 'tlSjZDUPHCdCM4slC',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          setIsSubmitting(false);
          setSubmitStatus('success');
          if (form.current) {
            form.current.reset();
          }
        },
        (error) => {
          console.log('FAILED...', error.text);
          setIsSubmitting(false);
          setSubmitStatus('error');
        },
      );
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-brand-green text-white px-4 py-2">Get In</span>
            <span className="bg-brand-dark text-brand-light px-4 py-2 ml-2">Touch</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a project in mind? Let's work together to bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div>
                <label htmlFor="user_name" className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="user_name"
                  name="user_name"
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-green"
                />
              </div>

              <div>
                <label htmlFor="user_email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="user_email"
                  name="user_email"
                  required
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-green"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Your message..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-green resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-brand-green text-white font-semibold rounded-lg hover:bg-brand-green/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-100 text-green-700 rounded-lg">
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-100 text-red-700 rounded-lg">
                  Something went wrong. Please try again.
                </div>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
              <div className="space-y-4">
                <ContactItem
                  label="Email"
                  value="affan4321@gmail.com"
                  href="mailto:affan4321@gmail.com"
                />
              </div>
            </div>

            {/* <div>
              <h3 className="text-2xl font-bold mb-4">Social Media</h3>
              <div className="flex flex-wrap gap-4">
                <SocialLink
                  platform="LinkedIn"
                  href="https://www.linkedin.com/in/sheikhmuhammadaffan/"
                  color="bg-blue-600"
                />
                <SocialLink
                  platform="Instagram"
                  href="https://www.instagram.com/smaffan92/"
                  color="bg-pink-600"
                />
                <SocialLink
                  platform="Facebook"
                  href="https://www.facebook.com/smaffan92/"
                  color="bg-blue-600"
                />
              </div>
            </div> */}

            <div>
              <h3 className="text-2xl font-bold mb-4">Professional Profiles</h3>
              <div className="space-y-3">
                <ProfileLink
                  platform="LinkedIn"
                  href="https://www.linkedin.com/in/sheikhmuhammadaffan/"
                  username="@sheikhmuhammadaffan"
                />
                <ProfileLink
                  platform="Instagram"
                  href="https://www.instagram.com/smaffan92/"
                  username="@smaffan92"
                />
                <ProfileLink
                  platform="Facebook"
                  href="https://www.facebook.com/smaffan92/"
                  username="@smaffan92"   
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-600 mb-1">{label}</p>
      {href ? (
        <a
          href={href}
          className="text-lg font-semibold text-brand-green hover:underline"
        >
          {value}
        </a>
      ) : (
        <p className="text-lg font-semibold">{value}</p>
      )}
    </div>
  );
}

function SocialLink({ platform, href, color }: { platform: string; href: string; color: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${color} text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity`}
    >
      {platform}
    </a>
  );
}

function ProfileLink({ platform, href, username }: { platform: string; href: string; username: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
    >
      <span className="font-semibold">{platform}</span>
      <span className="text-gray-600">{username}</span>
    </a>
  );
}
