import json
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_TP_DIR = os.path.join(BASE_DIR, "website", "downloads", "en", "tp")
os.makedirs(OUT_TP_DIR, exist_ok=True)


def make_nb(cells):
    return {
        "cells": cells,
        "metadata": {
            "kernelspec": {
                "display_name": "Python 3 (ipykernel)",
                "language": "python",
                "name": "python3",
            },
            "language_info": {
                "name": "python",
                "version": "3.10",
            },
        },
        "nbformat": 4,
        "nbformat_minor": 5,
    }


def md_cell(text):
    return {
        "cell_type": "markdown",
        "metadata": {},
        "source": [line + "\n" for line in text.split("\n")],
    }


def code_cell(code):
    return {
        "cell_type": "code",
        "execution_count": None,
        "metadata": {},
        "outputs": [],
        "source": [line + "\n" for line in code.split("\n")],
    }


# 1. TP00: Getting Started with Python & Jupyter
cells_00 = [
    md_cell("""# Practical Lab 00: Getting Started with Python & Jupyter for Biochemistry
**Master 2 Applied Biochemistry — University M'Hamed Bougara of Boumerdès (UMBB)**  
*Lecturer: Dr. Sarra BENMOUMOU-HOSNI (Ph.D.)*

---

## Lab Objectives:
1. Discover the interactive Jupyter Notebook environment.
2. Import the main scientific libraries: `pandas` (tables), `seaborn`, and `matplotlib` (plotting).
3. Load a laboratory CSV dataset and compute fundamental descriptive statistics (Mean, Standard Deviation SD, Standard Error of the Mean SEM).
4. Produce transparent, publication-grade scientific plots (Boxplots + individual data points).

> **Note on CSV Column Names:** Raw CSV datasets use the original French column headers (`Traitement`, `Genotype`, `MDA_nmol_mg_prot`, etc.) so both French and English notebooks share the exact same data files."""),
    code_cell("""# Import required scientific libraries
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# Clean, publication-ready graphic style
sns.set_theme(style='whitegrid', font_scale=1.1)
print("Libraries loaded successfully!")"""),
    md_cell("""## 1. Loading and Exploring a Biochemistry Dataset
Here we load `peroxydation_mda_diabete.csv`, which contains hepatic oxidative stress measurements (Malondialdehyde — MDA)."""),
    code_cell("""# Load CSV dataset
df = pd.read_csv('../datasets/peroxydation_mda_diabete.csv')

# Display the first 5 rows
print("--- Data Preview ---")
display(df.head())

# Dataset dimensions
print(f"Total number of assayed samples: {len(df)}")
print(f"Available columns: {list(df.columns)}")"""),
    md_cell("""## 2. Descriptive Statistics: Mean, SD, and SEM by Group"""),
    code_cell("""# Compute Mean, Standard Deviation (SD), and sample size (n)
group_stats = df.groupby(['Traitement', 'Genotype'])['MDA_nmol_mg_prot'].agg(
    Mean='mean',
    SD='std',
    Count_n='count'
).reset_index()

# Compute Standard Error of the Mean (SEM = SD / sqrt(n))
group_stats['SEM'] = group_stats['SD'] / np.sqrt(group_stats['Count_n'])

print("--- Descriptive Statistics for MDA Levels ---")
display(group_stats.round(3))"""),
    md_cell("""## 3. Publication-Quality Scientific Visualization
In this course, we avoid opaque bar charts. Instead, we use **Boxplots overlaid with individual data points (strip/scatter plot)**."""),
    code_cell("""plt.figure(figsize=(9, 5))

# 1. Boxplot
sns.boxplot(
    data=df,
    x='Traitement',
    y='MDA_nmol_mg_prot',
    hue='Genotype',
    palette=['#1A365D', '#0D9488'],
    width=0.6,
    boxprops=dict(alpha=0.6)
)

# 2. Individual points for full transparency
sns.stripplot(
    data=df,
    x='Traitement',
    y='MDA_nmol_mg_prot',
    hue='Genotype',
    dodge=True,
    jitter=0.2,
    color='black',
    size=6
)

plt.title("Hepatic Oxidative Stress (MDA) Assessment by Condition", fontsize=14, fontweight='bold', pad=15)
plt.xlabel("Antioxidant Treatment Protocol", fontweight='bold')
plt.ylabel("MDA Level (nmol / mg protein)", fontweight='bold')
plt.legend(title='Genotype', loc='upper right')
plt.tight_layout()
plt.show()"""),
    md_cell("""## Interpretation Question for the Student:
Observe the plot above: does the treatment show the same efficacy in wild-type mice (WT) and diabetic mice (`db_db`)? What do you notice about the dispersion of individual points?"""),
]

