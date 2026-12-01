export type ProjectStatus = 'public-code' | 'academic-private' | 'live-demo';

export type ProjectCategory =
  | 'biometrics'
  | 'security'
  | 'ml'
  | 'nlp'
  | 'audio'
  | 'astrophysics'
  | 'systems'
  | 'data'
  | 'music';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectBody {
  problem: string;
  approach: string;
  architecture: string;
  results: string;
  limits: string;
}

export interface ProjectLinks {
  code?: string;
  demo?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  status: ProjectStatus;
  stage?: string;
  featured: boolean;
  metrics: ProjectMetric[];
  body: ProjectBody;
  links: ProjectLinks;
}

export const categoryLabels: Record<ProjectCategory, string> = {
  biometrics: 'Biometrics',
  security: 'Security',
  ml: 'Machine Learning',
  nlp: 'NLP',
  audio: 'Audio / MIR',
  astrophysics: 'Astrophysics',
  systems: 'Systems',
  data: 'Data',
  music: 'Music Theory',
};

export const projects: Project[] = [
  {
    slug: 'echoes-of-planck',
    title: 'Echoes of Planck — Quantum Bounce & Spacetime Curvature',
    category: 'astrophysics',
    summary:
      "A real-time 3D simulation of a collapsing star, from event-horizon formation through a Planck-density quantum bounce, contrasting Einstein's classical singularity with Rovelli's Loop Quantum Gravity rebound — with a scrubbable timeline, a dual relativistic clock, and a cinematic guided tour.",
    stack: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'GLSL', 'Tailwind CSS', 'GSAP'],
    status: 'live-demo',
    featured: false,
    metrics: [
      { label: 'Timeline', value: '4-phase, scrubbable' },
      { label: 'Particles', value: '13k, GPU-driven' },
      { label: 'Physics modes', value: 'GR vs. LQG' },
    ],
    body: {
      problem:
        "Popular explanations of black holes tend to stop at the event horizon, and the idea that general relativity and loop quantum gravity actually predict different endings for a collapsing star — a singularity versus a bounce — rarely gets shown, only described. The goal was to make that divergence something you can scrub through and compare directly, not just read about.",
      approach:
        "The whole simulation is driven by one normalized timeline value t ∈ [0,1], mapped through a mode-dependent radius curve (radiusAtTime) shared by every visual: the spacetime grid's funnel depth, the event horizon's scale, the accretion disc's intensity, and the HUD's live readouts all read the same number, so nothing can drift out of sync. A physics-mode switch (Einstein vs. Rovelli) changes that curve's behavior specifically at the Planck-density phase — one asymptotes toward a singularity, the other hits a floor and rebounds into a white hole — and the phase narration itself diverges accordingly rather than just the visuals.",
      architecture:
        "Three isolated layers: a physics-engine of pure TypeScript functions (no React, no Three.js) computing the collapse curve, a Schwarzschild time-dilation integral precomputed into a lookup table for drift-free scrubbing, and an LQG quantization-strength curve; a React Three Fiber scene of hand-written GLSL shaders (a turbulent-noise accretion disc, a fresnel-rim event horizon, a GPU-displaced spacetime grid, and a ~13k-particle field simulated entirely in the vertex shader); and a presentational HUD layer reading the same Zustand store. A custom screen-space lensing post-effect warps the composited frame around the hole's projected position instead of ray-tracing bent light.",
      results:
        'A fully responsive, 60fps-targeting simulation — desktop instrument-cluster HUD down to a stacked, collapsible mobile layout — with a GSAP-driven cinematic tour that scripts the camera and timeline together with poetic + scientific narration for each phase.',
      limits:
        'A stylized, pop-science visualization rather than a numerical relativity solver — the equations it encodes (Schwarzschild dilation, a Planck-density floor) are real, but the collapse curves themselves are hand-tuned for visual and narrative clarity, not integrated from first principles.',
    },
    links: {
      demo: 'https://flaviagaglio.github.io/echoes-of-planck/',
      code: 'https://github.com/flaviagaglio/echoes-of-planck',
    },
  },
  {
    slug: 'biometric-anti-spoofing-thesis',
    title: 'Biometric Anti-Spoofing via Perspiration & Facial rPPG',
    category: 'biometrics',
    summary:
      "Master's thesis: detecting presentation attacks in biometric authentication by analyzing perspiration patterns in fingerprint images and remote photoplethysmography (rPPG) signals extracted from facial video.",
    stack: ['Python', 'Anti-Spoofing', 'rPPG', 'Signal Processing', 'Biometrics'],
    status: 'academic-private',
    stage: 'Completed',
    featured: false,
    metrics: [
      { label: 'Stage', value: "Master's thesis" },
      { label: 'Modalities', value: 'Fingerprint + face' },
      { label: 'Status', value: 'Completed' },
    ],
    body: {
      problem:
        'Biometric authentication systems can be fooled by presentation attacks — fake fingerprints, printed photos, replayed video — that mimic a genuine user without being one. Most anti-spoofing methods look at surface texture; fewer look at the physiological signals a live body produces.',
      approach:
        'The thesis investigates two liveness signals in parallel: perspiration patterns in fingerprint images, which differ between real skin and spoof materials over successive captures, and rPPG — the subtle color changes in facial video caused by blood flow — as a signal that is very hard to fake convincingly.',
      architecture:
        'A dual pipeline: one branch processes sequential fingerprint captures to isolate perspiration-related texture changes, the other extracts an rPPG signal from facial video regions and analyzes it for the periodicity and noise characteristics of a live pulse.',
      results:
        'The system achieved 10.52% EER on the face module and 2.20% EER on the fingerprint module. Feature-level fusion reached 0.94% ± 0.58% EER across 200 Monte Carlo permutations, compared with 1.66% ± 0.97% EER for score-level fusion.',
      limits:
        'The evaluation used a chimeric dataset: face and fingerprint samples came from different subjects, and real-world deployment remains limited by video compression, rPPG quality and cross-sensor fingerprint degradation.',
    },
    links: {},
  },
  {
    slug: 'facial-authentication-system',
    title: 'Facial Authentication System',
    category: 'biometrics',
    summary:
      'Designed and evaluated a facial recognition system using MTCNN for face detection and InceptionResNetV1 for feature extraction.',
    stack: ['Python', 'MTCNN', 'InceptionResNetV1'],
    status: 'academic-private',
    featured: false,
    metrics: [
      { label: 'Detection', value: 'MTCNN' },
      { label: 'Embedding', value: 'InceptionResNetV1' },
      { label: 'Task', value: 'Verification' },
    ],
    body: {
      problem:
        'Face-based authentication needs to reliably tell two things apart: is there a face in this frame, and does it belong to the enrolled person — both under realistic lighting and pose variation.',
      approach:
        'MTCNN handles detection and alignment, cropping and normalizing faces before they reach the recognition stage. InceptionResNetV1, pretrained for face embedding, converts each aligned face into a compact feature vector used for verification by distance comparison.',
      architecture:
        'A two-stage pipeline — detection/alignment, then embedding extraction — kept intentionally simple and modular so each stage could be evaluated independently against known failure modes (poor alignment, low-quality crops).',
      results:
        'The system reliably verified enrolled identities on the evaluation set used for the coursework, consistent with expected performance from a pretrained-embedding approach on a constrained academic dataset.',
      limits:
        'Evaluated on a controlled academic dataset, not on adversarial or spoofed inputs — it assumes a genuine live face and does not include liveness or anti-spoofing checks.',
    },
    links: {},
  },
  {
    slug: 'air-synth',
    title: 'Air-Synth — Gesture-Controlled Synthesizer',
    category: 'audio',
    summary:
      "A real, playable synthesizer controlled entirely by hand gestures over webcam — no install, no MIDI controller. Pitch is continuous and theremin-style, gliding through every frequency between two in-tune target notes instead of stepping, while the background grid marks exactly where each note lives. Five synth engines, four independent effect sliders, and a debugging story about two engines that shipped silently broken despite passing every error check.",
    stack: ['TypeScript', 'Vite', 'Tone.js', 'MediaPipe Tasks Vision', 'AudioWorklet', 'Web Audio API'],
    status: 'live-demo',
    featured: true,
    metrics: [
      { label: 'Synth engines', value: '5, 2 on custom AudioWorklets' },
      { label: 'Pitch', value: 'Continuous, theremin-style' },
      { label: 'Scales', value: '6, always in-tune targets' },
    ],
    body: {
      problem:
        "Webcam hand-tracking demos are common; instruments you'd actually want to keep playing are not. Most either quantize pitch so hard that hand motion feels like flipping through a slideshow of notes, or leave pitch unconstrained and effectively unplayable. The hard part isn't detecting a hand, it's turning noisy, frame-to-frame landmark jitter into something that sounds intentional, keeping every control legible enough that a first-time player isn't guessing where to move their hand, and finding a middle ground between those two extremes.",
      approach:
        "Right hand: vertical position drives pitch continuously — hand position interpolates the actual MIDI pitch between the two nearest scale degrees (not their index, since scale steps aren't evenly spaced in semitones), so motion glides through every real in-between frequency like a theremin instead of stepping. The scale's notes stay exactly in tune at a fixed on-screen height each; a thumb-index pinch triggers the note there, and how tightly you pinch sets its velocity. Left hand: position drives filter cutoff (mapped exponentially, since pitch/cutoff perception is logarithmic) and resonance, and a closed fist mutes everything for pauses. Sustain, reverb, delay and chorus are deliberately manual sliders rather than gestures — four parameters with genuinely different characters couldn't share one or two hand-tracked knobs without feeling like a compromise. The background grid's lines sit exactly at each scale degree's on-screen height, labeled on both edges in a legible chip (an earlier 11px unbacked version was replaced after user feedback that it was unreadable against moving video), so pitch is something to see and aim for, not search for by ear.",
      architecture:
        "MediaPipe's HandLandmarker runs client-side against the raw (unmirrored) camera feed while the video displays CSS-mirrored for a natural selfie view — correcting MediaPipe's handedness labels for that mismatch is a common source of bugs in this kind of project, handled explicitly, with a same-hand fallback when only one hand is visible. Audio runs on Tone.js plus two hand-written AudioWorkletProcessors (Karplus-Strong plucked-string and a morphing wavetable oscillator) for the engines Tone's built-ins can't do alone, routed through Tone's own createAudioWorkletNode helper since Tone's context isn't a native BaseAudioContext, which the browser's AudioWorkletNode constructor otherwise silently rejects. Reverb, delay and chorus connect as three parallel sends off the filtered signal rather than one combined wet/dry blend, each independently controllable; sustain is a fourth slider shared across all five engines' envelopes.",
      results:
        "A genuinely playable instrument where the default patch already sounds intentional with no tweaking, on desktop and mobile Safari alike (fixed by starting the AudioContext before awaiting the camera permission prompt, not after). Two of five engines shipped silently broken despite passing every thrown-error check, only caught by tapping the real audio output with an AnalyserNode and comparing levels against a known-good baseline: Tone.js's Context.addAudioWorkletModule() caches a single shared promise per context regardless of URL, so loading a second distinct worklet module silently no-oped instead of fetching it, and noteOn() had no guard against firing while an engine switch was still loading a worklet and rebuilding four voices. Both DSP implementations measured perfectly healthy in isolation — the bugs were entirely in the loading and sequencing around them, not the sound itself.",
      limits:
        "Hand-tracking accuracy depends on lighting and camera quality like any webcam CV system, and playing two independent hands at once is naturally easier with the camera propped up than hand-held on a phone. DSP and gesture-threshold constants are tuned heuristically rather than against a large dataset, and precisely landing on a target note is a real skill (deliberately, like a theremin) rather than automatic.",
    },
    links: {
      demo: 'https://flaviagaglio.github.io/air-synth/',
      code: 'https://github.com/flaviagaglio/air-synth',
    },
  },
  {
    slug: 'cartographer',
    title: 'Cartographer — Interactive Audio Similarity Map',
    category: 'audio',
    summary:
      'Acoustic space engine and Music Information Retrieval (MIR) web app. Extracts DSP features (Spectral Centroid, RMS, 13 MFCCs) from audio files, normalizes metrics via Z-Score, and projects them into 2D space using UMAP for real-time sound navigation.',
    stack: ['TypeScript', 'Web Audio API', 'DSP / Meyda', 'UMAP', 'HTML5 Canvas'],
    status: 'live-demo',
    featured: false,
    metrics: [
      { label: 'Features', value: '15 (13 MFCC + 2)' },
      { label: 'Projection', value: 'UMAP → 2D' },
      { label: 'Rendering', value: 'Canvas, real-time' },
    ],
    body: {
      problem:
        'Sound libraries are usually browsed by filename or folder, which says nothing about how sounds actually relate to each other sonically. Finding "something like this, but brighter" is hard without listening to everything.',
      approach:
        'Each audio file is analyzed for DSP features — spectral centroid, RMS energy and 13 MFCCs — using Meyda in the browser. Features are normalized with Z-scores so no single dimension dominates, then reduced to two dimensions with UMAP, producing a map where sonically similar sounds cluster together.',
      architecture:
        'A client-side pipeline: file input → Web Audio decoding → Meyda feature extraction → Z-score normalization → UMAP projection → interactive Canvas rendering, with a Teenage-Engineering-inspired hardware UI for controls.',
      results:
        'Produces a navigable 2D map of a dropped audio collection entirely in-browser, with no server processing — the whole pipeline, from decoding to projection, runs client-side.',
      limits:
        'UMAP projections are sensitive to their input parameters and dataset size; very small collections produce less meaningful clusters, and the projection is a 2D approximation of a higher-dimensional feature space, so proximity on the map is a guide, not a guarantee of perceptual similarity.',
    },
    links: {
      demo: 'https://flaviagaglio.github.io/cartographer/',
      code: 'https://github.com/flaviagaglio/cartographer',
    },
  },
  {
    slug: 'kepler0',
    title: 'Kepler0 — N-Body Gravitational Synthesizer',
    category: 'astrophysics',
    summary:
      'Real-time 2D astrophysical simulation engine modeling N-body gravitational interactions. Features classic mechanics integration, vector decomposition with softening factors, interactive stochastic mass injection, and a brutalist hardware-inspired HUD.',
    stack: ['JavaScript', 'HTML5 Canvas', 'Astrophysics', 'Numerical Simulation'],
    status: 'live-demo',
    featured: false,
    metrics: [
      { label: 'Model', value: 'N-body gravity' },
      { label: 'Integration', value: 'Softened vectors' },
      { label: 'Rendering', value: 'Canvas, real-time' },
    ],
    body: {
      problem:
        'N-body gravitational systems are chaotic and visually rich, but most simulations are either offline/scientific (no interactivity) or purely decorative (no real physics) — there is little in between that is both correct and playable.',
      approach:
        'Each body attracts every other body under Newtonian gravity, computed and integrated frame by frame. A softening factor prevents the numerical blow-up that happens when two bodies get too close, keeping the simulation stable during close encounters instead of ejecting bodies at infinite velocity.',
      architecture:
        'A per-frame N² force calculation (every body against every other body), vector decomposition into per-axis acceleration, Euler-style integration for position/velocity updates, and a Canvas renderer with a hardware-HUD control panel for injecting new masses stochastically.',
      results:
        'Runs a stable, interactive real-time simulation in the browser where users can inject mass and watch orbital and chaotic behavior emerge, with no physics engine dependency.',
      limits:
        "N² force calculation doesn't scale — the simulation is tuned for a moderate number of bodies, not the thousands a real N-body scientific solver would need; this is an interactive toy grounded in real mechanics, not a research-grade integrator.",
    },
    links: {
      demo: 'https://flaviagaglio.github.io/kepler0/',
      code: 'https://github.com/flaviagaglio/kepler0',
    },
  },
  {
    slug: 'vulnerability-analysis-biometric-systems',
    title: 'Vulnerability Analysis in Biometric Systems',
    category: 'security',
    summary:
      "Bachelor's thesis: comparative study of attack methods on biometric authentication and corresponding countermeasures.",
    stack: ['Biometrics', 'Security'],
    status: 'academic-private',
    featured: false,
    metrics: [{ label: 'Type', value: "Bachelor's thesis" }],
    body: {
      problem:
        'Biometric systems are often assumed to be inherently secure because "you can\'t forget your fingerprint" — but that assumption ignores a wide range of documented attack vectors.',
      approach:
        'A literature-grounded comparative study surveying attack methods across biometric modalities (presentation attacks, template attacks, sensor-level attacks) alongside the countermeasures proposed for each.',
      architecture:
        'Structured as a systematic comparison: attack class → mechanism → affected modality → known countermeasure, rather than a single implemented system.',
      results:
        'Produced a structured overview connecting attack classes to their mitigations, used as the foundation for the deeper anti-spoofing work now underway in the Master’s thesis.',
      limits: 'A literature and comparative-analysis thesis rather than a novel attack or defense implementation.',
    },
    links: {},
  },
  {
    slug: 'kitsune-revisited',
    title: 'Kitsune Revisited: Autoencoder Ensembles for Network Anomaly Detection',
    category: 'security',
    summary:
      'Independent research write-up examining Kitsune, an ensemble of autoencoders for unsupervised anomaly detection in web traffic, with a focus on its architecture and detection behavior.',
    stack: ['Autoencoders', 'Anomaly Detection', 'Network Security'],
    status: 'academic-private',
    featured: false,
    metrics: [{ label: 'Type', value: 'Research write-up' }],
    body: {
      problem:
        'Detecting novel network attacks without labeled examples of them — the core challenge unsupervised anomaly detection tries to solve for network intrusion detection.',
      approach:
        'An in-depth examination of Kitsune, an ensemble-of-autoencoders IDS: how it splits traffic features across small autoencoders, combines their reconstruction errors, and flags anomalies without needing attack labels.',
      architecture:
        "Analysis-focused, following Kitsune's own architecture: a feature mapper that clusters correlated features, an ensemble of small autoencoders each specializing in a feature subset, and an output autoencoder combining their reconstruction errors into a single anomaly score.",
      results:
        "A written analysis of the architecture's strengths (lightweight, online, unsupervised) and its detection behavior on the traffic patterns it targets.",
      limits: 'A research write-up examining an existing published system, not a from-scratch reimplementation or novel benchmark.',
    },
    links: {},
  },
  {
    slug: 'fido2-webauthn-study',
    title: 'FIDO2 & WebAuthn: A Study of Passkey Authentication',
    category: 'security',
    summary:
      'Independent research write-up exploring the FIDO2/WebAuthn standards underlying passkeys, covering the authentication flow, credential model and security guarantees.',
    stack: ['FIDO2', 'WebAuthn', 'Authentication'],
    status: 'academic-private',
    featured: false,
    metrics: [{ label: 'Type', value: 'Research write-up' }],
    body: {
      problem: 'Passwords remain the weakest link in most authentication systems — phishable, reusable, and hard to use securely.',
      approach:
        'A study of the FIDO2/WebAuthn standard stack that underlies passkeys: how public-key credentials are generated and bound to an origin, how the ceremony resists phishing, and what guarantees the model actually provides versus what marketing claims.',
      architecture:
        'Covers the full authentication flow — relying party, authenticator, client — and the credential model (key pairs generated per-origin, private keys never leaving the authenticator).',
      results: 'A structured explanation of why WebAuthn resists phishing and credential replay in ways password-based auth structurally cannot.',
      limits: 'A standards study, not an implementation — does not include a working relying-party/authenticator integration.',
    },
    links: {},
  },
  {
    slug: 'emotion-detection-italian',
    title: 'Emotion Detection in Italian Text (VAD Regression)',
    category: 'nlp',
    summary:
      'University NLP project: fine-tuned Italian BERT (dbmdz/bert-base-italian-cased) for VAD emotion regression (Valence, Arousal, Dominance) on the EmoITA dataset, comparing three single-target models against one joint multi-target model.',
    stack: ['Python', 'PyTorch', 'BERT', 'Transformers', 'NLP'],
    status: 'public-code',
    featured: true,
    metrics: [
      { label: 'Type', value: 'University project' },
      { label: 'Best Pearson r', value: '0.71 (Valence)' },
      { label: 'Approach', value: 'Single- vs multi-target' },
    ],
    body: {
      problem:
        'Predicting continuous emotional dimensions (Valence, Arousal, Dominance) from text needs a language-specific model for Italian, where affective-computing resources are far scarcer than for English, plus an explicit comparison of modeling strategies rather than a single untested design choice.',
      approach:
        'Fine-tuned dbmdz/bert-base-italian-cased on the EmoITA dataset under two competing setups: three single-target regressors (one BERT per dimension) versus one multi-target regressor predicting V, A and D jointly, freezing the bottom transformer layers and training only the top layers plus a linear regression head.',
      architecture:
        'Both setups share the same backbone, loss (SmoothL1) and training loop with early stopping on validation loss; they differ only in the regression head\'s output size (1 vs 3) and whether each dimension is trained as a separate model or jointly.',
      results:
        'Pearson r between 0.54 and 0.71 and MAE between 0.28 and 0.36 (on a 1-5 scale) across both setups. The joint model reached the highest single-dimension correlation (Valence, r=0.71), while the three single-target models were more consistent across dimensions — both approaches are reported side by side rather than declaring a single "winner".',
      limits:
        'A university project evaluated on the EmoITA benchmark rather than production-scale or multi-domain Italian text; the single-target setup also evaluates directly against gold labels rather than the full blind-submission protocol of the original challenge, a simplification disclosed in the repository.',
    },
    links: { code: 'https://github.com/flaviagaglio/EmotivITA-BERT-VAD' },
  },
  {
    slug: 'handwriting-analysis',
    title: 'Handwriting Analysis for Classification',
    category: 'ml',
    summary: 'Predictive models in Python to classify handwriting patterns, exploring feature extraction and neural network architectures.',
    stack: ['Python', 'Neural Networks'],
    status: 'academic-private',
    featured: false,
    metrics: [{ label: 'Type', value: 'Coursework project' }],
    body: {
      problem: 'Classifying handwriting patterns requires turning visual, variable strokes into features a model can learn from reliably.',
      approach: 'Explored multiple feature-extraction strategies feeding into neural network classifiers, comparing how representation choices affected classification performance.',
      architecture: 'A feature-extraction stage followed by neural network classifiers, iterated over multiple architectures during coursework.',
      results: 'Working classifiers evaluated on the coursework dataset, used to compare feature-extraction and architecture choices directly.',
      limits: 'A coursework-scale project on a fixed academic dataset, not validated on handwriting distributions beyond it.',
    },
    links: {},
  },
  {
    slug: 'personality-trait-classification',
    title: 'Personality Trait Classification via Image Analysis',
    category: 'ml',
    summary: 'Machine learning models to predict personality traits from image data, using feature engineering and ensemble methods.',
    stack: ['Python', 'ML', 'Ensemble Methods'],
    status: 'academic-private',
    featured: false,
    metrics: [{ label: 'Type', value: 'Coursework project' }],
    body: {
      problem: 'Predicting personality traits from image data is a noisy, indirect signal problem — the features that matter are not obvious.',
      approach: 'Engineered features from image data and compared them against ensemble methods (combining multiple models) to improve robustness over any single classifier.',
      architecture: 'A feature engineering stage followed by ensemble classifiers, evaluated against simpler single-model baselines.',
      results: 'Ensemble methods outperformed single-model baselines on the coursework dataset, in line with the expected benefit of combining classifiers.',
      limits: 'Predicting personality from images is an inherently weak-signal task; results reflect the specific labeled dataset used, not a validated general claim.',
    },
    links: {},
  },
  {
    slug: 'topological-latent-regularizer',
    title: 'Topological Latent Space Regularizer',
    category: 'ml',
    summary:
      'A PyTorch autoencoder regularized by differentiable persistent homology, so the encoder is penalized for changing the multi-scale topological shape of the data — components, loops, voids — not just its pairwise distances or reconstruction error.',
    stack: ['Python', 'PyTorch', 'torch-topological', 'GUDHI', 'ripser', 'scikit-learn'],
    status: 'public-code',
    featured: true,
    metrics: [
      { label: 'TDA backend', value: 'torch-topological + giotto-ph' },
      { label: 'Homology', value: 'H0, H1, H2 (Wasserstein)' },
      { label: 'Tests', value: '8/8 passing' },
    ],
    body: {
      problem:
        "A reconstruction-only or pairwise-distance-only latent space objective has no notion of shape: it can tear a loop open or merge two components together as long as the decoder can still invert the damage, because nothing in the loss distinguishes a topologically essential distortion from incidental local noise.",
      approach:
        "Adds a differentiable persistent-homology term to training: for every minibatch, a farthest-point-sampled landmark subset has its Vietoris-Rips persistence diagrams (H0/H1/H2) computed in both ambient and latent space via torch-topological, and the 2-Wasserstein distance between the two — chosen over a persistence-landscape distance specifically for the diagram stability theorem's Lipschitz guarantee — is added to the reconstruction loss. main.py ablates it directly against a vanilla autoencoder and an L2 pairwise-distance regularizer on the same architecture and seed.",
      architecture:
        "torch_topological.nn.VietorisRipsComplex (backed by giotto-ph) supplies the differentiable diagrams — filtration values are read off the live, gradient-tracked coordinate tensor while the discrete simplex pairing is treated as constant per forward pass, the standard trick for backpropagating through persistent homology. ripser provides a separate, non-differentiable reference path used only for evaluation and plotting, never for the training loss. Landmark subsampling (greedy farthest-point selection, not uniform random) keeps the Rips computation tractable on CPU, since persistent homology has no GPU/MPS acceleration and was measured to be the actual training bottleneck — roughly 20ms for H0–H2 on a full 128-point batch versus 2ms on a 48-point landmark subset.",
      results:
        "8/8 tests pass (gradient flow through the full topological pipeline, correct H0/H1 detection on synthetic clusters and loops, landmark-sampling coverage); on a noisy 2-torus autoencoded down to R², the topological regularizer's Wasserstein gaps for H0 and H1 came in below both baselines' at roughly 3-4x the wall-clock cost per epoch — the ablation is built to make that cost/fidelity trade-off visible, not to claim a universal win.",
      limits:
        "Two real engineering constraints surfaced while building this, not while benchmarking it: torch-topological's Rips backend (giotto-ph) has no Python 3.13 wheel yet, and its WassersteinDistance divides by zero when a homology dimension is empty on both sides (common for H2 early in training), which needed an explicit short-circuit fix. Betti-number preservation results are single-seed and dataset-size-sensitive at this scale, flagged as illustrative in the README rather than a benchmark claim; and a 2D latent space structurally cannot preserve a torus's H2 void regardless of regularizer strength — a topological obstruction, not a training failure.",
    },
    links: { code: 'https://github.com/flaviagaglio/topological-latent-regularizer' },
  },
  {
    slug: 'male-infertility-prediction',
    title: 'Male Infertility Prediction from Clinical Andrology Data',
    category: 'ml',
    summary:
      'Research project classifying Controls vs Infertile subjects from clinical andrology data: 13 tuned model configurations across Decision Trees, MLP, SVM and gradient-boosting ensembles, validated with repeated/nested cross-validation, statistical significance testing and SHAP explainability.',
    stack: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM', 'Optuna', 'SHAP'],
    status: 'public-code',
    featured: true,
    metrics: [
      { label: 'Models compared', value: '13 configs, 6 families' },
      { label: 'Best F1 (held-out)', value: '0.740' },
      { label: 'Explainability', value: 'SHAP + permutation' },
    ],
    body: {
      problem:
        'Distinguishing infertile from control subjects from clinical data is not a trivially separable problem — no single feature correlates with the outcome above r≈0.4 — and a clinical setting demands results trustworthy enough to discuss with a physician, not just an accuracy number.',
      approach:
        'Built a leakage-free scikit-learn pipeline (imputation, encoding, scaling, mutual-information feature selection) around 13 tuned configurations: the three required families — Decision Tree, MLP, SVM, 3 configurations each — plus Random Forest, Gradient Boosting, XGBoost and a LightGBM model tuned via Bayesian optimization (Optuna), then combined the best three into a stacking ensemble.',
      architecture:
        'Every model is a full Pipeline (preprocessing → feature selection → classifier) fit only on the training fold, tuned via grid/randomized search or Optuna. Validated with a held-out test split, repeated and nested stratified cross-validation, McNemar and bootstrap significance tests, calibration curves, and an external validation subset with structurally missing features imputed only by the training-fitted pipeline.',
      results:
        "Best held-out F1 of 0.740 (Gradient Boosting, ROC-AUC 0.749), but McNemar and bootstrap tests show the top five models are statistically indistinguishable — reported as an honest finding rather than overselling a single 'winner'. SHAP and permutation importance independently converge on age and WHO semen parameters as the dominant predictors, with no reliance on socio-demographic shortcuts, which validates clinical plausibility rather than just accuracy.",
      limits:
        "The external validation subset is small (209 records) and missing three features by design, so it stresses robustness under missing data more than it proves generalization to a new population; and like most clinical datasets available for this kind of work, it doesn't include hormonal or genetic variables that could sharpen the signal further.",
    },
    links: { code: 'https://github.com/flaviagaglio/male-infertility-prediction-ml' },
  },
  {
    slug: 'vinyl-lottery',
    title: 'Vinyl Lottery — Client-Server System',
    category: 'systems',
    summary: 'Concurrent client-server application in C on Linux using TCP/IP, threads and System V IPC for a vinyl lottery game.',
    stack: ['C', 'TCP/IP', 'System V IPC'],
    status: 'academic-private',
    featured: false,
    metrics: [{ label: 'Language', value: 'C' }, { label: 'IPC', value: 'System V' }],
    body: {
      problem: 'Building a correct concurrent client-server system in C means handling shared state, synchronization and network I/O without the safety nets higher-level languages provide.',
      approach: 'Implemented a multi-client lottery game server in C, using threads for concurrent client handling and System V IPC (shared memory/semaphores) for coordinating shared game state.',
      architecture: 'TCP/IP socket server accepting concurrent client connections, worker threads per client, and System V IPC primitives synchronizing access to shared lottery state.',
      results: 'A working concurrent server correctly handling multiple simultaneous clients without race conditions on shared state, verified through testing during the coursework.',
      limits: 'Built as a systems-programming exercise on a single machine/network segment, not hardened or load-tested for production deployment.',
    },
    links: {},
  },
  {
    slug: 'tic-tac-toe-client-server',
    title: 'Tic Tac Toe — Client-Server Game',
    category: 'systems',
    summary: 'A real client-server Tic Tac Toe: a Cloudflare Durable Object owns the board and decides every move, over a live WebSocket connection.',
    stack: ['TypeScript', 'Cloudflare Workers', 'Durable Objects', 'WebSockets', 'Vite'],
    status: 'live-demo',
    featured: false,
    metrics: [{ label: 'Type', value: 'Web tool' }],
    body: {
      problem: 'A simple game is a useful, low-risk vehicle for practicing clean client-server design end to end — but a design only actually proves anything once it is live and reachable, not just built and marked done.',
      approach: 'Rebuilt an earlier private coursework version (Java, sockets) as a real, playable web app: a Cloudflare Durable Object is the sole authority on game state — board, whose turn it is, legality of a move, who won — and two clients talk to it over WebSockets. Share a room link for a real two-player game, or play instantly against the server\'s own minimax AI when there\'s no one else to play with.',
      architecture: 'Client-server, not peer-to-peer: clients never decide the outcome of a move, they send an attempt and render whatever state the server sends back. The server is a Cloudflare Worker + Durable Object (one object per room, addressed by room ID) written in TypeScript; the frontend is a small dependency-free Vite + TypeScript app deployed separately to GitHub Pages.',
      results: 'A genuinely networked two-player game — verified by opening two independent browser sessions and watching moves propagate over the real WebSocket connection, not simulated locally — plus a perfect-play (never loses) minimax opponent for solo play, both served by the same authoritative game loop.',
      limits: 'A disconnect mid-game does not preserve the seat — refreshing rejoins the room and takes whichever seat is open. Scoped as a demonstration of a real client-server exchange, not a production matchmaking service.',
    },
    links: { demo: 'https://flaviagaglio.github.io/tic-tac-toe/', code: 'https://github.com/flaviagaglio/tic-tac-toe' },
  },
  {
    slug: 'kobo-drop',
    title: 'Kobo Drop — Wireless EPUB Transfer to Kobo',
    category: 'systems',
    summary:
      "Replaces USB/Calibre for getting an EPUB onto a Kobo: open the site once on the e-reader's own browser and it shows a 4-digit code; pick the file on your phone, type the code, send — the Kobo (silently polling the same page) picks it up and offers it as a one-tap library download, even when the two devices are on completely different networks.",
    stack: ['TypeScript', 'Cloudflare Workers', 'R2', 'Workers KV'],
    status: 'live-demo',
    featured: false,
    metrics: [
      { label: 'Codes', value: '4-digit, single-use' },
      { label: 'Storage', value: 'R2, deleted post-download' },
      { label: 'No-JS fallback', value: 'meta-refresh polling' },
    ],
    body: {
      problem:
        "USB transfers and Calibre assume both devices are physically tethered or on the same network — neither holds when the phone is out and about on cellular and the Kobo was left on home WiFi. The e-reader's own browser is also the wrong place to type anything: an old, limited WebKit build with a slow on-screen keyboard, especially on symbols.",
      approach:
        "Split the friction across the two devices instead of forcing it onto the constrained one. The Kobo only ever displays a passive 4-digit numeric code and polls for arrival — never types anything. All the input (file picker, code entry) happens on the phone's modern browser, which can afford real UI: upload progress from an XHR `progress` event, then a second poll confirming the Kobo actually finished the download, not just that the upload succeeded.",
      architecture:
        "A Cloudflare Worker with no server to keep running: R2 holds the EPUB between upload and download, Workers KV maps code → session state with TTLs doing the cleanup (10 minutes unused, 48 hours once a file is ready). The EPUB itself is validated by hand-parsing the ZIP local-file header for a stored, uncompressed `mimetype` entry containing `application/epub+zip` — real content validation, not a trust-the-extension check. The Kobo-facing page is deliberately dependency-free HTML/CSS with a `setInterval`+`fetch` poll wrapped in a feature-detecting try/catch, backed by a `<meta http-equiv=\"refresh\">` tag so the page still resolves to the download link on a full reload even if the JS never runs at all.",
      results:
        "A working single-use handoff: the download endpoint streams the file with the exact `Content-Type`/`Content-Disposition` headers the Kobo browser needs to offer a real library import, then deletes the R2 object and marks the code consumed in the same request — verified end-to-end locally with byte-identical uploads/downloads, wrong-code and invalid-EPUB rejections, and single-use enforcement (a second download attempt correctly 409s).",
      limits:
        "EPUB→KEPUB conversion (Kobo's native format, used for accurate page counts and highlighting) isn't implemented — a plain EPUB reads fine on Kobo regardless, and porting `kepubify`'s marker injection into a Worker wasn't worth it for the workflow this replaces. The optional Web Share Target integration (share an EPUB from another app straight into the flow) needs the site installed as a PWA to appear in Android's share sheet.",
    },
    links: {
      demo: 'https://kobo-drop.tic-tac-toe-worker.workers.dev/send',
      code: 'https://github.com/flaviagaglio/kobo-drop',
    },
  },
  {
    slug: 'wireless-sensor-network',
    title: 'Wireless Sensor Network for Dehumidifier Control',
    category: 'systems',
    summary: 'Simulated a wireless sensor network in MATLAB (TrueTime) with fuzzy logic control for a dehumidification system.',
    stack: ['MATLAB', 'Fuzzy Logic'],
    status: 'academic-private',
    featured: false,
    metrics: [{ label: 'Simulator', value: 'TrueTime (MATLAB)' }],
    body: {
      problem: 'Networked control systems need to handle sensor noise and imprecise measurements gracefully, not just react to exact thresholds.',
      approach: 'Simulated a wireless sensor network using TrueTime (a MATLAB/Simulink toolbox for networked control systems), with a fuzzy logic controller driving dehumidifier behavior from sensor readings.',
      architecture: 'Distributed sensor nodes reporting over a simulated wireless network to a fuzzy logic controller, which maps imprecise humidity readings to graded control actions rather than hard on/off thresholds.',
      results: 'A working simulated control loop where fuzzy logic produced smoother dehumidifier behavior than a simple threshold controller would.',
      limits: 'A simulation exercise in TrueTime, not a deployed physical sensor network — real-world radio interference and hardware constraints are out of scope.',
    },
    links: {},
  },
  {
    slug: 'airport-flight-database',
    title: 'Airport Flight Database',
    category: 'data',
    summary: 'Conceptual, logical and physical design of an SQL database to simulate airport flight operations.',
    stack: ['SQL', 'Database Design'],
    status: 'academic-private',
    featured: false,
    metrics: [{ label: 'Scope', value: 'Conceptual → physical design' }],
    body: {
      problem: 'Airport flight operations involve many interrelated entities (flights, gates, crew, aircraft) that need a schema robust enough to avoid data anomalies.',
      approach: 'Full database design process from conceptual (ER modeling) through logical (relational schema, normalization) to physical (indexes, constraints) design.',
      architecture: 'A normalized relational schema modeling flights, gates, aircraft and crew relationships, with constraints enforcing operational business rules.',
      results: 'A complete, normalized schema covering the three standard design stages, validated against representative sample queries.',
      limits: 'A design exercise rather than a deployed system with real operational data volume or concurrent-transaction load testing.',
    },
    links: {},
  },
  {
    slug: 'variance-test',
    title: 'Variance Test: Theory and Applications',
    category: 'data',
    summary: 'MATLAB project exploring variance testing methodologies and their practical applications.',
    stack: ['MATLAB', 'Statistics'],
    status: 'academic-private',
    featured: false,
    metrics: [{ label: 'Tool', value: 'MATLAB' }],
    body: {
      problem: 'Understanding when a variance test is actually valid — and what it can and cannot tell you — matters more than running the test itself.',
      approach: 'Implemented and explored variance testing methodologies in MATLAB, applying them to sample datasets to illustrate their assumptions and practical use.',
      architecture: 'A set of MATLAB scripts implementing the statistical tests and applying them to worked examples.',
      results: 'A clear, worked-through illustration of variance testing methodology and its assumptions, applied to sample data.',
      limits: 'A theory-and-application coursework project, not a statistical software package intended for reuse.',
    },
    links: {},
  },
  {
    slug: 'numerical-integration',
    title: 'Numerical Integration: Quadrature Methods',
    category: 'data',
    summary: 'Comprehensive MATLAB study on quadrature formulas and numerical integration techniques.',
    stack: ['MATLAB', 'Numerical Methods'],
    status: 'academic-private',
    featured: false,
    metrics: [{ label: 'Tool', value: 'MATLAB' }],
    body: {
      problem: 'Numerical integration methods trade off accuracy, stability and computational cost differently depending on the function being integrated.',
      approach: 'A comprehensive study comparing quadrature formulas (methods for numerically approximating integrals) in MATLAB across different function types.',
      architecture: 'MATLAB implementations of multiple quadrature methods, benchmarked against each other and against known closed-form integrals.',
      results: 'A comparative view of how different quadrature methods perform across function types, grounded in direct implementation rather than theory alone.',
      limits: 'A coursework study of established numerical methods, not a novel quadrature technique.',
    },
    links: {},
  },
  {
    slug: 'keys',
    title: 'Keys — Key Signature Finder',
    category: 'music',
    summary: 'Find the key signature of any major or minor tonality: number of accidentals and which notes are sharp or flat.',
    stack: ['JavaScript', 'Music Theory'],
    status: 'live-demo',
    featured: false,
    metrics: [{ label: 'Type', value: 'Web tool' }],
    body: {
      problem: 'Working out a key signature from memory or by ear is slow when you just need the answer while practicing or writing.',
      approach: 'Pick a tonic, get the key signature instantly — accidentals are derived algorithmically from the circle-of-fifths sharp/flat order, not hardcoded per key.',
      architecture: 'Single-page vanilla JavaScript — a note grid feeding a circle-of-fifths calculation, no backend.',
      results: 'A fast, verified reference (all 15 major keys and relative minors checked against music theory) used during practice and writing.',
      limits: 'Covers standard major/minor keys; doesn’t extend to non-diatonic or exotic scales.',
    },
    links: { demo: '/keys/' },
  },
  {
    slug: 'mode-finder',
    title: 'Mode Finder',
    category: 'music',
    summary: 'The seven modes of the major scale built on any root note, with theory-correct note spelling — no repeated or skipped letter names.',
    stack: ['JavaScript', 'Music Theory'],
    status: 'live-demo',
    featured: false,
    metrics: [{ label: 'Type', value: 'Web tool' }],
    body: {
      problem: 'Working out all seven modes on a given tonic by ear or from memory is slow, and naive implementations get the note spelling wrong — reusing a single sharps-or-flats table for every note produces scales that repeat or skip letter names instead of real 7-note scales.',
      approach: 'Pick a root, get all seven modes (Ionian through Locrian) instantly, each spelled correctly: step through the musical alphabet one letter per degree and derive the accidental each degree needs from the mode\'s interval pattern, the same method notation software uses.',
      architecture: 'Single-page vanilla JavaScript. For the five enharmonically ambiguous roots (e.g. C♯/D♭), each mode independently picks whichever letter spelling needs fewer accidentals, so the same root can show D♭ Ionian next to C♯ Dorian in one result set.',
      results: 'Verified against 24 standard reference scales (all 12 major keys and 12 natural minor keys) with zero mismatches, and exhaustively checked across all 12 roots × 7 modes (84 combinations): every one uses each letter name exactly once with no double accidentals.',
      limits: 'Covers the seven modes of the major scale on any tonic; doesn’t extend to melodic/harmonic minor modes or other non-diatonic scales.',
    },
    links: { demo: '/mode-finder/' },
  },
  {
    slug: 'voicings',
    title: 'Voicings — Chord Diagrams for Piano & Guitar',
    category: 'music',
    summary: 'Type or pick any chord and see how to actually play it: a labeled piano keyboard plus three genuinely different guitar voicings spread across the neck.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    status: 'live-demo',
    featured: false,
    metrics: [{ label: 'Type', value: 'Web tool' }],
    body: {
      problem: 'Knowing that "Cm7b5" is a valid chord symbol doesn\'t tell you where to put your fingers — turning a chord name into an actual playable shape takes either years of practice or a lookup, and most chord-chart tools only cover a handful of qualities or reuse the same guitar shape at different frets and call it three voicings.',
      approach: 'Type or pick any of 25 chord qualities (triads through extended and altered) on any root and get a labeled piano keyboard plus three real, differently-positioned guitar voicings: authentic open-position and movable barre shapes for the most common chord types, and an algorithmic fretboard search for everything else.',
      architecture: 'React, TypeScript and Tailwind CSS, all SVG for the diagrams. A pure-TypeScript music theory engine spells every chord tone as a real letter-stepped interval from the root rather than just a pitch class, and a separate voicing engine searches fretboard windows for fingerings that stay within a playable span and actually contain the chord\'s defining tones.',
      results: 'Verified independently against 33 hand-written reference chord spellings and exhaustively across all 12 roots × 25 qualities (300 combinations) with zero mismatches, including all 20 classic open-position chords matching real, standard fingerings exactly; every guitar voicing shown is checked to use only real chord tones with the root always present.',
      limits: 'Guitar voicings for the qualities beyond the CAGED-based shapes are computed rather than hand-curated, so they\'re correct but not always the exact shape a working guitarist would reach for first.',
    },
    links: { demo: 'https://flaviagaglio.github.io/voicings/', code: 'https://github.com/flaviagaglio/voicings' },
  },
  {
    slug: 'passwords',
    title: 'Passwords — Password Generator',
    category: 'security',
    summary: 'Password generator styled as a flat hardware control panel — adjustable length and character types, strength meter driven by real entropy.',
    stack: ['JavaScript', 'HTML / CSS'],
    status: 'live-demo',
    featured: false,
    metrics: [{ label: 'Type', value: 'Web tool' }],
    body: {
      problem: 'Generating a genuinely varied, strong password by hand is unreliable, and most generators feel like an afterthought bolted onto a form.',
      approach: 'A generator with adjustable length and character-set options and a live strength meter, styled as a flat hardware control panel with an LCD-style readout for the generated password.',
      architecture: 'Self-contained vanilla JavaScript single page. Randomness comes from the Web Crypto API (crypto.getRandomValues) with rejection sampling to avoid modulo bias — a cryptographically secure source, not Math.random(). The strength meter shows actual Shannon entropy in bits (length × log2(alphabet size)), not an arbitrary score.',
      results: 'A tool actually used to generate passwords, with a strength indicator that reflects real entropy rather than a made-up heuristic.',
      limits: 'Client-side only — a generator is only as trustworthy as the machine and browser running it; it cannot protect against a compromised device.',
    },
    links: { demo: '/passwords/' },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
