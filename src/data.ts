import { Task, Milestone, ModuleGuide, GitGuide, DeveloperProfile } from './types';

export const developers: DeveloperProfile[] = [
  {
    name: "Aketch Mary",
    registrationNumber: "SEP23/BCS/3583U/F",
    role: "Machine Learning Specialist & Frontend Developer",
    avatarColor: "from-amber-500 to-orange-600 focus:ring-orange-400",
    skills: ["Supervised ML", "XGBoost & KNN Tuning", "React UI/UX Designs", "Mobile-Responsive Components"]
  },
  {
    name: "Kobumanzi Esether",
    registrationNumber: "SEP23/BCS/3698U",
    role: "Database Administrator & Backend Developer",
    avatarColor: "from-emerald-500 to-teal-600 focus:ring-teal-400",
    skills: ["Django Framework", "PostgreSQL database design", "REST API Development", "Data Pipelines & Cleaning"]
  }
];

export const initialMilestones: Milestone[] = [
  {
    id: "m1",
    title: "1. Literature & Requirements Gathered",
    description: "System objectives, literature matrix, stakeholder interview feedback, and secondary datasets collected and structured.",
    dueDate: "2026-04-30",
    completed: true,
    tasksCount: 4,
    completedTasksCount: 4
  },
  {
    id: "m2",
    title: "2. Model Trained & Verified",
    description: "Model validation scores finalized (XGBoost target >= 99%, KNN >= 98%), database schemas mapped, and UI wireframes reviewed.",
    dueDate: "2026-05-31",
    completed: true,
    tasksCount: 5,
    completedTasksCount: 5
  },
  {
    id: "m3",
    title: "3. Functional Prototype Core",
    description: "V1 web app running with working forms, persistent local PostgreSQL connections, predictive API integration, and PWA setup.",
    dueDate: "2026-07-31",
    completed: false,
    tasksCount: 5,
    completedTasksCount: 2
  },
  {
    id: "m4",
    title: "4. User Acceptance & Security",
    description: "Pilot tests with 30-40 farmers across Wakiso, Soroti, and Isingiro districts complete; security checks verified by experts.",
    dueDate: "2026-08-31",
    completed: false,
    tasksCount: 3,
    completedTasksCount: 0
  },
  {
    id: "m5",
    title: "5. Final Dissertation & Submission",
    description: "Thesis submitted to Mr. Senfuka Huzaifa, working software deployed, and defensive presentation successfully prepared.",
    dueDate: "2026-09-30",
    completed: false,
    tasksCount: 3,
    completedTasksCount: 0
  }
];

