import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MapPin, Phone, Send, ArrowRight, Copy } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../ui/SocialIcons';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import Card from '../ui/Card';
import { useToast } from '../../context/ToastContext';
import { useProfile, useSubmitContact } from '../../hooks/usePortfolio';
import { getErrorMessage } from '../../services/api';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Please enter a valid email address'),
  subject: z.string().trim().min(5, 'Subject must be at least 5 characters'),
  message: z.string().trim().min(20, 'Message must be at least 20 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

function Contact() {
  const { success: showSuccess, error: showError } = useToast();
  const { data: profile } = useProfile();
  const submitContact = useSubmitContact();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const email = profile?.email || 'aryanpaghadal3@gmail.com';
  const location = profile?.location || 'Surat, Gujarat, India';
  const phone = profile?.phone || '+91 8780885454';

  const contactInfo = [
    { icon: Mail, label: 'Email', value: email, href: `mailto:${email}` },
    { icon: MapPin, label: 'Location', value: location, href: null },
    { icon: Phone, label: 'Phone', value: phone, href: `tel:${phone.replace(/\s+/g, '')}` },
  ];

  const socialLinks = [
    {
      href: profile?.githubUrl || 'https://github.com/aryanpaghadal03',
      label: 'GitHub',
      icon: GithubIcon,
    },
    {
      href: profile?.linkedinUrl || 'https://www.linkedin.com/in/aryan-paghdal-299b00337',
      label: 'LinkedIn',
      icon: LinkedinIcon,
    },
    profile?.twitterUrl
      ? { href: profile.twitterUrl, label: 'Twitter', icon: TwitterIcon }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      showSuccess('Email Copied', `${email} copied to clipboard.`);
    } catch {
      showError('Copy Failed', `Please email ${email} directly.`);
    }
  };

  const onSubmit = async (data: ContactFormData) => {
    try {
      await submitContact.mutateAsync(data);
      showSuccess('Message Sent!', "Thank you for reaching out. I'll get back to you soon.");
      reset();
    } catch (err) {
      showError('Failed to Send', getErrorMessage(err, 'Please try again or email me directly.'));
    }
  };

  return (
    <section id="contact" className="section bg-[#0e0e11] border-t border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-12">
            <span className="section-eyebrow mb-2">Contact</span>
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">
              Open to software engineering internships, full-stack projects, and collaboration.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="p-6 sm:p-7">
                <h3 className="text-lg font-bold text-zinc-100 mb-3">Contact Details</h3>
                <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                  Reach out directly via email, phone, or social links — or send a message using the form.
                </p>

                <div className="space-y-3">
                  {contactInfo.map((item) =>
                    item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-4 p-3.5 rounded-lg bg-[#0a0a0b] border border-zinc-800 hover:border-amber-500/50 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-4 h-4 text-amber-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase text-zinc-500">{item.label}</p>
                          <p className="text-sm text-zinc-100 font-medium break-all">{item.value}</p>
                        </div>
                      </a>
                    ) : (
                      <div
                        key={item.label}
                        className="flex items-center gap-4 p-3.5 rounded-lg bg-[#0a0a0b] border border-zinc-800"
                      >
                        <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-4 h-4 text-amber-400" />
                        </div>
                        <div>
                          <p className="font-mono text-[11px] uppercase text-zinc-500">{item.label}</p>
                          <p className="text-sm text-zinc-100 font-medium">{item.value}</p>
                        </div>
                      </div>
                    )
                  )}
                </div>

                <div className="mt-5 pt-5 border-t border-zinc-800 flex items-center justify-between gap-3">
                  <div className="flex gap-2">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-lg bg-[#0a0a0b] border border-zinc-800 flex items-center justify-center text-zinc-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                  <Button type="button" variant="secondary" size="sm" onClick={copyEmail}>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Email
                  </Button>
                </div>
              </Card>

              <Card className="p-6 sm:p-7 border-amber-500/30 bg-[#151310]">
                <h3 className="text-lg font-bold text-zinc-100 mb-2">Direct Email</h3>
                <p className="text-sm text-zinc-300 mb-5 leading-relaxed">
                  Prefer sending an email straight from your mail client?
                </p>
                <a href={`mailto:${email}`} className="btn btn-primary w-full py-2.5 text-sm">
                  Email {email}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-8 h-full">
                <h3 className="text-lg font-bold text-zinc-100 mb-6">Send a Message</h3>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      label="Name"
                      placeholder="Your name"
                      error={errors.name?.message}
                      {...register('name')}
                      autoComplete="name"
                    />
                    <Input
                      label="Email"
                      placeholder="you@example.com"
                      type="email"
                      error={errors.email?.message}
                      {...register('email')}
                      autoComplete="email"
                    />
                  </div>

                  <Input
                    label="Subject"
                    placeholder="What's this about?"
                    error={errors.subject?.message}
                    {...register('subject')}
                  />

                  <Textarea
                    label="Message"
                    placeholder="Tell me about your project, idea, or opportunity..."
                    rows={6}
                    error={errors.message?.message}
                    {...register('message')}
                  />

                  <Button
                    type="submit"
                    className="w-full sm:w-auto"
                    isLoading={submitContact.isPending}
                  >
                    {submitContact.isPending ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