with open(os.path.join(OUT_TP_DIR, "TP00_Getting_Started_Python_Bio.ipynb"), "w") as f:
    json.dump(make_nb(cells_00), f, indent=2)

# 2. TP01: Two-Way Crossed ANOVA
cells_01 = [
    md_cell("""# Practical Lab 01: Two-Way Crossed Analysis of Variance (ANOVA)
**Master 2 Applied Biochemistry — University M'Hamed Bougara of Boumerdès (UMBB)**  
*Lecturer: Dr. Sarra BENMOUMOU-HOSNI (Ph.D.)*

---

## Biological Context:
We investigate the hepatoprotective effect of a natural antioxidant molecule (polyphenol) administered at two doses (50 and 100 mg/kg) vs. vehicle control, in healthy mice (WT) and type-2 diabetic model mice (`db_db`).  
The response variable is hepatic **Malondialdehyde (MDA)**, a key biomarker of membrane lipid peroxidation.

## Objectives:
1. Test the main effect of Treatment, Genotype, and especially their **Interaction**.
2. Plot the interaction profile (`interaction_plot`).
3. Draw a biological conclusion regarding the therapeutic specificity of the polyphenol."""),
    code_cell("""import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import scipy.stats as stats

# Load dataset
df = pd.read_csv('../datasets/peroxydation_mda_diabete.csv')
display(df.head())"""),
    md_cell("""## 1. Interaction Profile Plot
Are the profiles parallel (additivity) or intersecting/diverging (interaction)?"""),
    code_cell("""plt.figure(figsize=(8, 5))

# Compute group means for the interaction plot
mean_data = df.groupby(['Traitement', 'Genotype'])['MDA_nmol_mg_prot'].mean().reset_index()

sns.lineplot(
    data=mean_data,
    x='Traitement',
    y='MDA_nmol_mg_prot',
    hue='Genotype',
    marker='o',
    markersize=9,
    linewidth=2.5,
    palette={'WT': '#1A365D', 'db_db': '#D97706'}
)

plt.title("Interaction Profile: Treatment x Genotype", fontsize=14, fontweight='bold')
plt.xlabel("Treatment", fontweight='bold')
plt.ylabel("Mean MDA (nmol/mg)", fontweight='bold')
plt.grid(True, linestyle='--', alpha=0.5)
plt.show()"""),
    md_cell("""## 2. Two-Way Crossed ANOVA Table"""),
    code_cell("""# Complete Two-Way ANOVA calculation
N = len(df)
grand_mean = df['MDA_nmol_mg_prot'].mean()

I = df['Traitement'].nunique()
J = df['Genotype'].nunique()
K = N // (I * J)

SS_total = ((df['MDA_nmol_mg_prot'] - grand_mean)**2).sum()

means_A = df.groupby('Traitement')['MDA_nmol_mg_prot'].mean()
SS_A = (J * K) * ((means_A - grand_mean)**2).sum()

means_B = df.groupby('Genotype')['MDA_nmol_mg_prot'].mean()
SS_B = (I * K) * ((means_B - grand_mean)**2).sum()

means_AB = df.groupby(['Traitement', 'Genotype'])['MDA_nmol_mg_prot'].mean()
SS_cell = K * ((means_AB - grand_mean)**2).sum()
SS_AB = SS_cell - SS_A - SS_B

SS_res = SS_total - SS_cell

df_A = I - 1
df_B = J - 1
df_AB = (I - 1) * (J - 1)
df_res = N - (I * J)

MS_A = SS_A / df_A
MS_B = SS_B / df_B
MS_AB = SS_AB / df_AB
MS_res = SS_res / df_res

F_A = MS_A / MS_res
F_B = MS_B / MS_res
F_AB = MS_AB / MS_res

p_A = 1 - stats.f.cdf(F_A, df_A, df_res)
p_B = 1 - stats.f.cdf(F_B, df_B, df_res)
p_AB = 1 - stats.f.cdf(F_AB, df_AB, df_res)

table_anova = pd.DataFrame({
    'Source': ['Treatment (A)', 'Genotype (B)', 'Interaction A x B', 'Residual (Error)'],
    'df': [df_A, df_B, df_AB, df_res],
    'SS': [round(SS_A, 2), round(SS_B, 2), round(SS_AB, 2), round(SS_res, 2)],
    'MS': [round(MS_A, 2), round(MS_B, 2), round(MS_AB, 2), round(MS_res, 2)],
    'F_obs': [round(F_A, 2), round(F_B, 2), round(F_AB, 2), np.nan],
    'p_value': [f'{p_A:.4e}', f'{p_B:.4e}', f'{p_AB:.4e}', np.nan]
})

print("=== TWO-WAY CROSSED ANOVA TABLE ===")
display(table_anova)"""),
    md_cell("""## 3. Biological Interpretation of Results:
- **Is the $A \\times B$ interaction statistically significant?**
- Why is the polyphenol particularly relevant for managing diabetic oxidative complications?"""),
]