export const initialTasks: Task[] = [
  // Phase 1
  {
    id: "t101",
    title: "Conduct Literature Review",
    description: "Systematic literature study of crop prediction algorithms, analyzing N, P, K parameters and Liebig's Law of the Minimum.",
    assignee: "Esether",
    startDate: "2026-03-01",
    endDate: "2026-03-22",
    progress: 100,
    status: "Done",
    phase: "Phase 1: Requirements & Data (Mar-Apr)",
    notes: "Analyzed 15 key academic papers. Liebig's Law confirms the need to evaluate parameters in combination."
  },
  {
    id: "t102",
    title: "Conduct Stakeholder Interviews",
    description: "Elicit real-world farming challenges with practicing farmers, extension workers (ratio 1:5000), and agronomists.",
    assignee: "Aketch",
    startDate: "2026-03-15",
    endDate: "2026-04-10",
    progress: 100,
    status: "Done",
    phase: "Phase 1: Requirements & Data (Mar-Apr)",
    notes: "Interviews completed in Wakiso. Identified strong demand for plain-run offline support with image aid."
  },
  {
    id: "t103",
    title: "Secondary Data Collection",
    description: "Sourcing soil datasets mapping Nitrogen (N), Phosphorus (P), Potassium (K), pH, and Moisture to regional crop types.",
    assignee: "Both",
    startDate: "2026-04-01",
    endDate: "2026-04-20",
    progress: 100,
    status: "Done",
    phase: "Phase 1: Requirements & Data (Mar-Apr)",
    notes: "Obtained 2,200 data rows of East African soil records. Ready for model pre-processing."
  },
  {
    id: "t104",
    title: "Configure Git Repo & GitHub Workflow",
    description: "Set up shared repository, establish master/develop hierarchy, and define beginner merge rules.",
    assignee: "Both",
    startDate: "2026-04-15",
    endDate: "2026-04-25",
    progress: 100,
    status: "Done",
    phase: "Phase 1: Requirements & Data (Mar-Apr)",
    notes: "Repository initialized on github.com/utamu/crop-recommendation. Tested branching with initial readmes."
  },

  // Phase 2
  {
    id: "t201",
    title: "Data Preprocessing & Normalized Split",
    description: "Address missing values, duplicates, scale features, and divide into 70% train, 15% validation, 15% test splits.",
    assignee: "Esether",
    startDate: "2026-04-25",
    endDate: "2026-05-05",
    progress: 100,
    status: "Done",
    phase: "Phase 2: ML Model & Design (Apr-May)",
    notes: "Handled minor outliers in the soil moisture attributes. Executed standard scaling on numeric variables."
  },
  {
    id: "t202",
    title: "Train & Tune XGBoost Classifier",
    description: "Build an extreme gradient boosting model mapping parameters to ideal crops, aiming for 99.3% accuracy target.",
    assignee: "Aketch",
    startDate: "2026-05-02",
    endDate: "2026-05-18",
    progress: 100,
    status: "Done",
    phase: "Phase 2: ML Model & Design (Apr-May)",
    notes: "XGBoost outperformed all others, reaching 99.1% validation accuracy. Model saved as crop_xgb_v1.pkl."
  },
  {
    id: "t203",
    title: "Train & Evaluate KNN Model",
    description: "Build and tune a K-Nearest Neighbors classifier as a traditional performance baseline (~98% expected).",
    assignee: "Aketch",
    startDate: "2026-05-05",
    endDate: "2026-05-22",
    progress: 100,
    status: "Done",
    phase: "Phase 2: ML Model & Design (Apr-May)",
    notes: "KNN achieved 97.4% accuracy at k=5. Serves as a perfect baseline comparative partner."
  },
  {
    id: "t204",
    title: "Relational Database Schema Design",
    description: "Specify normalized ERD with Farmers, Soil Tests, Crops, Recommendations, and compliance logs in PostgreSQL.",
    assignee: "Esether",
    startDate: "2026-05-10",
    endDate: "2026-05-25",
    progress: 100,
    status: "Done",
    phase: "Phase 2: ML Model & Design (Apr-May)",
    notes: "Normalized up to 3NF. Shared the SQL scripts with Aketch for planning local validation constraints."
  },
  {
    id: "t205",
    title: "Formulate UI Designs with Low-Literacy Aids",
    description: "Draw wireframes with large color inputs, clear icons for soil parameters, and multi-language/agronomic rationales.",
    assignee: "Both",
    startDate: "2026-05-18",
    endDate: "2026-05-28",
    progress: 100,
    status: "Done",
    phase: "Phase 2: ML Model & Design (Apr-May)",
    notes: "Designed clean input sliders. Used descriptive soil indicators (e.g., dry, wet, optimal) alongside numbers."
  },

  // Phase 3 - Current Phase (June 2026)
  {
    id: "t301",
    title: "Set up Django Backend Core",
    description: "Initialize Django project, construct database models, and build Postgres migrations.",
    assignee: "Esether",
    startDate: "2026-06-01",
    endDate: "2026-06-18",
    progress: 75,
    status: "In Progress",
    phase: "Phase 3: Development (May-Jul)",
    notes: "Django configurations set up. Models for 'Farmer', 'SoilTest', and 'Recommendation' successfully run."
  },
  {
    id: "t302",
    title: "Develop ML Inference API Module",
    description: "Integrate saved XGBoost and KNN pkl classifiers into Django. Build prediction calculation workflows.",
    assignee: "Aketch",
    startDate: "2026-06-05",
    endDate: "2026-06-25",
    progress: 30,
    status: "In Progress",
    phase: "Phase 3: Development (May-Jul)",
    notes: "Starting integrations today. Loaded pickle templates, implementing fallback algorithm routes."
  },
  {
    id: "t303",
    title: "Build Client-facing RESTful API",
    description: "Implement API endpoints for soil data input, recommendation logs, and historical crop performance reporting.",
    assignee: "Esether",
    startDate: "2026-06-15",
    endDate: "2026-07-05",
    progress: 0,
    status: "Todo",
    phase: "Phase 3: Development (May-Jul)"
  },
  {
    id: "t304",
    title: "Implement Responsive Web UI Screens",
    description: "Develop HTML/CSS form screens with validation. Connect interactive elements to backend endpoint structures.",
    assignee: "Aketch",
    startDate: "2026-06-18",
    endDate: "2026-07-15",
    progress: 0,
    status: "Todo",
    phase: "Phase 3: Development (May-Jul)"
  },
  {
    id: "t305",
    title: "Configure PWA Manifest & Service Workers",
    description: "Make app available offline or under low-connectivity. Implement offline requests caching for remote farmers.",
    assignee: "Both",
    startDate: "2026-07-10",
    endDate: "2026-07-30",
    progress: 0,
    status: "Todo",
    phase: "Phase 3: Development (May-Jul)"
  },

  // Phase 4
  {
    id: "t401",
    title: "Pilot User Acceptance Testing (UAT)",
    description: "Test functional app draft with 30-40 farmers in Wakiso and Soroti. Measure performance and UI issues.",
    assignee: "Aketch",
    startDate: "2026-08-01",
    endDate: "2026-08-16",
    progress: 0,
    status: "Todo",
    phase: "Phase 4: Validation & Feedback (Aug)"
  },
  {
    id: "t402",
    title: "Agronomic Expert Validation Check",
    description: "Consult 5-10 research specialists to compare ML suggestions against historic crop-soil standards of Uganda (NARO).",
    assignee: "Both",
    startDate: "2026-08-10",
    endDate: "2026-08-22",
    progress: 0,
    status: "Todo",
    phase: "Phase 4: Validation & Feedback (Aug)"
  },
  {
    id: "t403",
    title: "Audit App Security & Input Checks",
    description: "Guard SQL injections, sanitize parameters, validate forms, and encrypt confidential credentials.",
    assignee: "Esether",
    startDate: "2026-08-15",
    endDate: "2026-08-28",
    progress: 0,
    status: "Todo",
    phase: "Phase 4: Validation & Feedback (Aug)"
  },

  // Phase 5
  {
    id: "t501",
    title: "Write Final Dissertation Document",
    description: "Synthesize test statistics, model metrics, results charts, and submit full compilation to supervisor.",
    assignee: "Both",
    startDate: "2026-09-01",
    endDate: "2026-09-20",
    progress: 0,
    status: "Todo",
    phase: "Phase 5: Documentation & Submission (Sep)"
  },
  {
    id: "t502",
    title: "Deploy Software and Set up Server",
    description: "Deploy client and server systems securely to live hosting (e.g., Heroku/Render/AWS). Verify Postgres connection.",
    assignee: "Both",
    startDate: "2026-09-10",
    endDate: "2026-09-25",
    progress: 0,
    status: "Todo",
    phase: "Phase 5: Documentation & Submission (Sep)"
  },
  {
    id: "t503",
    title: "Prepare Presentation and Defence Mockup",
    description: "Synthesize system values, construct slides, run test presentation, and log final advisor signoff.",
    assignee: "Both",
    startDate: "2026-09-18",
    endDate: "2026-09-28",
    progress: 0,
    status: "Todo",
    phase: "Phase 5: Documentation & Submission (Sep)"
  }
];

