export const PROJECTS = [
{
  id: 'gold-price-gru',
  image: '/images/projects/gold-price-gru.webp',
  category: 'Deep Learning',
  year: '2026',
  title: 'Gold Price Prediction with GRU',
  link: 'https://goldpredik.streamlit.app/',

  stack: [
    'Python',
    'TensorFlow',
    'GRU',
    'Time Series',
    'Streamlit',
  ],

  overview:
    'A gold-price forecasting project using a Gated Recurrent Unit (GRU) neural network, historical gold prices, and economic indicators. The workflow uses lag, return, moving average, standard deviation, EMA, and momentum features, then evaluates the forecasting model with MAE, RMSE, MAPE, and R².',

  recruiterPerspective:
    'Demonstrates practical experience in time-series forecasting, deep learning experimentation, feature scenario comparison, model evaluation, and deployment of a trained forecasting model as an interactive application.',

  metrics: [
    {
      value: 'GRU',
      label: 'MODEL',
      detail: 'Gated Recurrent Unit for monthly time-series forecasting',
    },
    {
      value: '4',
      label: 'SCENARIOS',
      detail: 'Compared different combinations of gold, USD, and inflation features',
    },
    {
      value: '5.20%',
      label: 'TEST MAPE',
      detail: 'Mean Absolute Percentage Error on the test set',
    },
    {
      value: '0.924',
      label: 'TEST R²',
      detail: 'Coefficient of determination on the test set',
    },
  ],

  workflow: [
    'Prepare and organize monthly gold price and economic data',
    'Create six-month sequences for time-series forecasting',
    'Train GRU models across four feature scenarios',
    'Compare scenarios using validation performance',
    'Evaluate the selected model on unseen test data',
    'Deploy the forecasting model through Streamlit',
  ],

  skills: [
    'Time Series Forecasting',
    'GRU',
    'Deep Learning',
    'TensorFlow',
    'Feature Engineering',
    'Model Evaluation',
    'Data Preprocessing',
    'Streamlit',
  ],

  fullTechStack: {
    languages: ['Python'],
    libraries: [
      'TensorFlow',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'Streamlit',
    ],
    algorithms: [
      'GRU',
      'Time-Series Forecasting',
    ],
    methods: [
      'Feature Scaling',
      'Sequence Generation',
      'Scenario Comparison',
      'MAE',
      'RMSE',
      'MAPE',
      'R²',
    ],
  },
},
  {
  id: 'national-energy-analysis',
  image: '/images/projects/national-energy-analysis.webp',
  category: 'Data Analysis',
  year: '2025',
  title: 'National Electricity Consumption & Energy Efficiency Analysis',
  link: 'https://listrik.streamlit.app/',

  stack: [
    'Python',
    'Pandas',
    'Statistical Analysis',
    'Multiple Linear Regression',
    'IBM Granite',
  ],

  overview:
    'An analysis of electricity consumption, population, and regional economic data across 34 Indonesian provinces from 2017–2023. The project develops energy-efficiency metrics from GDP/PDRB per capita and electricity consumption per capita, applies multiple linear regression, and uses IBM Granite for AI-assisted classification and policy insights.',

  recruiterPerspective:
    'Demonstrates practical data analysis, statistical modeling, visualization-oriented reasoning, and the use of generative AI to support structured classification and interpretation.',

  metrics: [
    {
      value: '34',
      label: 'PROVINCES',
      detail: 'National coverage across Indonesian provinces',
    },
    {
      value: '2017–23',
      label: 'PERIOD',
      detail: 'Seven years of consumption and economic data',
    },
    {
      value: 'MLR',
      label: 'MODEL',
      detail: 'Multiple Linear Regression for relationship analysis',
    },
    {
      value: 'AI',
      label: 'INSIGHTS',
      detail: 'IBM Granite-assisted classification and policy insights',
    },
  ],

  workflow: [
    'Integrate provincial electricity, population, and PDRB data',
    'Build per-capita consumption and energy-efficiency metrics',
    'Analyze relationships with multiple linear regression',
    'Classify patterns and summarize policy insights with IBM Granite',
  ],

  skills: [
    'Data Analysis',
    'Statistical Analysis',
    'Data Visualization',
    'Multiple Linear Regression',
    'IBM Granite / Generative AI',
    'Data-Driven Decision Making',
  ],

  fullTechStack: {
    languages: ['Python'],
    libraries: ['Pandas', 'NumPy'],
    algorithms: ['Multiple Linear Regression', 'AI-based Classification'],
    methods: [
      'Per-capita Metrics',
      'Energy-efficiency Analysis',
      'Statistical Classification',
      'Policy Insight Generation',
    ],
  },
},
  {
  id: 'home-credit',
  image: '/images/projects/home-credit.webp',
  category: 'Machine Learning',
  year: '2024',
  title: 'Bank Loan Approval Classification',
  link: 'https://pinjaman-cvau8lsjucr8poxn2qlnri.streamlit.app/#hasil-prediksi',

  stack: [
    'Python',
    'Logistic Regression',
    'Random Forest',
    'XGBoost',
    'Scikit-learn',
  ],

  overview:
    'A comparative machine learning study for bank loan approval classification. The project applies preprocessing, feature engineering, feature selection, encoding, normalization, and SMOTE, then compares Logistic Regression, Random Forest, and XGBoost using Accuracy, Precision, Recall, F1-score, and AUC.',

  recruiterPerspective:
    'Demonstrates a rigorous classification workflow, comparative model evaluation, and research communication. This project became the basis of a JAIC publication.',

  metrics: [
    {
      value: '3',
      label: 'MODELS',
      detail: 'Logistic Regression, Random Forest, and XGBoost',
    },
    {
      value: 'SMOTE',
      label: 'BALANCING',
      detail: 'Class imbalance handled during preprocessing',
    },
    {
      value: 'AUC',
      label: 'EVALUATION',
      detail: 'Measured alongside Accuracy, Precision, Recall, and F1-score',
    },
    {
      value: 'JAIC',
      label: 'PUBLICATION',
      detail: 'Published as first author in JAIC, Vol. 9 No. 5',
    },
  ],

  workflow: [
    'Preprocess, encode, normalize, and select relevant features',
    'Apply SMOTE to address class imbalance',
    'Train Logistic Regression, Random Forest, and XGBoost',
    'Compare models using classification performance metrics',
    'Document the findings as published research',
  ],

  skills: [
    'Logistic Regression',
    'Random Forest',
    'XGBoost',
    'Classification',
    'Feature Engineering',
    'SMOTE',
    'Scikit-learn',
    'Python',
    'Model Evaluation',
  ],

  fullTechStack: {
    languages: ['Python'],
    libraries: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
    ],
    algorithms: [
      'Logistic Regression',
      'Random Forest',
      'XGBoost',
    ],
    methods: [
      'Feature Engineering',
      'Feature Selection',
      'Encoding & Normalization',
      'SMOTE',
      'AUC & F1-score',
    ],
  },
},

