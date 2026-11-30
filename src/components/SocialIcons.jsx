import React from 'react';

export function GithubIcon({ className = "w-4 h-4" }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon({ className = "w-4 h-4" }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function LeetcodeIcon({ className = "w-4 h-4" }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.874 5.874 0 0 0 .349 1.017 5.938 5.938 0 0 0 4.82 3.588 5.79 5.79 0 0 0 3.721-.861l3.908-3.821a1.378 1.378 0 0 0 .011-1.944 1.378 1.378 0 0 0-1.945-.01l-3.901 3.815a3.03 3.03 0 0 1-2.02.58 3.125 3.125 0 0 1-2.528-1.895 3.197 3.197 0 0 1-.167-1.464 3.155 3.155 0 0 1 .632-1.39l3.813-4.083 4.887-5.234a1.374 1.374 0 0 0-.968-2.408zm-2.88 10.51a1.375 1.375 0 0 0-.97 2.348l2.96 2.96a1.375 1.375 0 0 0 1.944-1.944l-2.96-2.96a1.37 1.37 0 0 0-.974-.404zm5.794-5.292a1.374 1.374 0 0 0-.97 2.348l5.244 5.244a1.375 1.375 0 0 0 1.944-1.944l-5.244-5.244a1.37 1.37 0 0 0-.974-.404z" />
    </svg>
  );
}