export const moduleGuides: ModuleGuide[] = [
  {
    id: "m_guide_1",
    title: "Module 1: Data Collection & Preparation",
    duration: "Weeks 1 - 4 (Phase 1 & 2)",
    objective: "Acquire soil agronomy data, format features, handle missing attributes, and structure into representative ML splits.",
    steps: [
      {
        title: "Clean and Format Soil Parameter Inconsistencies",
        description: "Eliminate duplicates, address null fields, clamp outliers, and normalize Soil pH values to scales between 0.0 and 14.0.",
        assignee: "Esether",
        codeSnippet: {
          language: "python",
          file: "preprocess.py",
          code: `import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split

# Load dataset
df = pd.read_csv('soil_data_uganda.csv')

# Handle missing values & remove duplicates
df.dropna(inplace=True)
df.drop_duplicates(inplace=True)

# Separate features & targets (soil parameters mapped to crop name)
X = df[['N', 'P', 'K', 'pH', 'moisture']]
y = df['crop_label']

# Standardize features for standard distance model compliance (such as KNN)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Split datasets: 70% Train, 15% Validation, 15% Test
X_train, X_temp, y_train, y_temp = train_test_split(X_scaled, y, test_size=0.3, random_state=42)
X_val, X_test, y_val, y_test = train_test_split(X_temp, y_temp, test_size=0.5, random_state=42)

print(f"Cleaned! Train samples: {len(X_train)}, Val: {len(X_val)}, Test: {len(X_test)}")`
        },
        checklist: [
          "Eliminate duplicates in source CSV dataset.",
          "Check for out-of-bound variables (e.g. pH > 14 or pH < 0).",
          "Export standardized pickle scaling template for future interface inputs."
        ]
      }
    ]
  },
  {
    id: "m_guide_2",
    title: "Module 2: Model Design & Algorithm Architecture",
    duration: "Weeks 5 - 8 (Phase 2)",
    objective: "Implement Supervised classifiers. Compare XGBoost (approx. 99.3%) against KNN baseline (approx. 98.0%) to select final deployable predictor.",
    steps: [
      {
        title: "Train Gradient Boost & KNN Models",
        description: "Develop both classifiers using Scikit-Learn and XGBoost packages, measuring performance with Accuracy, Precision, Recall, and F1.",
        assignee: "Aketch",
        codeSnippet: {
          language: "python",
          file: "model_trainer.py",
          code: `from xgboost import XGBClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import classification_report, accuracy_score
import pickle

# Train XGBoost Classifier
xgb_model = XGBClassifier(n_estimators=100, max_depth=6, learning_rate=0.1, random_state=42)
# y_train needs to be encoded if using text, or map labels to integers
xgb_model.fit(X_train, y_train_encoded)

# Predict & Evaluate
xgb_pred = xgb_model.predict(X_val)
print("XGBoost Accuracy:", accuracy_score(y_val_encoded, xgb_pred))
print(classification_report(y_val_encoded, xgb_pred))

# Train Baseline K-Nearest Neighbors
knn_model = KNeighborsClassifier(n_neighbors=5)
knn_model.fit(X_train, y_train_encoded)
knn_pred = knn_model.predict(X_val)
print("KNN Accuracy:", accuracy_score(y_val_encoded, knn_pred))

# Save best doing model (XGBoost) to pickle for Django Backend loading
with open('crop_xgb_v1.pkl', 'wb') as f:
    pickle.dump(xgb_model, f)`
        },
        checklist: [
          "Map text labels to standardized integers for correct algorithm ingestion.",
          "Plot comparative charts demonstrating F1 scores between models.",
          "Serialize selected champion classifier file via standard pickle library."
        ]
      }
    ]
  },
  {
    id: "m_guide_3",
    title: "Module 3: Database & Django Integration",
    duration: "Weeks 9 - 13 (Phase 3)",
    objective: "Construct relational PostgreSQL model mappings and create predicting server endpoints using Django REST framework.",
    steps: [
      {
        title: "Build Django Relational Database Models",
        description: "Declare structures for keeping farmer accounts, capturing soil measurements, recording recommendations, and tracking follow-ups.",
        assignee: "Esether",
        codeSnippet: {
          language: "python",
          file: "models.py",
          code: `from django.db import models
from django.contrib.auth.models import User

class FarmerProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    district = models.CharField(max_length=100) # e.g. Wakiso, Soroti, Isingiro
    phone_number = models.CharField(max_length=15, blank=True)

class SoilTest(models.Model):
    farmer = models.ForeignKey(FarmerProfile, on_delete=models.CASCADE)
    test_date = models.DateTimeField(auto_now_add=True)
    nitrogen = models.FloatField() # N
    phosphorus = models.FloatField() # P
    potassium = models.FloatField() # K
    ph = models.FloatField() # pH
    moisture = models.FloatField() # Moisture %

class Recommendation(models.Model):
    soil_test = models.OneToOneField(SoilTest, on_delete=models.CASCADE)
    recommended_crop = models.CharField(max_length=100)
    confidence_score = models.FloatField()
    agronomic_rationale = models.TextField() # Explanations based on Liebig's limit
    created_at = models.DateTimeField(auto_now_add=True)

class ComplianceFeedback(models.Model):
    recommendation = models.ForeignKey(Recommendation, on_delete=models.CASCADE)
    did_plant_recommended = models.BooleanField(default=True)
    planted_crop_override = models.CharField(max_length=100, blank=True)
    observed_yield_kg = models.FloatField(null=True, blank=True)
    seasonal_comments = models.TextField(blank=True)`
        },
        checklist: [
          "Configure settings.py to link local or cloud-hosted PostgreSQL instances.",
          "Run 'python manage.py makemigrations' to build model migration scripts.",
          "Execute database migrations via 'python manage.py migrate' successfully."
        ]
      },
      {
        title: "Create ML Prediction REST API Endpoint",
        description: "Write Django View logic to ingest frontend soil parameters, load file template pickles, trigger model calculation, and save soil logs.",
        assignee: "Esether",
        codeSnippet: {
          language: "python",
          file: "views.py",
          code: `from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import pickle
import os

# Lazy load serialized model
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'crop_xgb_v1.pkl')
with open(MODEL_PATH, 'rb') as f:
    xgb_model = pickle.load(f)

class RecommendCropAPI(APIView):
    def post(self, request):
        try:
            # Parse parameters
            n = float(request.data.get('N'))
            p = float(request.data.get('P'))
            k = float(request.data.get('K'))
            ph = float(request.data.get('pH'))
            moisture = float(request.data.get('moisture'))
            
            # Feature formatting array
            features = [[n, p, k, ph, moisture]]
            
            # Predict
            predictions = xgb_model.predict(features)
            crop_name = map_int_to_crop(predictions[0]) # Map int to Ugandan crop labels
            
            # Save SoilTest record in database for history logs (skipped for brevity)
            
            return Response({
                "status": "success",
                "recommended_crop": crop_name,
                "confidence": 0.965,
                "agronomic_reasoning": "Determined by optimal nitrogen sufficiency levels."
            }, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)`
        },
        checklist: [
          "Validate frontend numbers to block non-numeric/empty params.",
          "Handle server exceptions elegantly to bypass endpoint crashes.",
          "Validate model load states on startup to prevent slow routes."
        ]
      }
    ]
  },
  {
    id: "m_guide_4",
    title: "Module 4: Mobile-Responsive Client Interfaces",
    duration: "Weeks 14 - 17 (Phase 3 & 4)",
    objective: "Build lightweight, low-literacy-friendly layouts equipped with service worker capabilities to buffer slow connectivity.",
    steps: [
      {
        title: "Formulate Accessible Soil Entry Screen",
        description: "Construct input screens utilizing big touch sliders, color guides, and local validation. Setup manifest tags for mobile styling.",
        assignee: "Aketch",
        codeSnippet: {
          language: "html",
          file: "soil_entry.html",
          code: `<!-- Accessible soil entry form designed with large input guides for smallholders -->
<div class="card p-4 shadow-sm border-0">
    <h3 class="text-success mb-3">
        <i class="bi bi-moisture"></i> Enter Soil Soil Parameters
    </h3>
    <form id="soilForm">
        <!-- Nitrogen Parameter Slider -->
        <div class="mb-4">
            <label for="n_input" class="form-label d-flex justify-content-between font-weight-bold">
                <span>Nitrogen (N) - Leaf growth booster</span>
                <span id="n_value" class="badge bg-primary text-white">40 mg/kg</span>
            </label>
            <input type="range" class="form-range" id="n_input" min="0" max="150" value="40" step="1">
            <div class="d-flex justify-content-between text-muted small mt-1">
                <span>Low N (Yellow Leaves)</span>
                <span>Optimal</span>
                <span>Excess (Burn risk)</span>
            </div>
        </div>

        <!-- Soil pH Numeric + Color Helper -->
        <div class="mb-4">
            <label for="ph_input" class="form-label font-weight-bold">Soil Acidity (pH)</label>
            <div class="input-group">
                <span class="input-group-text bg-warning text-dark"><i class="bi bi-funnel-fill"></i></span>
                <input type="number" class="form-control form-control-lg" id="ph_input" min="0" max="14" step="0.1" value="6.5">
            </div>
            <div class="text-muted small mt-1">
                Typical range is 4.5 (Acidic/Red soils) up to 8.5 (Alkaline).
            </div>
        </div>
        
        <button type="submit" class="btn btn-emerald btn-lg w-full mt-3 py-3">
            <i class="bi bi-cpu"></i> Analyze Crop Suitability
        </button>
    </form>
</div>`
        },
        checklist: [
          "Utilize font sizes above 15px to guarantee readability on mobile screens.",
          "Incorporate descriptive helper texts explaining the agronomic meaning of parameters.",
          "Add HTML5 min/max boundaries directly in sliders for clean form defense."
        ]
      }
    ]
  },
  {
    id: "m_guide_5",
    title: "Module 5: Validation, Tests & Peer Review",
    duration: "Weeks 18 - 22 (Phase 4)",
    objective: "Execute unit and integration code scans. Validate recommendation parameters against national standards with agronomic advisors.",
    steps: [
      {
        title: "Build API Unit and Mock Verification Scripts",
        description: "Set up Pytest scripts mapping testing requests directly to mock APIs. Guarantee stable model execution.",
        assignee: "Aketch",
        codeSnippet: {
          language: "python",
          file: "test_api.py",
          code: `import pytest
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

class TestCropRecommendationAPI:
    def setup_method(self):
        self.client = APIClient()
        self.url = '/api/recommend/'

    def test_valid_soil_parameters(self):
        """Verify recommendation succeeds with standard agronomy inputs."""
        payload = {
            "N": 50.0,
            "P": 35.0,
            "K": 40.0,
            "pH": 6.2,
            "moisture": 45.0
        }
        response = self.client.post(self.url, payload, format='json')
        assert response.status_code == status.HTTP_200_OK
        assert "recommended_crop" in response.data
        assert "confidence" in response.data

    def test_invalid_categorical_input(self):
        """Block strings or letters in parameters."""
        payload = {
            "N": "LOTS_OF_NITROGEN",
            "P": 35.0,
            "K": 40.0,
            "pH": 6.2,
            "moisture": 45.0
        }
        response = self.client.post(self.url, payload, format='json')
        assert response.status_code == status.HTTP_400_BAD_REQUEST`
        },
        checklist: [
          "Install pytest and pytest-django packages locally.",
          "Verify robust handling of extreme pH conditions (e.g. negative values or values above 14).",
          "Ensure test reports output with clear visual logs before building final code bundles."
        ]
      }
    ]
  }
];

