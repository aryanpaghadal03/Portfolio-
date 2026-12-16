import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MapPin, Phone, Send, ArrowRight, Copy } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../ui/SocialIcons';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import CornerFrame from '../ui/CornerFrame';
import { useToast } from '../../context/ToastContext';
import { useProfile, useSubmitContact } from '../../hooks/usePortfolio';
import { getErrorMessage } from '../../services/api';
import { formatLinkedinUrl } from '../../utils/profileFormat';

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
      href: formatLinkedinUrl(profile?.linkedinUrl),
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
    <section id="contact" className="section border-t border-white/10">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <span className="section-eyebrow">05 // Contact</span>
            <h2 className="section-title">Initiate A Conversation</h2>
            <p className="section-subtitle">
              Open to software engineering internships, full-stack MERN projects, and collaboration.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <CornerFrame className="p-6 sm:p-7 space-y-6 bg-black/60 backdrop-blur-lg">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.24em] text-white">
                    Direct Coordinates
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    Reach out via email, phone, or channels — or leave a note using the message terminal.
                  </p>
                </div>

                <div className="grid gap-px border border-white/15 bg-white/15">
                  {contactInfo.map((item) =>
                    item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-4 bg-black/70 p-4 transition-colors hover:bg-white/[0.05]"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 bg-black/75">
                          <item.icon className="h-4 w-4 text-white" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                            {item.label}
                          </p>
                          <p className="break-all text-sm text-white">{item.value}</p>
                        </div>
                      </a>
                    ) : (
                      <div key={item.label} className="flex items-center gap-4 bg-black/70 p-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 bg-black/75">
                          <item.icon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                            {item.label}
                          </p>
                          <p className="text-sm text-white">{item.value}</p>
                        </div>
                      </div>
                    )
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-5">
                  <div className="flex gap-2">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black/75 text-white/75 transition-colors hover:border-white hover:text-white"
                        aria-label={social.label}
                      >
                        <social.icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                  <Button type="button" variant="secondary" size="sm" onClick={copyEmail}>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </Button>
                </div>
              </CornerFrame>

              <CornerFrame className="p-6 sm:p-7 bg-black/60 backdrop-blur-lg">
                <h3 className="font-mono text-xs uppercase tracking-[0.24em] text-white">
                  Direct Mail Client
                </h3>
                <p className="mt-2 mb-5 text-sm leading-relaxed text-white/60">
                  Prefer sending a message directly from your mail application?
                </p>
                <a href={`mailto:${email}`} className="btn btn-primary w-full py-3">
                  Email {email}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </CornerFrame>
            </div>

            <div className="lg:col-span-7">
              <CornerFrame className="h-full p-6 sm:p-8 bg-black/60 backdrop-blur-lg">
                <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.24em] text-white">
                  Send a Message
                </h3>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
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
                    className="w-full sm:w-auto px-7 py-3.5"
                    isLoading={submitContact.isPending}
                  >
                    {submitContact.isPending ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </Button>
                </form>
              </CornerFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
