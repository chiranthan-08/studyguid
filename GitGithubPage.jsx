import React from 'react';
import { GitBranch, ExternalLink, Terminal } from 'lucide-react';
import { PROFILE_LINKS } from '../data/profileLinks';
import { BrandLogo } from '../components/BrandIcons';

const GIT_CONCEPTS = [
  { term: 'Version Control', desc: 'A system that records changes to files over time so you can recall specific versions, compare edits, and collaborate without overwriting each other’s code.' },
  { term: 'Repository (Repo)', desc: 'The project folder tracked by Git, containing all source files and the complete `.git` commit history.' },
  { term: 'Commit', desc: 'A saved snapshot of your staged changes with a unique ID (hash) and a short descriptive message.' },
  { term: 'Push & Pull', desc: '`git push` uploads your local commits to a remote repository (like GitHub); `git pull` fetches and merges remote updates into your local branch.' },
  { term: 'Clone', desc: 'Downloads an entire remote repository and its commit history onto your computer (`git clone <url>`).' },
  { term: 'Branch', desc: 'An isolated line of development (e.g., `feature/login`) allowing you to build features safely without breaking `main`.' },
  { term: 'Merge', desc: 'Combines changes from one branch back into another (for example, merging `feature/login` into `main`).' },
  { term: 'Pull Request (PR)', desc: 'A GitHub workflow proposal asking teammates to review your branch changes before merging them into the target branch.' },
  { term: 'Fork', desc: 'Creates your own independent copy of someone else’s GitHub repository under your account—essential for open-source contributions.' },
  { term: 'GitHub Actions', desc: 'GitHub’s built-in CI/CD automation platform that automatically runs tests, linters, or deployments whenever you push or open a PR.' },
];

const GIT_COMMANDS = [
  { cmd: 'git init', desc: 'Initialize a new local Git repository in the current folder.' },
  { cmd: 'git clone <repo-url>', desc: 'Copy an existing remote repository to your local machine.' },
  { cmd: 'git status', desc: 'Inspect modified, untracked, and staged files.' },
  { cmd: 'git add .', desc: 'Stage all modified and new files for the next commit.' },
  { cmd: 'git commit -m "Add login API"', desc: 'Save a permanent snapshot with a clear commit message.' },
  { cmd: 'git branch -b feature/ui', desc: 'Create and switch to a new feature branch (`git checkout -b`).' },
  { cmd: 'git push -u origin main', desc: 'Push local commits to the remote `origin` repository.' },
  { cmd: 'git pull origin main', desc: 'Download and merge the latest commits from GitHub.' },
  { cmd: 'git merge feature/ui', desc: 'Merge changes from `feature/ui` into your current branch.' },
  { cmd: 'git log --oneline', desc: 'View a compact summary of recent commits.' },
];

const WORKFLOW_STEPS = [
  'Create Project',
  'Initialize Git',
  'Add Files',
  'Commit',
  'Push to GitHub',
  'Create Pull Request',
  'Merge',
];

export default function GitGithubPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 05 · Engineering Core</div>
        <h1 className="chapter-title">Git and GitHub</h1>
        <p className="chapter-subtitle">
          Master version control, collaborative branching, Pull Requests, and automated workflows—the
          non-negotiable foundation of every software team.
        </p>
      </header>

      {/* What is Git vs GitHub */}
      <section className="section-block">
        <div className="card-grid-2">
          <div className="handbook-card tinted">
            <h2 className="card-title">What is Git?</h2>
            <p className="card-text">
              Git is a free, open-source <strong>distributed version control system</strong> running
              locally on your machine. It tracks every edit, lets you roll back mistakes, and enables
              parallel feature branches offline.
            </p>
          </div>
          <div className="handbook-card tinted">
            <h2 className="card-title">What is GitHub?</h2>
            <p className="card-text">
              GitHub is a <strong>cloud-based hosting platform</strong> for Git repositories. It
              adds collaboration tools: Pull Requests, Issue tracking, Code Reviews, GitHub Pages,
              and GitHub Actions CI/CD.
            </p>
          </div>
        </div>

        <div className="callout-box highlight">
          <strong>Key Difference &amp; Why Developers Use Them:</strong> Git is the local{' '}
          <em>tool</em> that tracks code history; GitHub is the online <em>platform</em> where you
          back up repositories, collaborate with teammates, contribute to open source, and showcase
          your engineering portfolio to recruiters.
        </div>
      </section>

      {/* Workflow Diagram */}
      <section className="section-block">
        <h2 className="section-heading">
          <GitBranch size={20} color="#B69B76" />
          <span>Standard Git &amp; GitHub Workflow</span>
        </h2>
        <div className="workflow-diagram" aria-label="Git workflow diagram">
          {WORKFLOW_STEPS.map((step, idx) => (
            <React.Fragment key={step}>
              <div className="workflow-step">{step}</div>
              {idx < WORKFLOW_STEPS.length - 1 && (
                <span className="workflow-arrow" aria-hidden="true">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Core Concepts */}
      <section className="section-block">
        <h2 className="section-heading">Core Concepts Every Student Should Know</h2>
        <div className="card-grid">
          {GIT_CONCEPTS.map((c) => (
            <div key={c.term} className="handbook-card">
              <h3 className="card-title">{c.term}</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Essential Commands */}
      <section className="section-block">
        <h2 className="section-heading">
          <Terminal size={20} color="#B69B76" />
          <span>Useful Basic Git Commands</span>
        </h2>
        <div className="table-wrapper">
          <table className="handbook-table">
            <thead>
              <tr>
                <th style={{ width: '38%' }}>Command</th>
                <th>What It Does</th>
              </tr>
            </thead>
            <tbody>
              {GIT_COMMANDS.map((item) => (
                <tr key={item.cmd}>
                  <td><code className="inline-code">{item.cmd}</code></td>
                  <td>{item.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom-Right GitHub Profile Corner */}
      <div className="github-corner-wrapper">
        <a
          href={PROFILE_LINKS.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="github-corner-card"
          title={`Open GitHub Profile: ${PROFILE_LINKS.githubHandle}`}
        >
          <BrandLogo brand="github" size={28} />
          <div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Connect on GitHub
            </div>
            <div style={{ fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <span>GitHub Profile: {PROFILE_LINKS.githubHandle}</span>
              <ExternalLink size={14} />
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
