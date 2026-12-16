import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import App from '../App';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';
import {
  contactApi,
  experienceApi,
  profileApi,
  projectsApi,
  skillsApi,
} from '../services/api';

vi.mock('../services/api', async () => {
  const actual = await vi.importActual<typeof import('../services/api')>('../services/api');
  return {
    ...actual,
    profileApi: {
      ...actual.profileApi,
      get: vi.fn(),
    },
    projectsApi: {
      ...actual.projectsApi,
      list: vi.fn(),
    },
    skillsApi: {
      ...actual.skillsApi,
      list: vi.fn(),
    },
    experienceApi: {
      ...actual.experienceApi,
      list: vi.fn(),
    },
    contactApi: {
      ...actual.contactApi,
      submit: vi.fn(),
    },
  };
});

function renderApp(initialPath = '/') {
  window.history.pushState({}, '', initialPath);
  return render(
    <ThemeProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </ThemeProvider>
  );
}

describe('Portfolio App', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(profileApi.get).mockResolvedValue({
      name: 'Aryan Paghadal',
      initials: 'AP',
      headline: 'Full Stack MERN Developer & MCA Student',
      roles: ['MERN Stack Developer'],
      tagline: 'Building full-stack MERN applications.',
      availabilityText: 'Available for opportunities',
      bio: ['MCA student at VNSGU.'],
      currentFocus: 'MERN & Gen AI',
      email: 'aryanpaghadal3@gmail.com',
      phone: '+91 8780885454',
      location: 'Surat, Gujarat, India',
      githubUrl: 'https://github.com/aryanpaghadal03',
      linkedinUrl: 'https://www.linkedin.com/in/aryan-paghadal-299b00337/',
      resumeUrl: '/resume.pdf',
      heroTechStack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
      stats: [{ value: '4+', label: 'Major Projects', icon: 'code' }],
      whatIDo: [{ title: 'MERN Apps', description: 'Full-stack apps', icon: 'code' }],
      education: [{ degree: 'MCA', institution: 'VNSGU', period: 'Pursuing' }],
      certifications: [{ title: 'IBM Gen AI', issuer: 'IBM SkillsBuild', year: '2026' }],
    });

    vi.mocked(projectsApi.list).mockResolvedValue([
      {
        _id: 'p1',
        title: "Friend's Brand – Clothing E-Commerce Platform",
        shortDescription: 'MERN fashion e-commerce platform',
        description: 'Full-stack e-commerce platform with Razorpay and JWT.',
        technologies: ['React', 'Node.js', 'MongoDB'],
        category: 'web',
        githubUrl: 'https://github.com/aryanpaghadal03',
        liveUrl: 'https://friends-brand-store.vercel.app',
        imageUrl: '/projects/friends-brand.svg',
        featured: true,
        order: 1,
        isOngoing: false,
      },
      {
        _id: 'p2',
        title: 'Flare – Android Social Media Application',
        shortDescription: 'Android social app with Firebase',
        description: 'Twitter-inspired Android app.',
        technologies: ['Java', 'Firebase'],
        category: 'mobile',
        githubUrl: 'https://github.com/aryanpaghadal03',
        liveUrl: '',
        imageUrl: '/projects/flare.svg',
        featured: false,
        order: 2,
        isOngoing: false,
      },
    ]);

    vi.mocked(skillsApi.list).mockResolvedValue([
      { _id: 's1', name: 'React', category: 'frontend', proficiency: 92, yearsOfExperience: 2, order: 1 },
      { _id: 's2', name: 'Node.js', category: 'backend', proficiency: 88, yearsOfExperience: 2, order: 1 },
    ]);

    vi.mocked(experienceApi.list).mockResolvedValue([
      {
        _id: 'e1',
        company: 'IBM SkillsBuild & AICTE',
        position: 'Gen AI & Cloud Computing Intern',
        location: 'Remote',
        type: 'internship',
        description: 'Completed intensive Gen AI and Cloud Computing internship.',
        technologies: ['Generative AI', 'Cloud Computing'],
        startDate: '2026-06',
        endDate: '2026-07',
        isCurrent: false,
        order: 1,
      },
    ]);

    vi.mocked(contactApi.submit).mockResolvedValue({
      _id: 'm1',
      name: 'Test Sender',
      email: 'sender@example.com',
      subject: 'Hello Aryan',
      message: 'Testing the live MERN contact form submission.',
      status: 'unread',
      createdAt: new Date().toISOString(),
    });
  });

  it('applies dark theme, exposes resume download, filters projects, and opens modal', async () => {
    renderApp('/');

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(screen.queryByRole('link', { name: /Admin/i })).not.toBeInTheDocument();

    const downloadLinks = screen.getAllByRole('link', { name: /Download Resume/i });
    expect(downloadLinks[0]).toHaveAttribute('href', '/api/resume');
    expect(downloadLinks[0]).toHaveAttribute('download', 'Aryan_Paghadal_Resume.pdf');

    await waitFor(() => {
      expect(screen.getByText(/Friend's Brand/i)).toBeInTheDocument();
      expect(screen.getByText(/Flare – Android Social Media Application/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Mobile' }));
    expect(screen.queryByText(/Friend's Brand/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Flare – Android Social Media Application/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/Flare – Android Social Media Application/i));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('validates and submits the contact form via API', async () => {
    renderApp('/');

    await waitFor(() => {
      expect(screen.getByLabelText('Name')).toBeInTheDocument();
    });

    fireEvent.input(screen.getByLabelText('Name'), { target: { value: 'Test Sender' } });
    fireEvent.input(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'sender@example.com' },
    });
    fireEvent.input(screen.getByLabelText('Subject'), { target: { value: 'Hello Aryan' } });
    fireEvent.input(screen.getByLabelText('Message'), {
      target: { value: 'Testing the live MERN contact form submission.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(contactApi.submit).toHaveBeenCalledWith({
        name: 'Test Sender',
        email: 'sender@example.com',
        subject: 'Hello Aryan',
        message: 'Testing the live MERN contact form submission.',
      });
    });
  });
});