with open(os.path.join(OUT_TP_DIR, "TP01_Two_Way_ANOVA_Biochemistry.ipynb"), "w") as f:
    json.dump(make_nb(cells_01), f, indent=2)

# 3. TP02: Nested ANOVA
cells_02 = [
    md_cell("""# Practical Lab 02: Hierarchical (Nested) Analysis of Variance
**Master 2 Applied Biochemistry — University M'Hamed Bougara of Boumerdès (UMBB)**  
*Lecturer: Dr. Sarra BENMOUMOU-HOSNI (Ph.D.)*

---

## Context:
Quality control in a recombinant insulin bioproduction process.
- Main factor A: 3 independent industrial batches ($I=3$).
- Nested factor B: 3 vials per batch ($J=3$, $B \\subset A$).
- Technical replicates: 3 purity measurements per vial ($K=3$, $N=27$).

## Objectives:
1. Compute the nested ANOVA and identify the correct denominator for the $F_A$ test.
2. Assess whether variability originates from batches or vials."""),
    code_cell("""import pandas as pd
import numpy as np
import scipy.stats as stats

df_nest = pd.read_csv('../datasets/production_insuline_nested.csv')
display(df_nest.head())"""),
    code_cell("""# Nested ANOVA calculation
I = df_nest['Lot'].nunique()
J = 3  # 3 vials per batch
K = 3  # 3 technical replicates per vial
N = len(df_nest)

grand_mean = df_nest['Purete_Pourcent'].mean()
SS_total = ((df_nest['Purete_Pourcent'] - grand_mean)**2).sum()

means_batch = df_nest.groupby('Lot')['Purete_Pourcent'].mean()
SS_batch = (J * K) * ((means_batch - grand_mean)**2).sum()

means_vial = df_nest.groupby(['Lot', 'Flacon'])['Purete_Pourcent'].mean()
SS_vial_total = K * ((means_vial - grand_mean)**2).sum()
SS_vial_in_batch = SS_vial_total - SS_batch

SS_res = SS_total - SS_vial_total

df_batch = I - 1
df_vial_in_batch = I * (J - 1)
df_res = I * J * (K - 1)

MS_batch = SS_batch / df_batch
MS_vial_in_batch = SS_vial_in_batch / df_vial_in_batch
MS_res = SS_res / df_res

# IMPORTANT: The main factor Batch test divides by the nested factor MS, not MS_res!
F_batch = MS_batch / MS_vial_in_batch
F_vial = MS_vial_in_batch / MS_res

p_batch = 1 - stats.f.cdf(F_batch, df_batch, df_vial_in_batch)
p_vial = 1 - stats.f.cdf(F_vial, df_vial_in_batch, df_res)

table_nest = pd.DataFrame({
    'Source': ['Batches (A)', 'Vials within Batches B(A)', 'Technical Error (Res)'],
    'df': [df_batch, df_vial_in_batch, df_res],
    'SS': [round(SS_batch, 2), round(SS_vial_in_batch, 2), round(SS_res, 2)],
    'MS': [round(MS_batch, 2), round(MS_vial_in_batch, 2), round(MS_res, 2)],
    'F_obs': [round(F_batch, 2), round(F_vial, 2), np.nan],
    'p_value': [f'{p_batch:.4f}', f'{p_vial:.4e}', np.nan]
})

print("=== NESTED ANOVA TABLE ===")
display(table_nest)"""),
    md_cell("""## Biological Interpretation & Industrial Decision:
Is the fermentation process stable across batches? Where does the observed heterogeneity come from?"""),
]

