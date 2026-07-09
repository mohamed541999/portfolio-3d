const config = {
  title: "Mohamed Leil | Junior DevOps Engineer",

  description: {
    long:
      "Junior DevOps Engineer passionate about Linux, Docker, Kubernetes, Terraform, Ansible, GitHub Actions, CI/CD, and cloud-native technologies. Explore my portfolio, hands-on projects, and continuous learning journey in DevOps.",

    short:
      "Junior DevOps Engineer specializing in Linux, Docker, Kubernetes, Terraform, CI/CD, and cloud-native technologies.",
  },

  keywords: [
    "Mohamed Leil",
    "Portfolio",
    "Junior DevOps Engineer",
    "DevOps",
    "Linux",
    "Docker",
    "Kubernetes",
    "Terraform",
    "Ansible",
    "GitHub Actions",
    "CI/CD",
    "Git",
    "Bash",
    "Cloud",
    "Infrastructure as Code",
  ],

  author: "Mohamed Leil",

  email: "drloofy@gmail.com",

  phone: "+201091790918",

  location: "Cairo, Egypt",

  // Update this after deploying your portfolio
  // TODO: Replace with production Vercel domain after deployment
  site: "",

  // GitHub
  githubUsername: "mohamed541999",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },

  social: {
    twitter: "https://x.com/Laile_44",

    linkedin:
      "https://www.linkedin.com/in/mohamed-laile-4104263b3",

    instagram:
      "https://www.instagram.com/m__laile",

    facebook:
      "https://www.facebook.com/share/1DC5tS32Ld/",

    github: "https://github.com/mohamed541999",
  },
};

export { config };