{
  id: 'lumpy-skin',
  category: 'Machine Learning',
  year: '2024',
  title: 'Lumpy Skin Disease Prediction',
  image: '/images/projects/lumpy-skin.webp',
  link: 'https://prediksilumpy.streamlit.app/',

  stack: [
    'Python',
    'Random Forest',
    'Scikit-learn',
    'Machine Learning',
    'Spatial Data',
    'Streamlit',
  ],

  overview:
    'A Random Forest classification application for predicting the likelihood of Lumpy Skin Disease (LSD) in cattle using spatial and environmental factors. It combines geographic coordinates with cattle population density, vapor pressure, and minimum daily temperature to generate a prediction and probability estimate, with an interactive spatial view of reported cases.',

  recruiterPerspective:
    'Demonstrates the application of machine learning to a real-world agricultural and epidemiological problem while combining tabular prediction with geographic data visualization.',

  metrics: [
    {
      value: '24.8K',
      label: 'RECORDS',
      detail: 'Dataset containing 24,803 records',
    },
    {
      value: '20',
      label: 'VARIABLES',
      detail: 'Dataset variables covering spatial and environmental information',
    },
    {
      value: '5',
      label: 'PREDICTORS',
      detail: 'Location, cattle density, vapor pressure, and minimum temperature inputs',
    },
    {
      value: 'RF',
      label: 'MODEL',
      detail: 'Random Forest classification for tabular spatial data',
    },
  ],

  workflow: [
    'Prepare spatial and environmental dataset',
    'Process and scale predictive variables',
    'Generate LSD classification and probability estimates',
    'Visualize reported LSD cases through an interactive map',
  ],

  skills: [
    'Machine Learning',
    'Random Forest',
    'Classification',
    'Feature Scaling',
    'Spatial Data',
    'Data Cleaning',
    'Scikit-learn',
    'Streamlit',
  ],

  fullTechStack: {
    languages: ['Python'],
    libraries: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Streamlit',
    ],
    algorithms: [
      'Random Forest',
    ],
    methods: [
      'Feature Scaling',
      'Spatial Analysis',
      'Probability Estimation',
      'Data Visualization',
    ],
  },
},

  {
  id: 'carbon-emission',
  category: 'Machine Learning',
  year: '2024',
  title: 'Vehicle CO₂ Emission Prediction',
  image: '/images/projects/carbon-emission.webp',
  link: 'https://prediksiemisi.streamlit.app/',

  stack: [
    'Python',
    'Scikit-learn',
    'Linear Regression',
    'Regression',
    'Streamlit',
  ],

  overview:
    'A Linear Regression application to estimate vehicle carbon dioxide (CO₂) emissions in grams per kilometer. The model uses engine size, cylinders, and city, highway, and combined fuel-consumption attributes, then presents predictions through Streamlit.',

  recruiterPerspective:
    'Demonstrates an end-to-end machine learning workflow from structured vehicle data and feature preprocessing to model inference and deployment as an interactive application.',

  metrics: [
    {
      value: '5',
      label: 'INPUT FEATURES',
      detail: 'Engine size, cylinders, city, highway, and combined fuel consumption',
    },
    {
      value: 'g/km',
      label: 'OUTPUT',
      detail: 'Estimated carbon dioxide emissions per kilometer',
    },
    {
      value: 'LR',
      label: 'MODEL',
      detail: 'Linear Regression for structured vehicle data',
    },
    {
      value: 'LIVE',
      label: 'DEPLOYMENT',
      detail: 'Interactive Streamlit application',
    },
  ],

  workflow: [
    'Collect vehicle specifications and fuel consumption data',
    'Scale the model input features',
    'Process the input through the trained prediction model',
    'Generate estimated CO₂ emissions in grams per kilometer',
  ],

  skills: [
    'Linear Regression',
    'Regression',
    'Feature Scaling',
    'Data Preprocessing',
    'Python',
    'Scikit-learn',
    'Streamlit',
    'Model Deployment',
  ],

  fullTechStack: {
    languages: ['Python'],
    libraries: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Streamlit',
    ],
    algorithms: [
      'Linear Regression',
    ],
    methods: [
      'Feature Scaling',
      'Model Inference',
      'Structured Data Processing',
    ],
  },
},

  {
  id: 'jgo',
  category: 'Mobile Application',
  year: '2024',
  title: 'J-Go — Jogja Uncovered',
  image: '/images/projects/jgo.webp',
  link: 'https://drive.google.com/file/d/1rvvISrfV_R5q-FthAd9Tb8GrupPHUZt/view?usp=drivesdk',

  stack: [
    'Machine Learning',
    'Recommendation System',
    'TensorFlow Lite',
    'Flutter',
    'Google Cloud',
  ],

  overview:
    'J-Go (Jogja Uncovered) is a Bangkit Academy 2024 mobile application designed to help travelers discover lesser-known destinations in Yogyakarta. Built by a multidisciplinary Machine Learning, Cloud Computing, and Mobile Development team, it combines recommendations, maps, destination information, a multilingual virtual guide, and user feedback.',

  recruiterPerspective:
    'Demonstrates experience working on a multidisciplinary product that combines machine learning, recommendation systems, mobile development, and cloud technologies to address a real-world tourism problem.',

  metrics: [
    {
      value: 'ML',
      label: 'RECOMMENDATION',
      detail: 'Personalized tourism recommendation based on user context',
    },
    {
      value: 'ID + EN',
      label: 'LANGUAGES',
      detail: 'Multilingual support for Indonesian and international users',
    },
    {
      value: '5+',
      label: 'FEATURES',
      detail: 'Maps, recommendations, destination information, virtual guide, and feedback',
    },
    {
      value: '7',
      label: 'TEAM',
      detail: 'Multidisciplinary project involving ML, cloud, and mobile development',
    },
  ],

  workflow: [
    'Identify tourism accessibility and hidden-destination discovery problems',
    'Develop tourism recommendations based on user context',
    'Integrate machine learning with the mobile application',
    'Integrate cloud and application components',
    'Deploy, test, and debug the integrated system',
  ],

  skills: [
    'Machine Learning',
    'Recommendation System',
    'TensorFlow Lite',
    'Flutter',
    'Mobile Development',
    'Google Cloud',
    'Product Development',
    'System Integration',
  ],

  fullTechStack: {
    languages: [
      'Python',
    ],
    libraries: [
      'TensorFlow Lite',
    ],
    algorithms: [
      'Recommendation System',
    ],
    methods: [
      'Personalized Recommendation',
      'User Preference Analysis',
      'System Integration',
      'Mobile Application Development',
      'Cloud Deployment',
    ],
  },
},
];
