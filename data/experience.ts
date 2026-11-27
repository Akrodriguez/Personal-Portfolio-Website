export type Experience = {
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string;
  achievements: string[];
  technologies: string[];
};

export const experience: Experience[] = [
  {
    role: "High Performance Computing (HPC) Summer Intern",
    company: "Jaypee Institute of Information Technology (JIIT)",
    location: "Noida, India",
    duration: "June 2026 – July 2026",
    description:
      "Developed HPC-MedVision, an end-to-end medical image segmentation pipeline on the Ramanujan Universe Supercomputer using OpenMP, CUDA, and PyTorch U-Net, executing large-scale training and inference jobs via PBS Professional.",
    achievements: [
      "Accelerated MRI preprocessing (loading, resizing, normalization, histogram computation) using OpenMP across 32 threads, achieving up to 6× speedup over sequential CPU execution.",
      "Implemented custom CUDA kernels for Gaussian Blur, Histogram Equalization, and Sobel Edge Detection for GPU-accelerated image enhancement.",
      "Trained and evaluated a PyTorch U-Net segmentation model on the LGG MRI dataset (110 patients, 3,929 slice–mask pairs), achieving 0.698 Dice Score and 0.536 IoU.",
      "Scheduled and benchmarked multi-core CPU and NVIDIA GPU workloads using PBS Professional to optimize cluster resource utilization.",
    ],
    technologies: [
      "CUDA",
      "OpenMP",
      "PyTorch",
      "C++",
      "Python",
      "PBS Professional",
      "Linux",
    ],
  },
  {
    role: "Data Science Intern",
    company: "The Developers Arena",
    location: "Remote",
    duration: "January 2026 – February 2026",
    description:
      "Applied Python-based data engineering, exploratory analysis, and supervised machine learning workflows to structured real-world datasets.",
    achievements: [
      "Built reproducible data cleaning, preprocessing, and feature transformation pipelines using Pandas and NumPy.",
      "Trained and evaluated classification and regression models with Scikit-Learn using cross-validation and task-appropriate metrics.",
      "Conducted exploratory data analysis to surface distributions, anomalies, and actionable patterns.",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-Learn"],
  },
];