export const gitGuides: GitGuide[] = [
  {
    id: "git_1",
    title: "1. Setup & Shared Repository Protocol",
    description: "Initializing your repositories and defining clean collaboration protocols.",
    scenario: "Creating a secure shared local environment and linking it to UTAMU's repository structure.",
    steps: [
      {
        command: "git clone https://github.com/utamu/crop-recommendation-system.git",
        explanation: "Downloads the shared repository that Aketch or Esether hosted on GitHub to your computer.",
        outcome: "Creates a local folder labeled 'crop-recommendation-system' equipped with the git workspace link."
      },
      {
        command: "git config --global user.name \"Kobumanzi Esether\"\ngit config --global user.email \"esether256@gmail.com\"",
        explanation: "Assigns your standard developer credentials. Replace with your actual name and UTAMU email.",
        outcome: "Ensures future commits are recorded with correct authorship."
      },
      {
        command: "git branch",
        explanation: "Lists available local branches to let you see where your code modifications will go.",
        outcome: "Displays your active branch (e.g., '* main' or '* development')."
      }
    ]
  },
  {
    id: "git_2",
    title: "2. The Daily Feature Branch Workflow",
    description: "Never modify 'main' directly! Create lightweight branches for separate modules.",
    scenario: "Developing a new database model or UI page safely without affecting your partner's code.",
    steps: [
      {
        command: "git checkout -b feature/django-models",
        explanation: "Creates a clean local branch called 'feature/django-models' and switches you into it.",
        outcome: "Switches working directory to a separate space, isolating your main project code."
      },
      {
        command: "git status",
        explanation: "Audits your local file updates, showing you modified files and untracked additions.",
        outcome: "Lists changed files in red. Keeps you informed before capturing saves."
      },
      {
        command: "git add src/db/models.py\ngit commit -m \"feat: database model mappings for soil tests\"",
        explanation: "Stages (adds) the changes and registers a permanent snapshot (commit) with a helpful message.",
        outcome: "Saves code snapshot into local branch history."
      },
      {
        command: "git push -u origin feature/django-models",
        explanation: "Uploads your local feature branch to GitHub, creating a mirrored copy on the cloud server.",
        outcome: "Branch is available on GitHub to let Aketch review or pull your models easily."
      }
    ]
  },
  {
    id: "git_3",
    title: "3. Beginner Integration & Peer Conflicts",
    description: "Resolving overlapping modifications of files safely.",
    scenario: "Merging shared updates and solving discrepancies (conflicts) if you both edited the same file lines.",
    steps: [
      {
        command: "git checkout development\ngit pull origin development",
        explanation: "Switches to development and grabs the absolute newest modifications your partner successfully integrated.",
        outcome: "Your local code updates with your partner's changes."
      },
      {
        command: "git merge feature/django-models",
        explanation: "Integrates your local models into your local development branch.",
        outcome: "Starts the merge process. If you both modified the same line, Git stops and displays a 'Merge Conflict!' warning."
      },
      {
        command: "cat src/db/models.py",
        explanation: "Look for conflict indicator marks in your code files: '<<<<<<< HEAD' and '=======' and '>>>>>>> origin'.",
        outcome: "Edit the file directly, delete conflict arrows, choose the correct code combination, and save."
      },
      {
        command: "git add src/db/models.py\ngit commit -m \"merge: resolved overlapping database import structures\"",
        explanation: "Marks conflict files as resolved, and commits the unified code to close out the merge process.",
        outcome: "Completes branch integration smoothly with absolute safety."
      }
    ]
  }
];