with open(os.path.join(OUT_TP_DIR, "TP02_Nested_ANOVA_Biochemistry.ipynb"), "w") as f:
    json.dump(make_nb(cells_02), f, indent=2)

# 4. TP03: Linear Regression & Bradford Assay
cells_03 = [
    md_cell("""# Practical Lab 03: Correlation and Linear Regression — Bradford Assay
**Master 2 Applied Biochemistry — University M'Hamed Bougara of Boumerdès (UMBB)**  
*Lecturer: Dr. Sarra BENMOUMOU-HOSNI (Ph.D.)*

---

## Objectives:
1. Compute the calibration line ($A_{595} = f([\\text{BSA}])$) using Ordinary Least Squares (OLS).
2. Analyze residuals and compute $R^2$.
3. Calculate the Limit of Detection (LOD) and Limit of Quantification (LOQ).
4. Quantify an unknown sample with absorbance $A_{595} = 0.427$."""),
    code_cell("""import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from scipy import stats

std_curve = pd.read_csv('../datasets/dosage_bradford.csv')
display(std_curve.head())"""),
    code_cell("""X = std_curve['BSA_ug_mL']
Y = std_curve['Absorbance_595nm']

res = stats.linregress(X, Y)
slope, intercept = res.slope, res.intercept
r2 = res.rvalue**2

print(f"Equation: A595 = {intercept:.4f} + {slope:.4f} * [BSA]")
print(f"Coefficient of determination R² = {r2:.4f}")"""),
    code_cell("""# Calibration curve plot
plt.figure(figsize=(7, 5))
plt.scatter(X, Y, color='#1A365D', s=50, label='Measurements (triplicates)')
X_grid = np.linspace(0, 25, 100)
plt.plot(X_grid, intercept + slope * X_grid, color='#0D9488', linewidth=2, label=f'OLS Fit (R²={r2:.3f})')
plt.title("Bradford Standard Curve (BSA)", fontweight='bold')
plt.xlabel("BSA Concentration (µg/mL)")
plt.ylabel("Absorbance (A595)")
plt.legend()
plt.show()"""),
    code_cell("""# LOD / LOQ and unknown sample prediction
residuals = Y - (intercept + slope * X)
s_res = np.sqrt(np.sum(residuals**2) / (len(X) - 2))

LOD = 3.3 * s_res / slope
LOQ = 10.0 * s_res / slope

A_unknown = 0.427
est_conc = (A_unknown - intercept) / slope

print(f"LOD = {LOD:.2f} µg/mL")
print(f"LOQ = {LOQ:.2f} µg/mL")
print(f"-> For A595 = {A_unknown}, Protein concentration = {est_conc:.2f} µg/mL")"""),
]

with open(os.path.join(OUT_TP_DIR, "TP03_Linear_Regression_Assay.ipynb"), "w") as f:
    json.dump(make_nb(cells_03), f, indent=2)

