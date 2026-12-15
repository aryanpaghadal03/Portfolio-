import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  contactApi,
  experienceApi,
  profileApi,
  projectsApi,
  skillsApi,
} from '../services/api';
import type { ContactFormInput } from '../types';

export const portfolioKeys = {
  profile: ['profile'] as const,
  projects: ['projects'] as const,
  skills: ['skills'] as const,
  experience: ['experience'] as const,
  messages: ['contact-messages'] as const,
};

export const useProfile = () =>
  useQuery({
    queryKey: portfolioKeys.profile,
    queryFn: profileApi.get,
  });

export const useProjects = (category?: string) =>
  useQuery({
    queryKey: [...portfolioKeys.projects, category || 'all'],
    queryFn: () => projectsApi.list(category && category !== 'all' ? { category } : undefined),
  });

export const useSkills = () =>
  useQuery({
    queryKey: portfolioKeys.skills,
    queryFn: () => skillsApi.list(),
  });

export const useExperience = () =>
  useQuery({
    queryKey: portfolioKeys.experience,
    queryFn: experienceApi.list,
  });

export const useSubmitContact = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ContactFormInput) => contactApi.submit(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: portfolioKeys.messages });
    },
  });
};
