import { project } from './projects';

// Everything the academic page says, apart from its prose. The page itself is only layout.
// Paper metadata, abstract and scores are as published (Crossref, doi:10.3126/jacem.v11i1.84250).
export const paper = {
  title: 'Comparative Analysis of LSTM, Transformer, and TCN in Predicting Peptide-MHC Class II Binding Affinity',
  authors: ['Dhiraj Pyakurel', 'Aayush Dangol', 'Abiral Bhattarai', 'Dipesh Thapa'],
  venue: 'Journal of Advanced College of Engineering and Management',
  meta: 'vol. 11, pp. 1–13, 2025',
  doi: '10.3126/jacem.v11i1.84250',
  abstract: 'Accurate prediction of Major Histocompatibility Complex (MHC) class II-peptide binding affinity remains a critical challenge in immunotherapy and vaccine development due to the complexity of molecular interactions and allele-specific binding preferences. While existing computational approaches have shown promise, identifying the optimal deep learning architecture for this task remains an open question. This study addresses this gap by systematically comparing three state-of-the-art deep learning architectures: Long Short-Term Memory Networks (LSTM), Transformers, and Temporal Convolutional Networks (TCN) using the IEDB2016 dataset containing 134,281 MHC class II-peptide binding records. Our comprehensive evaluation employed five-fold cross-validation and ensemble modeling to assess both regression and classification performance. Results demonstrate that TCN consistently outperforms competing architectures, achieving superior regression metrics with R² of 0.6208 (vs. LSTM: 0.5923, Transformer: 0.5706) and classification performance with AUROC of 0.8766 (vs. LSTM: 0.8736, Transformer: 0.8707). Cross-validation confirmed TCN’s robustness (average R²: 0.6229), while ensemble methods further validated its superiority (R²: 0.6805). These findings establish TCN as the most effective architecture for peptide-MHC binding prediction, offering significant implications for computational immunology and therapeutic design.',
};

export const bibtex = `@article{pyakurel2025comparative,
  title   = {Comparative Analysis of LSTM, Transformer, and TCN in
             Predicting Peptide-MHC Class II Binding Affinity},
  author  = {Pyakurel, Dhiraj and Dangol, Aayush and Bhattarai, Abiral
             and Thapa, Dipesh},
  journal = {Journal of Advanced College of Engineering and Management},
  volume  = {11},
  pages   = {1--13},
  year    = {2025},
  doi     = {10.3126/jacem.v11i1.84250}
}`;

/** Table 1, best model first. */
export const results = [
  { model: 'TCN', r2: '0.6208', auroc: '0.8766', best: true },
  { model: 'LSTM', r2: '0.5923', auroc: '0.8736' },
  { model: 'Transformer', r2: '0.5706', auroc: '0.8707' },
];

export const keywords = ['NLP', 'Low-resource NLP', 'AI agents', 'Agent memory', 'Agent orchestration', 'Retrieval & RAG', 'Content moderation', 'AI for healthcare'];

/** Research interests, each with the projects that show it. */
export const interests = [
  { name: 'NLP for low-resource languages', text: 'models and data for languages with little labelled text, starting with Nepali, Romanized Nepali, and Nepali and English mixed in one sentence.', see: ['nepanglish-whisper', 'semantic-rag'] },
  { name: 'Memory management for agents', text: 'what an agent should keep between sessions, and how it finds it again without rereading everything.', see: ['usus', 'retenos'] },
  { name: 'Agent orchestration', text: 'splitting a task across steps and agents, with clear hand-offs and a human able to step in.', see: ['marketing-agent', 'sectra'] },
  { name: 'AI agents and tool use', text: 'tool-using agents built on the Model Context Protocol, given tools only as a task needs them, and context kept small as a task grows.', see: ['usus', 'retenos'] },
  { name: 'Retrieval and RAG', text: 'grounded answers from documents, and caches that recognise a question asked before.', see: ['semantic-rag'] },
  { name: 'Content moderation', text: 'models that hold up in low-resource languages; I built the Nepali-language dataset behind an in-house moderation model at Veel.', see: [] },
  { name: 'AI for healthcare', text: 'where reliable models matter most, such as computational immunology; my peer-reviewed work predicts peptide-MHC class II binding.', see: ['binding-affinity'] },
].map((i) => ({ ...i, see: i.see.map(project) }));

export const software = ['sectra', 'riny', 'usus', 'retenos', 'nepanglish-whisper', 'semantic-rag'].map(project);

export const methods: [string, string][] = [
  ['Agents & LLMs', 'LangGraph, LangChain, MCP, Google Gen AI SDK, OpenAI SDK'],
  ['Deep learning', 'PyTorch, Keras, LSTM, TCN, Transformers, ESM-2, Whisper, Siamese networks'],
  ['NLP', 'SpaCy, NLTK, retrieval-augmented generation, semantic caching'],
  ['Evaluation', 'Five-fold cross-validation, ensembles, Optuna hyperparameter search'],
  ['Languages', 'Python, C++, C, SQL'],
];

export const certifications = [
  'Machine Learning Scientist in Python (DataCamp)',
  'Deep Learning with PyTorch (DataCamp)',
  'Natural Language Processing in Python (DataCamp)',
  'Data Science Foundations (IBM)',
];

/** The numbered sections, in page order: [id, contents label]. */
export const contents: [string, string][] = [
  ['now', 'Currently'],
  ['directions', 'Research interests'],
  ['publications', 'Publications'],
  ['tools', 'Software'],
  ['education', 'Education'],
  ['methods', 'Methods'],
];