# 5. TP04: Nonlinear Regression
cells_04 = [
    md_cell("""# Practical Lab 04: Nonlinear Regression — Enzyme Kinetics
**Master 2 Applied Biochemistry — University M'Hamed Bougara of Boumerdès (UMBB)**  
*Lecturer: Dr. Sarra BENMOUMOU-HOSNI (Ph.D.)*

---

## Objectives:
1. Model Michaelis-Menten enzyme kinetics using direct Nonlinear Least Squares (NLLS).
2. Compare against the double-reciprocal Lineweaver-Burk linearization."""),
    code_cell("""import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import curve_fit

df_kin = pd.read_csv('../datasets/cinetique_enzyme_phosphatase.csv')
display(df_kin.head())"""),
    code_cell("""def mm(S, Vmax, Km):
    return (Vmax * S) / (Km + S)

S_obs = df_kin['Substrat_mM'].values
v_obs = df_kin['Vitesse_umol_min_mg'].values

popt, pcov = curve_fit(mm, S_obs, v_obs, p0=[100, 1])
Vmax_fit, Km_fit = popt
Vmax_err, Km_err = np.sqrt(np.diag(pcov))

print("=== DIRECT NLLS ===")
print(f"Vmax = {Vmax_fit:.2f} ± {Vmax_err:.2f} µmol/min/mg")
print(f"Km   = {Km_fit:.3f} ± {Km_err:.3f} mM")"""),
    code_cell("""# Lineweaver-Burk
poly = np.polyfit(1.0 / S_obs, 1.0 / v_obs, 1)
Vmax_lb = 1.0 / poly[1]
Km_lb = poly[0] * Vmax_lb

print("=== LINEWEAVER-BURK ===")
print(f"Vmax (LB) = {Vmax_lb:.2f} µmol/min/mg")
print(f"Km   (LB) = {Km_lb:.3f} mM")"""),
    code_cell("""# Overlay comparison plot
plt.figure(figsize=(8, 5))
plt.scatter(S_obs, v_obs, color='#1A365D', label='Experimental data')
S_grid = np.linspace(0.01, 10, 200)
plt.plot(S_grid, mm(S_grid, Vmax_fit, Km_fit), color='#0D9488', linewidth=2, label=f'NLLS: Vmax={Vmax_fit:.1f}, Km={Km_fit:.2f}')
plt.plot(S_grid, mm(S_grid, Vmax_lb, Km_lb), color='#D97706', linestyle='--', label=f'Lineweaver-Burk: Vmax={Vmax_lb:.1f}, Km={Km_lb:.2f}')
plt.title("Enzyme Kinetics: Direct NLLS vs. Lineweaver-Burk", fontweight='bold')
plt.xlabel("[Substrate] (mM)")
plt.ylabel("Initial velocity v")
plt.legend()
plt.show()"""),
]

with open(os.path.join(OUT_TP_DIR, "TP04_Nonlinear_Enzyme_Kinetics.ipynb"), "w") as f:
    json.dump(make_nb(cells_04), f, indent=2)

# 6. TP05: PCA Metabolomics
cells_05 = [
    md_cell("""# Practical Lab 05: Principal Component Analysis (PCA) — Metabolomics
**Master 2 Applied Biochemistry — University M'Hamed Bougara of Boumerdès (UMBB)**  
*Lecturer: Dr. Sarra BENMOUMOU-HOSNI (Ph.D.)*

---

## Objectives:
1. Standardize a matrix of serum biomarkers (Z-scores).
2. Evaluate eigenvalues and percentage of explained variance.
3. Plot the correlation circle of metabolites.
4. Project patients onto the factorial plane."""),
    code_cell("""import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

df_meta = pd.read_csv('../datasets/metabolomique_serum.csv')
display(df_meta.head())"""),
    code_cell("""metabolites = ['Glucose_mM', 'Triglycerides_gL', 'ALAT_UIL', 'ASAT_UIL', 'HDL_gL', 'Lactate_mM', 'BCAA_uM']
X = df_meta[metabolites].values
X_scaled = StandardScaler().fit_transform(X)

pca = PCA()
X_pca = pca.fit_transform(X_scaled)
var_exp = pca.explained_variance_ratio_ * 100

print(f"Variance Axis 1 (PC1): {var_exp[0]:.2f}%")
print(f"Variance Axis 2 (PC2): {var_exp[1]:.2f}%")"""),
    code_cell("""# Correlation Circle
loadings = pca.components_[:2, :].T * np.sqrt(pca.explained_variance_[:2])

plt.figure(figsize=(6, 6))
circle = plt.Circle((0, 0), 1, color='#1A365D', fill=False, linestyle='--')
plt.gca().add_patch(circle)

for i, var_name in enumerate(metabolites):
    plt.arrow(0, 0, loadings[i, 0], loadings[i, 1], head_width=0.03, color='#0D9488', length_includes_head=True)
    plt.text(loadings[i, 0]*1.1, loadings[i, 1]*1.1, var_name, fontweight='bold', color='#1A365D')

plt.xlim(-1.2, 1.2)
plt.ylim(-1.2, 1.2)
plt.axhline(0, color='gray', linestyle=':')
plt.axvline(0, color='gray', linestyle=':')
plt.title(f"Correlation Circle (Axis 1: {var_exp[0]:.1f}% vs Axis 2: {var_exp[1]:.1f}%)", fontweight='bold')
plt.gca().set_aspect('equal', adjustable='box')
plt.show()"""),
    code_cell("""# Patient Factorial Plane
df_pca = pd.DataFrame(X_pca[:, :2], columns=['PC1', 'PC2'])
df_pca['Status'] = df_meta['Statut']

plt.figure(figsize=(8, 5))
sns.scatterplot(
    data=df_pca, x='PC1', y='PC2', hue='Status', style='Status', s=85,
    palette={'Temoin_Sain': '#2E7D32', 'Diabete_T2': '#1A365D', 'NASH_Hepatique': '#D97706'}
)
plt.title("Patient Factorial Plane (Metabolic Discrimination)", fontweight='bold')
plt.xlabel(f"Axis 1 ({var_exp[0]:.1f}%)")
plt.ylabel(f"Axis 2 ({var_exp[1]:.1f}%)")
plt.legend()
plt.show()"""),
]

