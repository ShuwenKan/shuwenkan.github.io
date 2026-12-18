export const profile = {
  name: 'Shuwen Kan',
  position: 'Ph.D. Candidate in Computer Science',
  university: 'Fordham University',
  scholarUrl: 'https://scholar.google.com/citations?user=OPBypkkAAAAJ&hl=en',
  linkedinUrl: 'https://www.linkedin.com/in/shuwen-kan-89510b1a7',
  about:
    'I develop compilers and benchmarks for reliable, scalable quantum computing. My work connects quantum error correction with the problem of running larger programs across multiple processors.',
}

export const research = [
  {
    id: 'fault-tolerant-quantum-computing',
    tabLabel: 'Fault tolerance',
    title: 'Fault-tolerant quantum computing',
    description: 'I benchmark logical operations under hardware-inspired noise and study how decoders, compilers, and architectures affect their cost.',
    papers: [
      {
        title: 'FTPrimitiveBench: A Benchmark Suite For Logical Computation Under Hardware-Motivated and Biased Noise Models',
        shortTitle: 'FTPrimitiveBench',
        description: 'Benchmarking logical computation under hardware-motivated and biased noise.',
        url: 'https://arxiv.org/abs/2605.04049',
      },
      {
        title: 'FTCircuitBench: A Benchmark Suite for Fault-Tolerant Quantum Compilation and Architecture',
        venue: 'ACM Transactions on Quantum Computing · 2026',
        url: 'https://doi.org/10.1145/3858421',
      },
      {
        title: 'Demonstration of Logical Error Suppression in a Surface Code Memory on a Cloud-Accessible IBM Superconducting Processor',
        venue: 'arXiv:2610.23840 · 2026',
        url: 'https://arxiv.org/abs/2610.23840',
      },
      {
        title: 'Calibration-Conditioned Featurewise Linear Modulation Decoders for Low-Latency Decoding of Quantum Error Correction Evaluated on IBM Repetition-Code Experiments',
        venue: 'Physical Review Research · 2026',
        url: 'https://doi.org/10.1103/ftdh-t3yg',
      },
      {
        title: 'SPARO: Surface-code Pauli-based Architectural Resource Optimization for Fault-tolerant Quantum Computing',
        venue: 'arXiv:2504.21854 · 2025',
        url: 'https://arxiv.org/abs/2504.21854',
      },
    ],
  },
  {
    id: 'distributed-quantum-systems',
    tabLabel: 'Distributed systems',
    title: 'Distributed quantum systems',
    description: 'I design how quantum circuits are partitioned, routed, and scheduled across processors and study how those processors work with classical systems.',
    papers: [
      {
        title: 'Q-STEP: Scaling Distributed Quantum Execution via Depth-Aware Workload Decomposition',
        shortTitle: 'Q-STEP',
        description: 'Depth-aware workload decomposition for distributed quantum execution.',
        venue: 'Future Generation Computer Systems · 2027',
        url: 'https://doi.org/10.1016/j.future.2026.108959',
      },
      {
        title: 'S2PAR: Scalable Surface Code Ancilla Routing Card for Distributed Fault-Tolerant Quantum Computing',
        shortTitle: 'S2PAR',
        description: 'A surface-code ancilla routing architecture for distributed fault-tolerant systems.',
        venue: 'ICPP · 2026',
        url: 'https://doi.org/10.1145/3832810.3832924',
      },
      {
        title: 'HybridQC: Hardware-Grounded Simulation of Tightly Integrated Hybrid Quantum-Classical Systems',
        venue: 'ACM ATC · 2026',
        url: 'https://doi.org/10.1145/3828523.3857132',
      },
      {
        title: 'Circuit Folding: Scalable and Graph-Based Circuit Cutting via Modular Structure Exploitation',
        venue: 'IEEE/ACM ICCAD · 2025',
        url: 'https://doi.org/10.1109/ICCAD66269.2025.11240933',
      },
      {
        title: 'Scalable Circuit Cutting and Scheduling in a Resource-Constrained and Distributed Quantum System',
        venue: 'IEEE International Conference on Quantum Computing and Engineering (QCE) · 2024',
        url: 'https://doi.org/10.1109/QCE60285.2024.00127',
      },
    ],
  },
]

export const experience = [
  {
    organization: 'Fordham University',
    role: 'Distinguished Research Fellowship',
    period: '2026–2027',
  },
  {
    organization: 'Pacific Northwest National Laboratory',
    role: 'Ph.D. Intern, Quantum Computing',
    period: 'Since 2025',
  },
  {
    organization: 'NVIDIA',
    role: 'Quantum Computing Software Intern',
    period: 'Summer 2026',
  },
]