with open(os.path.join(OUT_TP_DIR, "TP05_PCA_Metabolomics.ipynb"), "w") as f:
    json.dump(make_nb(cells_05), f, indent=2)

# 7. TP06: HCA Biological Clustering
cells_06 = [
    md_cell("""# Practical Lab 06: Hierarchical Cluster Analysis (HCA) & Heatmap
**Master 2 Applied Biochemistry — University M'Hamed Bougara of Boumerdès (UMBB)**  
*Lecturer: Dr. Sarra BENMOUMOU-HOSNI (Ph.D.)*

---

## Objectives:
1. Build the dendrogram using Ward's linkage method.
2. Determine the optimal number of clusters by cutting the tree.
3. Generate a Clustermap (bi-clustered heatmap)."""),
    code_cell("""import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from scipy.cluster.hierarchy import dendrogram, linkage, fcluster
from sklearn.preprocessing import StandardScaler

df_meta = pd.read_csv('../datasets/metabolomique_serum.csv')
metabolites = ['Glucose_mM', 'Triglycerides_gL', 'ALAT_UIL', 'ASAT_UIL', 'HDL_gL', 'Lactate_mM', 'BCAA_uM']
X = df_meta[metabolites].values
X_scaled = StandardScaler().fit_transform(X)"""),
    code_cell("""# Dendrogram
Z = linkage(X_scaled, method='ward', metric='euclidean')

plt.figure(figsize=(11, 5))
dendrogram(Z, labels=df_meta['Patient_ID'].values, leaf_rotation=90, leaf_font_size=8, color_threshold=7.5)
plt.axhline(7.5, color='red', linestyle='--', label='Optimal cut (k=3)')
plt.title("Patient Dendrogram (Ward Linkage)", fontweight='bold')
plt.xlabel("Patients")
plt.ylabel("Dissimilarity")
plt.legend()
plt.show()"""),
    code_cell("""# Concordance with clinical diagnosis
clusters = fcluster(Z, t=3, criterion='maxclust')
df_meta['HCA_Cluster'] = [f'Cluster_{c}' for c in clusters]
display(pd.crosstab(df_meta['Statut'], df_meta['HCA_Cluster']))"""),
    code_cell("""# Bi-clustered Heatmap
df_heatmap = pd.DataFrame(X_scaled, columns=metabolites, index=df_meta['Patient_ID'])
status_colors = df_meta['Statut'].map({'Temoin_Sain': '#2E7D32', 'Diabete_T2': '#1A365D', 'NASH_Hepatique': '#D97706'})

sns.clustermap(
    df_heatmap, method='ward', cmap='vlag', center=0, figsize=(9, 8),
    row_colors=status_colors, dendrogram_ratio=(0.2, 0.2)
)
plt.show()"""),
]

with open(os.path.join(OUT_TP_DIR, "TP06_HCA_Biological_Clustering.ipynb"), "w") as f:
    json.dump(make_nb(cells_06), f, indent=2)

print("All 7 English TP notebooks successfully generated in:", OUT_TP_DIR)
