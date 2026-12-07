import os
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from scipy import stats
from scipy.optimize import curve_fit
from scipy.cluster.hierarchy import dendrogram, linkage
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

# Output directory for English figures
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), '../sources/figures_en')
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Matplotlib configuration for publication-grade figures
plt.rcParams['font.sans-serif'] = 'DejaVu Sans'
plt.rcParams['font.family'] = 'sans-serif'
plt.rcParams['axes.edgecolor'] = '#1A365D'
plt.rcParams['axes.linewidth'] = 1.0
plt.rcParams['grid.color'] = '#E2E8F0'
plt.rcParams['grid.linestyle'] = '--'

BioNavy = '#1A365D'
BioTeal = '#0D9488'
BioGreen = '#2E7D32'
BioAmber = '#D97706'
BioRed = '#E11D48'
BioDark = '#1E293B'

print(f"Generating English figures in: {OUTPUT_DIR}")

# ==============================================================================
# CHAPTER 0: Figures
# ==============================================================================

# Fig 0.1: Normal Distribution, SD vs SEM
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4.2), dpi=300)

x = np.linspace(-4, 4, 1000)
y = stats.norm.pdf(x, 0, 1)

ax1.plot(x, y, color=BioNavy, lw=2.5)
ax1.fill_between(x, y, where=(x >= -1) & (x <= 1), color=BioTeal, alpha=0.3, label='± 1 SD (68.3%)')
ax1.fill_between(x, y, where=((x >= -2) & (x < -1)) | ((x > 1) & (x <= 2)), color=BioNavy, alpha=0.2, label='± 2 SD (95.4%)')
ax1.axvline(0, color=BioNavy, linestyle='--', lw=1.5)
ax1.set_title("Standard Deviation (SD): Biological Dispersion", fontweight='bold', fontsize=11, color=BioNavy)
ax1.set_xlabel(r"Deviation from the mean ($\mu$)", fontsize=10)
ax1.set_ylabel("Probability density", fontsize=10)
ax1.legend(frameon=True, facecolor='white', loc='upper right', fontsize=9)
ax1.grid(True, alpha=0.5)

# SEM
n_vals = [3, 10, 30]
colors_sem = [BioAmber, BioTeal, BioNavy]
for n, c in zip(n_vals, colors_sem):
    y_sem = stats.norm.pdf(x, 0, 1/np.sqrt(n))
    ax2.plot(x, y_sem, color=c, lw=2, label=f'Sample mean (n={n})')

ax2.set_title("Standard Error (SEM): Estimation Precision", fontweight='bold', fontsize=11, color=BioNavy)
ax2.set_xlabel(r"Estimation error ($\mu$)", fontsize=10)
ax2.set_ylabel("Probability density", fontsize=10)
ax2.legend(frameon=True, facecolor='white', loc='upper right', fontsize=9)
ax2.grid(True, alpha=0.5)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig00_distributions_sd_sem.png'))
plt.close()

# Fig 0.2: Hypothesis Testing Alpha and Beta
fig, ax = plt.subplots(figsize=(7, 3.8), dpi=300)
x = np.linspace(-4, 7, 1000)
y_h0 = stats.norm.pdf(x, 0, 1)
y_h1 = stats.norm.pdf(x, 3, 1)

crit = stats.norm.ppf(0.95, 0, 1)

ax.plot(x, y_h0, color=BioNavy, lw=2.5, label=r'Distribution under $H_0$ (No effect)')
ax.plot(x, y_h1, color=BioTeal, lw=2.5, label=r'Distribution under $H_1$ (True biological effect)')

ax.fill_between(x, y_h0, where=(x >= crit), color=BioRed, alpha=0.5, label=r'Risk $\alpha$ (Type I Error: 5%)')
ax.fill_between(x, y_h1, where=(x < crit), color=BioAmber, alpha=0.4, label=r'Risk $\beta$ (Type II Error)')
ax.fill_between(x, y_h1, where=(x >= crit), color=BioGreen, alpha=0.3, label=r'Power $1-\beta$ (Correct decision)')

ax.axvline(crit, color='black', linestyle='--', lw=1.5)
ax.text(crit+0.1, 0.35, f'Critical threshold\n(Z = {crit:.2f})', fontsize=9, fontweight='bold')

ax.set_title(r"Statistical Logic: $\alpha$, $\beta$ Risks and Power ($1-\beta$)", fontweight='bold', fontsize=11, color=BioNavy)
ax.set_xlabel("Test statistic value", fontsize=10)
ax.set_ylabel("Density", fontsize=10)
ax.legend(frameon=True, facecolor='white', loc='upper right', fontsize=8)
ax.grid(True, alpha=0.4)
plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig00_hypothesis_testing_alpha_beta.png'))
plt.close()

# Fig 0.3: Central Tendency and Skewness (Mean vs Median vs Mode)
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4.2), dpi=300)

x_sym = np.linspace(-4, 4, 1000)
y_sym = stats.norm.pdf(x_sym, 0, 1)
ax1.plot(x_sym, y_sym, color=BioNavy, lw=2.5)
ax1.fill_between(x_sym, y_sym, color=BioTeal, alpha=0.15)
ax1.axvline(0, color=BioRed, linestyle='-', lw=2, label='Mean = Median = Mode (0.0)')
ax1.set_title("Symmetric Distribution (Normal)", fontweight='bold', fontsize=11, color=BioNavy)
ax1.set_xlabel("Measured value (e.g., centered proteinemia g/L)", fontsize=10)
ax1.set_ylabel("Probability density", fontsize=10)
ax1.legend(frameon=True, facecolor='white', loc='upper right', fontsize=8.5)
ax1.grid(True, alpha=0.4)

x_asym = np.linspace(0.01, 8, 1000)
s_param = 0.75
y_asym = stats.lognorm.pdf(x_asym, s_param, scale=2.0)
mode_val = 2.0 * np.exp(-s_param**2)
median_val = 2.0
mean_val = 2.0 * np.exp(s_param**2 / 2)

ax2.plot(x_asym, y_asym, color=BioNavy, lw=2.5)
ax2.fill_between(x_asym, y_asym, color=BioAmber, alpha=0.15)
ax2.axvline(mode_val, color=BioTeal, linestyle=':', lw=2, label=f'Mode ({mode_val:.2f})')
ax2.axvline(median_val, color=BioGreen, linestyle='--', lw=2.2, label=f'Median ({median_val:.2f})')
ax2.axvline(mean_val, color=BioRed, linestyle='-', lw=2, label=f'Mean ({mean_val:.2f})')
ax2.set_title("Positively Skewed Distribution (Biomarkers)", fontweight='bold', fontsize=11, color=BioNavy)
ax2.set_xlabel("Serum concentration (e.g., IL-6 pg/mL)", fontsize=10)
ax2.set_ylabel("Probability density", fontsize=10)
ax2.legend(frameon=True, facecolor='white', loc='upper right', fontsize=8.5)
ax2.grid(True, alpha=0.4)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig00_central_tendency_skewness.png'))
plt.close()

# Fig 0.4: Tukey Boxplot Anatomy & Outlier Detection
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4.2), dpi=300)

np.random.seed(42)
data_normal = np.random.normal(50, 8, 80)
data_with_outliers = np.concatenate([data_normal, [18.0, 82.0]])

ax1.boxplot(data_with_outliers, patch_artist=True, widths=0.4,
            boxprops=dict(facecolor=BioTeal, alpha=0.4, color=BioNavy, lw=1.5),
            medianprops=dict(color=BioRed, lw=2.5),
            whiskerprops=dict(color=BioNavy, lw=1.5, linestyle='--'),
            capprops=dict(color=BioNavy, lw=1.5),
            flierprops=dict(marker='o', markerfacecolor=BioRed, markeredgecolor=BioNavy, markersize=8))

q1, med, q3 = np.percentile(data_with_outliers, [25, 50, 75])
iqr = q3 - q1

ax1.text(1.28, med, f"Median = {med:.1f}", va='center', fontsize=9, fontweight='bold', color=BioRed)
ax1.text(1.28, q3, f"Q3 (75%) = {q3:.1f}", va='center', fontsize=8.5, color=BioNavy)
ax1.text(1.28, q1, f"Q1 (25%) = {q1:.1f}", va='center', fontsize=8.5, color=BioNavy)
ax1.text(0.72, (q1 + q3)/2, f"IQR = {iqr:.1f}", ha='right', va='center', fontsize=8.5, fontweight='bold', color=BioNavy)
ax1.annotate('Biological outlier (> 1.5×IQR)', xy=(1, 82), xytext=(1.22, 80),
             arrowprops=dict(facecolor=BioRed, arrowstyle='->', lw=1.5), fontsize=8.5, fontweight='bold', color=BioRed)

ax1.set_xlim(0.4, 1.95)
ax1.set_title("Tukey Boxplot Anatomy (IQR & Outliers)", fontweight='bold', fontsize=11, color=BioNavy)
ax1.set_ylabel("Biological measurement (e.g., Enzyme activity)", fontsize=10)
ax1.set_xticks([1])
ax1.set_xticklabels(["Experimental Sample"], fontsize=9.5)
ax1.grid(True, axis='y', alpha=0.4)

sns.violinplot(data=[data_with_outliers], ax=ax2, color=BioTeal, inner=None, cut=0)
sns.boxplot(data=[data_with_outliers], ax=ax2, width=0.15, color='white', boxprops=dict(alpha=0.7),
            medianprops=dict(color=BioRed, lw=2))
sns.stripplot(data=[data_with_outliers], ax=ax2, color=BioNavy, size=5, jitter=0.15, alpha=0.6)
ax2.set_title("Violin Plot + Boxplot + Individual Data Points", fontweight='bold', fontsize=11, color=BioNavy)
ax2.set_ylabel("Biological measurement", fontsize=10)
ax2.set_xticks([0])
ax2.set_xticklabels(["Full Real Distribution"], fontsize=9.5)
ax2.grid(True, axis='y', alpha=0.4)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig00_boxplots_outliers_tukey.png'))
plt.close()

# Fig 0.5: Central Limit Theorem (CLT) in Biology
fig, axes = plt.subplots(1, 3, figsize=(11, 3.8), dpi=300)

np.random.seed(123)
pop_exp = np.random.exponential(scale=2.0, size=50000)

axes[0].hist(pop_exp, bins=40, density=True, color=BioAmber, alpha=0.6, edgecolor=BioNavy)
axes[0].set_title("Parent Population (Non-Normal)\ne.g., Cell survival time (Exp)", fontweight='bold', fontsize=10, color=BioNavy)
axes[0].set_xlabel("Raw biological value", fontsize=9)
axes[0].set_ylabel("Density", fontsize=9)
axes[0].set_xlim(0, 10)
axes[0].grid(True, alpha=0.3)

means_n5 = [np.mean(np.random.choice(pop_exp, size=5)) for _ in range(5000)]
axes[1].hist(means_n5, bins=35, density=True, color=BioTeal, alpha=0.6, edgecolor=BioNavy)
axes[1].set_title("Distribution of Means ($n = 5$)\nReduced skewness", fontweight='bold', fontsize=10, color=BioNavy)
axes[1].set_xlabel(r"Mean $\bar{X}$ of 5 measurements", fontsize=9)
axes[1].set_xlim(0, 6)
axes[1].grid(True, alpha=0.3)

means_n30 = [np.mean(np.random.choice(pop_exp, size=30)) for _ in range(5000)]
axes[2].hist(means_n30, bins=35, density=True, color=BioGreen, alpha=0.6, edgecolor=BioNavy)
x_norm = np.linspace(1, 3, 200)
axes[2].plot(x_norm, stats.norm.pdf(x_norm, 2.0, 2.0/np.sqrt(30)), color=BioRed, lw=2.2, label='Gaussian Curve')
axes[2].set_title("Distribution of Means ($n = 30$)\nGaussian Convergence (CLT)", fontweight='bold', fontsize=10, color=BioNavy)
axes[2].set_xlabel(r"Mean $\bar{X}$ of 30 measurements", fontsize=9)
axes[2].set_xlim(0.8, 3.2)
axes[2].legend(frameon=True, facecolor='white', loc='upper right', fontsize=8.5)
axes[2].grid(True, alpha=0.3)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig00_central_limit_theorem.png'))
plt.close()

# Fig 0.6: Bayes' Theorem & ELISA Diagnostic (PPV vs Prevalence)
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4.2), dpi=300)

prev = 0.01
se = 0.99
sp = 0.95
n_total = 10000
diseased = n_total * prev
healthy = n_total * (1 - prev)
tp = diseased * se
fn = diseased * (1 - se)
fp = healthy * (1 - sp)

categories = ['True Positives\n(Diseased)', 'False Positives\n(Healthy tested +)', 'False Negatives\n(Diseased tested -)']
values = [tp, fp, fn]
colors_cat = [BioTeal, BioRed, BioAmber]
bars = ax1.bar(categories, values, color=colors_cat, width=0.55, edgecolor=BioNavy, lw=1.2)
for bar in bars:
    yval = bar.get_height()
    ax1.text(bar.get_x() + bar.get_width()/2, yval + 10, f'{int(yval)}', ha='center', va='bottom', fontsize=9.5, fontweight='bold')

ppv_example = tp / (tp + fp) * 100
ax1.set_title(f"A. Rare Disease Screening (N = 10,000)\nPrevalence 1%, Se=99%, Sp=95% $\\rightarrow$ PPV = {ppv_example:.1f}%", fontweight='bold', fontsize=9.5, color=BioNavy)
ax1.set_ylabel("Number of individuals", fontsize=9.5)
ax1.set_ylim(0, max(values) * 1.25)
ax1.grid(True, axis='y', alpha=0.3)

prevalences = np.linspace(0.001, 0.20, 500)
for sp_val, col, ls in zip([0.90, 0.95, 0.99, 0.999], [BioAmber, BioNavy, BioTeal, BioGreen], ['--', '-.', '-', ':']):
    ppv_curve = (0.99 * prevalences) / (0.99 * prevalences + (1 - sp_val) * (1 - prevalences)) * 100
    ax2.plot(prevalences * 100, ppv_curve, label=f'Specificity = {sp_val*100:.1f}%', color=col, linestyle=ls, lw=2.2)

ax2.set_title("B. Positive Predictive Value (PPV)\nvs. Prevalence (Sensitivity = 99%)", fontweight='bold', fontsize=9.5, color=BioNavy)
ax2.set_xlabel("True population prevalence (%)", fontsize=9.5)
ax2.set_ylabel("PPV: P(Diseased | Test +) (%)", fontsize=9.5)
ax2.legend(frameon=True, facecolor='white', loc='lower right', fontsize=8.5)
ax2.grid(True, alpha=0.3)
ax2.set_xlim(0.1, 20)
ax2.set_ylim(0, 105)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig00_bayes_diagnostic_elisa.png'))
plt.close()

# Fig 0.7: Discrete Distributions (Binomial vs Poisson in Microbiology)
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4.0), dpi=300)

n_binom, p_binom = 20, 0.35
k_vals_binom = np.arange(0, 16)
pmf_binom = stats.binom.pmf(k_vals_binom, n_binom, p_binom)

ax1.bar(k_vals_binom, pmf_binom, color=BioTeal, alpha=0.7, edgecolor=BioNavy, lw=1.2, width=0.6)
ax1.set_title("A. Binomial Distribution $\\mathcal{B}(n=20, p=0.35)$\nSuccess/Failure (e.g., Positive qPCR Wells)", fontweight='bold', fontsize=10, color=BioNavy)
ax1.set_xlabel("Number of successes $k$ (amplified wells)", fontsize=9.5)
ax1.set_ylabel("Probability $P(X = k)$", fontsize=9.5)
ax1.axvline(n_binom * p_binom, color=BioRed, linestyle='--', lw=2, label=f'Mean $\\mu = np = {n_binom*p_binom:.1f}$')
ax1.legend(frameon=True, facecolor='white', loc='upper right', fontsize=8.5)
ax1.grid(True, alpha=0.3)

lambda_poisson = 4.2
k_vals_poisson = np.arange(0, 14)
pmf_poisson = stats.poisson.pmf(k_vals_poisson, lambda_poisson)

ax2.bar(k_vals_poisson, pmf_poisson, color=BioAmber, alpha=0.7, edgecolor=BioNavy, lw=1.2, width=0.6)
ax2.set_title("B. Poisson Distribution $\\mathcal{P}(\\lambda=4.2)$\nRare Events (e.g., CFU Colonies / Plate)", fontweight='bold', fontsize=10, color=BioNavy)
ax2.set_xlabel("Number of observed colonies $k$", fontsize=9.5)
ax2.set_ylabel("Probability $P(X = k)$", fontsize=9.5)
ax2.axvline(lambda_poisson, color=BioRed, linestyle='--', lw=2, label=f'Mean = Variance = $\\lambda = {lambda_poisson}$')
ax2.legend(frameon=True, facecolor='white', loc='upper right', fontsize=8.5)
ax2.grid(True, alpha=0.3)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig00_poisson_binomial.png'))
plt.close()

# Fig 0.8: Simulation of 25 95% Confidence Intervals
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4.3), dpi=300)

np.random.seed(42)
mu_true = 100.0
sigma_true = 15.0
n_samples = 25
sample_size = 12

ci_lowers, ci_uppers, means = [], [], []
covers = []

for i in range(n_samples):
    sample = np.random.normal(mu_true, sigma_true, sample_size)
    m = np.mean(sample)
    s = np.std(sample, ddof=1)
    sem = s / np.sqrt(sample_size)
    t_crit = stats.t.ppf(0.975, df=sample_size-1)
    lower = m - t_crit * sem
    upper = m + t_crit * sem
    means.append(m)
    ci_lowers.append(lower)
    ci_uppers.append(upper)
    covers.append(lower <= mu_true <= upper)

y_indices = np.arange(1, n_samples + 1)
for i in range(n_samples):
    col = BioTeal if covers[i] else BioRed
    lw_val = 1.8 if covers[i] else 2.6
    ax1.plot([ci_lowers[i], ci_uppers[i]], [y_indices[i], y_indices[i]], color=col, lw=lw_val)
    ax1.plot(means[i], y_indices[i], marker='o', markersize=4, color=col)

ax1.axvline(mu_true, color=BioNavy, linestyle='--', lw=2, label=f'True mean $\\mu = {mu_true}$')
ax1.set_title("A. 25 Confidence Intervals at 95%\nTeal = Covers $\\mu$ | Red = Misses $\\mu$", fontweight='bold', fontsize=9.5, color=BioNavy)
ax1.set_xlabel("Estimated parameter value", fontsize=9.5)
ax1.set_ylabel("Independent experiment index", fontsize=9.5)
ax1.set_ylim(0.5, n_samples + 0.5)
ax1.legend(frameon=True, facecolor='white', loc='upper right', fontsize=8.5)
ax1.grid(True, alpha=0.3)

n_sizes = np.array([3, 6, 12, 25, 50, 100])
ci_widths = [2 * stats.t.ppf(0.975, df=n-1) * (sigma_true / np.sqrt(n)) for n in n_sizes]

ax2.plot(n_sizes, ci_widths, marker='s', color=BioNavy, lw=2.2, markersize=6)
ax2.fill_between(n_sizes, ci_widths, color=BioTeal, alpha=0.2)
ax2.set_title("B. Narrowing of the 95% CI\nwith Sample Size ($1/\\sqrt{N}$)", fontweight='bold', fontsize=9.5, color=BioNavy)
ax2.set_xlabel("Number of biological replicates $N$", fontsize=9.5)
ax2.set_ylabel("Total width of 95% CI", fontsize=9.5)
ax2.grid(True, alpha=0.3)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig00_confidence_intervals_simulation.png'))
plt.close()

# Fig 0.9: Biostatistics Decision Tree
fig, ax = plt.subplots(figsize=(10, 4.2), dpi=300)
ax.axis('off')

boxes_info = [
    (0.50, 0.90, "What is the analysis objective?", BioNavy, 0.40, 0.12),
    (0.25, 0.65, "Compare Groups\n(Means / Medians)", BioTeal, 0.35, 0.14),
    (0.75, 0.65, "Analyze Relationships\n(Correlation / Regression)", BioAmber, 0.35, 0.14),
    (0.12, 0.35, "2 Groups\n• Parametric: Student $t$\n• Non-param.: Mann-Whitney", BioNavy, 0.23, 0.22),
    (0.38, 0.35, "$\\geq 3$ Groups\n• Parametric: ANOVA\n• Non-param.: Kruskal-Wallis", BioNavy, 0.23, 0.22),
    (0.64, 0.35, "Linear Association\n• Parametric: Pearson $r$\n• Non-param.: Spearman $\\rho$", BioNavy, 0.23, 0.22),
    (0.88, 0.35, "Modeling\n• Linear: OLS ($y=ax+b$)\n• Nonlinear: Michaelis-Menten", BioNavy, 0.23, 0.22),
]

for xc, yc, txt, col, w, h in boxes_info:
    rect = plt.Rectangle((xc - w/2, yc - h/2), w, h, facecolor=col, alpha=0.15, edgecolor=col, lw=2, transform=ax.transAxes, zorder=2)
    ax.add_patch(rect)
    ax.text(xc, yc, txt, ha='center', va='center', fontsize=8.5, fontweight='bold', color=BioDark, transform=ax.transAxes, zorder=3)

arrows = [
    ((0.45, 0.84), (0.30, 0.72)),
    ((0.55, 0.84), (0.70, 0.72)),
    ((0.20, 0.58), (0.15, 0.46)),
    ((0.30, 0.58), (0.35, 0.46)),
    ((0.70, 0.58), (0.66, 0.46)),
    ((0.80, 0.58), (0.86, 0.46)),
]
for p1, p2 in arrows:
    ax.annotate('', xy=p2, xytext=p1, xycoords='axes fraction', textcoords='axes fraction',
                arrowprops=dict(arrowstyle="->", color=BioNavy, lw=1.8))

ax.set_title("Fundamental Biostatistics Decision Tree (Master 2)", fontweight='bold', fontsize=12, color=BioNavy, pad=15)
plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig00_decision_tree_tests.png'))
plt.close()

# ==============================================================================
# CHAPTER 1: Figures
# ==============================================================================

# Fig 1.1: Interaction profiles
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9.5, 4), dpi=300)

doses = ['Control', 'Low Dose', 'High Dose']
wt_add = [10, 15, 20]
mut_add = [18, 23, 28]

ax1.plot(doses, wt_add, marker='o', color=BioNavy, lw=2.5, label='WT Genotype')
ax1.plot(doses, mut_add, marker='s', color=BioTeal, lw=2.5, label='Mutant Genotype')
ax1.set_title("A. No Interaction (Additivity)\nParallel Curves", fontweight='bold', fontsize=10, color=BioNavy)
ax1.set_ylabel("Enzyme activity (IU/L)", fontsize=9)
ax1.legend(frameon=True, facecolor='white', fontsize=8)
ax1.grid(True, alpha=0.5)

wt_int = [10, 16, 22]
mut_int = [18, 14, 8]

ax2.plot(doses, wt_int, marker='o', color=BioNavy, lw=2.5, label='WT Genotype')
ax2.plot(doses, mut_int, marker='s', color=BioRed, lw=2.5, label='Mutant Genotype')
ax2.set_title("B. Significant Interaction (Antagonism)\nCrossing Curves", fontweight='bold', fontsize=10, color=BioNavy)
ax2.set_ylabel("Enzyme activity (IU/L)", fontsize=9)
ax2.legend(frameon=True, facecolor='white', fontsize=8)
ax2.grid(True, alpha=0.5)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig01_interaction_profiles.png'))
plt.close()

# Fig 1.2: Real MDA data
df_mda = pd.read_csv(os.path.join(OUTPUT_DIR, '../../travaux_pratiques/datasets/peroxydation_mda_diabete.csv'))
df_mda_en = df_mda.copy()
df_mda_en['Treatment'] = df_mda_en['Traitement'].replace({'Temoin_PBS': 'Control_PBS', 'Poly_50mg': 'Poly_50mg', 'Poly_200mg': 'Poly_200mg'})
df_mda_en['Genotype_en'] = df_mda_en['Genotype'].replace({'Sain_WT': 'Healthy_WT', 'Diabetique': 'Diabetic'})
fig, ax = plt.subplots(figsize=(7, 4), dpi=300)
sns.boxplot(data=df_mda_en, x='Treatment', y='MDA_nmol_mg_prot', hue='Genotype_en', palette=[BioNavy, BioTeal], ax=ax, width=0.55, boxprops=dict(alpha=0.6))
sns.stripplot(data=df_mda_en, x='Treatment', y='MDA_nmol_mg_prot', hue='Genotype_en', dodge=True, jitter=0.2, color='black', size=5, ax=ax)
ax.set_title("Hepatic Oxidative Stress (MDA): Treatment x Genotype Effect", fontweight='bold', fontsize=11, color=BioNavy)
ax.set_xlabel("Antioxidant Treatment", fontsize=10)
ax.set_ylabel("MDA (nmol / mg protein)", fontsize=10)
handles, labels = ax.get_legend_handles_labels()
ax.legend(handles[:2], labels[:2], title="Genotype", frameon=True, facecolor='white')
ax.grid(True, alpha=0.4)
plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig01_mda_two_way_anova.png'))
plt.close()

# ==============================================================================
# CHAPTER 2: Figures
# ==============================================================================

# Fig 2.1: Nested Design Tree
fig, ax = plt.subplots(figsize=(8, 3.8), dpi=300)
ax.axis('off')

lots = ['Batch 1', 'Batch 2', 'Batch 3']
colors_lot = [BioNavy, BioTeal, BioGreen]
for i, l in enumerate(lots):
    x_lot = 1.5 + i * 3.2
    rect_lot = plt.Rectangle((x_lot-0.9, 2.5), 1.8, 0.7, facecolor=colors_lot[i], edgecolor='black', alpha=0.85, zorder=3)
    ax.add_patch(rect_lot)
    ax.text(x_lot, 2.85, l, color='white', fontweight='bold', ha='center', va='center', fontsize=10)

    for j in range(3):
        x_f = x_lot - 0.7 + j * 0.7
        rect_f = plt.Rectangle((x_f-0.28, 1.2), 0.56, 0.5, facecolor=colors_lot[i], alpha=0.35, edgecolor=colors_lot[i], zorder=3)
        ax.add_patch(rect_f)
        ax.text(x_f, 1.45, f'V{j+1}', color='black', fontsize=8, ha='center', va='center', fontweight='bold')
        ax.plot([x_lot, x_f], [2.5, 1.7], color='gray', lw=1.2, zorder=1)

        for r in range(2):
            x_r = x_f - 0.12 + r * 0.24
            circle = plt.Circle((x_r, 0.3), 0.08, color='#64748B', zorder=3)
            ax.add_patch(circle)
            ax.plot([x_f, x_r], [1.2, 0.38], color='lightgray', lw=1, zorder=1)

ax.text(0.05, 2.85, "Factor A\n(Main)", fontweight='bold', color=BioNavy, va='center', fontsize=9)
ax.text(0.05, 1.45, "Factor B(A)\n(Nested)", fontweight='bold', color=BioTeal, va='center', fontsize=9)
ax.text(0.05, 0.3, "Technical\nReplicates", fontweight='bold', color='#64748B', va='center', fontsize=9)

ax.set_xlim(-0.2, 9.5)
ax.set_ylim(0, 3.5)
ax.set_title("Architecture of a Hierarchical Experimental Design (Nested Design)", fontweight='bold', fontsize=11, color=BioNavy)
plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig02_nested_design_tree.png'))
plt.close()

# ==============================================================================
# CHAPTER 3: Figures
# ==============================================================================

# Fig 3.1: Bradford Calibration Curve with LOD/LOQ
df_brad = pd.read_csv(os.path.join(OUTPUT_DIR, '../../travaux_pratiques/datasets/dosage_bradford.csv'))
X = df_brad['BSA_ug_mL'].values
Y = df_brad['Absorbance_595nm'].values

res = stats.linregress(X, Y)
slope, intercept = res.slope, res.intercept
residuals = Y - (intercept + slope * X)
s_res = np.sqrt(np.sum(residuals**2) / (len(X) - 2))
LOD = 3.3 * s_res / slope
LOQ = 10.0 * s_res / slope

X_line = np.linspace(0, 26, 200)
Y_line = intercept + slope * X_line

n = len(X)
se_fit = s_res * np.sqrt(1/n + (X_line - np.mean(X))**2 / np.sum((X - np.mean(X))**2))
se_pred = s_res * np.sqrt(1 + 1/n + (X_line - np.mean(X))**2 / np.sum((X - np.mean(X))**2))
t_crit = stats.t.ppf(0.975, n - 2)

fig, ax = plt.subplots(figsize=(7.5, 4.3), dpi=300)
ax.scatter(X, Y, color=BioNavy, s=40, zorder=5, label='Experimental triplicates')
ax.plot(X_line, Y_line, color=BioTeal, lw=2.2, label=f'Linear regression ($R^2 = {res.rvalue**2:.4f}$)')
ax.fill_between(X_line, Y_line - t_crit * se_fit, Y_line + t_crit * se_fit, color=BioTeal, alpha=0.25, label='Confidence band (95%)')
ax.fill_between(X_line, Y_line - t_crit * se_pred, Y_line + t_crit * se_pred, color='gray', alpha=0.12, label='Prediction band (95%)')

ax.axvline(LOD, color=BioAmber, linestyle=':', lw=1.8, label=f'LOD = {LOD:.2f} µg/mL')
ax.axvline(LOQ, color=BioGreen, linestyle='--', lw=1.8, label=f'LOQ = {LOQ:.2f} µg/mL')

ax.set_title("Bradford Standard Curve: Fit, Confidence Bands, LOD & LOQ", fontweight='bold', fontsize=11, color=BioNavy)
ax.set_xlabel("BSA Concentration (µg/mL)", fontsize=10)
ax.set_ylabel("Absorbance (595 nm)", fontsize=10)
ax.legend(frameon=True, facecolor='white', fontsize=8, loc='upper left')
ax.grid(True, alpha=0.4)
plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig03_bradford_calibration.png'))
plt.close()

# Fig 3.2: Residuals Diagnostics
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9.5, 3.8), dpi=300)
ax1.scatter(X, residuals, color=BioTeal, s=45)
ax1.axhline(0, color=BioNavy, linestyle='--', lw=1.5)
ax1.set_title("A. Residuals vs. Fitted Values (Homoscedasticity)", fontweight='bold', fontsize=10, color=BioNavy)
ax1.set_xlabel("Predicted concentration (µg/mL)", fontsize=9)
ax1.set_ylabel(r"Residual ($Y_i - \hat{Y}_i$)", fontsize=9)
ax1.grid(True, alpha=0.4)

stats.probplot(residuals, plot=ax2)
ax2.get_lines()[0].set_color(BioTeal)
ax2.get_lines()[0].set_markersize(6)
ax2.get_lines()[1].set_color(BioNavy)
ax2.get_lines()[1].set_linewidth(1.8)
ax2.set_title("B. Normality of Residuals (Q-Q Plot)", fontweight='bold', fontsize=10, color=BioNavy)
ax2.set_xlabel("Theoretical quantiles", fontsize=9)
ax2.set_ylabel("Ordered values", fontsize=9)
ax2.grid(True, alpha=0.4)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig03_residuals_diagnostics.png'))
plt.close()

# ==============================================================================
# CHAPTER 4: Figures
# ==============================================================================

# Fig 4.1: Michaelis-Menten & Lineweaver-Burk
df_kin = pd.read_csv(os.path.join(OUTPUT_DIR, '../../travaux_pratiques/datasets/cinetique_enzyme_phosphatase.csv'))
S_obs = df_kin['Substrat_mM'].values
v_obs = df_kin['Vitesse_umol_min_mg'].values

def mm_func(S, Vmax, Km):
    return (Vmax * S) / (Km + S)

popt, _ = curve_fit(mm_func, S_obs, v_obs, p0=[120, 0.5])
Vmax_fit, Km_fit = popt

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4.2), dpi=300)

S_grid = np.linspace(0.01, 10, 200)
v_curve = mm_func(S_grid, Vmax_fit, Km_fit)

ax1.scatter(S_obs, v_obs, color=BioNavy, s=40, label='Experimental data', zorder=5)
ax1.plot(S_grid, v_curve, color=BioTeal, lw=2.5, label='Direct NLLS Fit')
ax1.axhline(Vmax_fit, color=BioAmber, linestyle='--', lw=1.5, label=f'Vmax = {Vmax_fit:.1f}')
ax1.axhline(Vmax_fit/2, color='gray', linestyle=':', lw=1.2)
ax1.axvline(Km_fit, color=BioGreen, linestyle='--', lw=1.5, label=f'Km = {Km_fit:.2f} mM')
ax1.set_title("A. Hyperbolic Saturation Kinetics", fontweight='bold', fontsize=10, color=BioNavy)
ax1.set_xlabel("Substrate Concentration [S] (mM)", fontsize=9)
ax1.set_ylabel("Initial velocity v (µmol/min/mg)", fontsize=9)
ax1.legend(frameon=True, facecolor='white', fontsize=8, loc='lower right')
ax1.grid(True, alpha=0.4)

inv_S = 1.0 / S_obs
inv_v = 1.0 / v_obs
p_lb = np.polyfit(inv_S, inv_v, 1)

inv_S_grid = np.linspace(0.05, 20, 100)
ax2.scatter(inv_S, inv_v, color=BioRed, s=40, label='Double Reciprocal (1/v vs 1/[S])')
ax2.plot(inv_S_grid, np.polyval(p_lb, inv_S_grid), color=BioNavy, lw=2, label='LB Linear Regression')
ax2.set_title("B. Lineweaver-Burk Pitfall\nError Distortion at Low [S]", fontweight='bold', fontsize=10, color=BioNavy)
ax2.set_xlabel("1 / [S] ($mM^{-1}$)", fontsize=9)
ax2.set_ylabel("1 / v", fontsize=9)
ax2.legend(frameon=True, facecolor='white', fontsize=8)
ax2.grid(True, alpha=0.4)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig04_nlls_vs_lineweaver_burk.png'))
plt.close()

# Fig 4.2: 4PL Dose-Response ELISA
fig, ax = plt.subplots(figsize=(7, 3.8), dpi=300)
log_dose = np.linspace(-3, 3, 200)
bottom, top, log_ic50, hill = 0.05, 1.85, 0.0, 1.0
y_4pl = bottom + (top - bottom) / (1 + 10**((log_ic50 - log_dose) * hill))

ax.plot(log_dose, y_4pl, color=BioNavy, lw=2.5, label='4PL Sigmoid Model')
ax.axhline(bottom, color='gray', linestyle=':', lw=1.2, label=f'Bottom (Background = {bottom})')
ax.axhline(top, color='gray', linestyle='--', lw=1.2, label=f'Top (Max signal = {top})')
ax.axvline(log_ic50, color=BioRed, linestyle='-', lw=1.5, label='IC50 (Inflection point)')
ax.plot([log_ic50], [(bottom + top)/2], marker='o', markersize=8, color=BioRed)

ax.set_title("4-Parameter Logistic (4PL) Model for Dose-Response / ELISA Curves", fontweight='bold', fontsize=10, color=BioNavy)
ax.set_xlabel(r"Log$_{10}$ [Inhibitor or Antigen Dose]", fontsize=9)
ax.set_ylabel("Optical Signal (Absorbance at 450 nm)", fontsize=9)
ax.legend(frameon=True, facecolor='white', fontsize=8, loc='upper left')
ax.grid(True, alpha=0.4)
plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig04_sigmoidal_4pl_elisa.png'))
plt.close()

# ==============================================================================
# CHAPTER 5: Figures
# ==============================================================================

df_meta = pd.read_csv(os.path.join(OUTPUT_DIR, '../../travaux_pratiques/datasets/metabolomique_serum.csv'))
metabolites = ['Glucose_mM', 'Triglycerides_gL', 'ALAT_UIL', 'ASAT_UIL', 'HDL_gL', 'Lactate_mM', 'BCAA_uM']
metabolites_en = ['Glucose_mM', 'Triglycerides_gL', 'ALT_IUL', 'AST_IUL', 'HDL_gL', 'Lactate_mM', 'BCAA_uM']
X_meta = df_meta[metabolites].values
X_scaled = StandardScaler().fit_transform(X_meta)

pca = PCA()
X_pca = pca.fit_transform(X_scaled)
var_exp = pca.explained_variance_ratio_ * 100

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 5), dpi=300)

circle = plt.Circle((0,0), 1, color=BioNavy, fill=False, lw=1.8, linestyle='--')
ax1.add_patch(circle)
loadings = pca.components_[:2, :].T * np.sqrt(pca.explained_variance_[:2])

for i, var in enumerate(metabolites_en):
    ax1.arrow(0, 0, loadings[i, 0], loadings[i, 1], head_width=0.035, color=BioTeal, length_includes_head=True, lw=1.6)
    offset_x = loadings[i, 0] * 1.12
    offset_y = loadings[i, 1] * 1.12
    ax1.text(offset_x, offset_y, var, fontsize=8, fontweight='bold', color=BioNavy, ha='center', va='center')

ax1.set_xlim(-1.25, 1.25)
ax1.set_ylim(-1.25, 1.25)
ax1.axhline(0, color='gray', linestyle=':', lw=1)
ax1.axvline(0, color='gray', linestyle=':', lw=1)
ax1.set_aspect('equal', adjustable='box')
ax1.set_title(f"A. Correlation Circle\n(Dim 1: {var_exp[0]:.1f}% | Dim 2: {var_exp[1]:.1f}%)", fontweight='bold', fontsize=10, color=BioNavy)
ax1.set_xlabel("Principal Component 1", fontsize=9)
ax1.set_ylabel("Principal Component 2", fontsize=9)

palette_status = {'Temoin_Sain': (BioGreen, 'Healthy Control'), 'Diabete_T2': (BioNavy, 'Type 2 Diabetes'), 'NASH_Hepatique': (BioAmber, 'Hepatic NASH')}
for stat_name, (color, label_en) in palette_status.items():
    idx = (df_meta['Statut'] == stat_name)
    ax2.scatter(X_pca[idx, 0], X_pca[idx, 1], color=color, label=label_en, s=60, alpha=0.85, edgecolors='black', lw=0.6)

ax2.axhline(0, color='gray', linestyle=':', lw=1)
ax2.axvline(0, color='gray', linestyle=':', lw=1)
ax2.set_title("B. Patient Factorial Plane\nDiscrimination of Metabolic Signatures", fontweight='bold', fontsize=10, color=BioNavy)
ax2.set_xlabel(f"Axis 1 ({var_exp[0]:.1f}%): Metabolic Dysregulation", fontsize=9)
ax2.set_ylabel(f"Axis 2 ({var_exp[1]:.1f}%): Hepatic Injury", fontsize=9)
ax2.legend(frameon=True, facecolor='white', fontsize=8)
ax2.grid(True, alpha=0.4)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig05_pca_correlation_and_scores.png'))
plt.close()

# ==============================================================================
# CHAPTER 6: Figures
# ==============================================================================

Z = linkage(X_scaled, method='ward', metric='euclidean')

fig, ax = plt.subplots(figsize=(8, 4), dpi=300)
dendrogram(Z, labels=df_meta['Patient_ID'].values, leaf_rotation=90, leaf_font_size=7, color_threshold=7.5, ax=ax)
ax.axhline(7.5, color=BioRed, linestyle='--', lw=2, label='Optimal cut threshold (k=3 clusters)')
ax.set_title("Agglomerative Hierarchical Clustering Dendrogram (Ward)", fontweight='bold', fontsize=11, color=BioNavy)
ax.set_xlabel("Patient Samples", fontsize=9)
ax.set_ylabel("Dissimilarity (Inertia Loss)", fontsize=9)
ax.legend(frameon=True, facecolor='white', fontsize=9)
ax.grid(True, alpha=0.3)
plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig06_dendrogram_ward.png'))
plt.close()

# ==============================================================================
# CHAPTER 7: Figures
# ==============================================================================

np.random.seed(123)
g1 = np.random.normal(20, 4, 30)
g2_bimodal = np.concatenate([np.random.normal(14, 1.5, 15), np.random.normal(26, 1.5, 15)])

df_plot_demo = pd.DataFrame({
    'Group': ['Group A (Normal)']*30 + ['Group B (Bimodal)']*30,
    'Value': np.concatenate([g1, g2_bimodal])
})

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9.5, 4), dpi=300)

means = df_plot_demo.groupby('Group')['Value'].mean()
stds = df_plot_demo.groupby('Group')['Value'].std()
ax1.bar(means.index, means.values, yerr=stds.values, capsize=6, color=[BioNavy, BioTeal], alpha=0.6, edgecolor='black')
ax1.set_title("A. Bar Chart: Misleading!\n(Both means and SDs look identical)", fontweight='bold', fontsize=9.5, color=BioRed)
ax1.set_ylabel("Measured value", fontsize=9)
ax1.set_ylim(0, 32)
ax1.grid(True, alpha=0.3)

sns.boxplot(data=df_plot_demo, x='Group', y='Value', palette=[BioNavy, BioTeal], ax=ax2, width=0.45, boxprops=dict(alpha=0.5))
sns.stripplot(data=df_plot_demo, x='Group', y='Value', color='black', size=6, jitter=0.2, ax=ax2)
ax2.set_title("B. Boxplot + Individual Points: Transparent!\n(Immediately reveals two subpopulations)", fontweight='bold', fontsize=9.5, color=BioGreen)
ax2.set_ylabel("Measured value", fontsize=9)
ax2.set_ylim(0, 32)
ax2.grid(True, alpha=0.3)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig07_barplot_vs_boxplot_transparency.png'))
plt.close()

n_samples = np.arange(3, 40)
power_large = [stats.norm.sf(stats.norm.ppf(0.975) - 0.8 * np.sqrt(n/2)) + stats.norm.cdf(-stats.norm.ppf(0.975) - 0.8 * np.sqrt(n/2)) for n in n_samples]
power_med = [stats.norm.sf(stats.norm.ppf(0.975) - 0.5 * np.sqrt(n/2)) + stats.norm.cdf(-stats.norm.ppf(0.975) - 0.5 * np.sqrt(n/2)) for n in n_samples]
power_small = [stats.norm.sf(stats.norm.ppf(0.975) - 0.2 * np.sqrt(n/2)) + stats.norm.cdf(-stats.norm.ppf(0.975) - 0.2 * np.sqrt(n/2)) for n in n_samples]

fig, ax = plt.subplots(figsize=(7, 3.8), dpi=300)
ax.plot(n_samples, power_large, color=BioGreen, lw=2.2, label='Large effect (d = 0.8)')
ax.plot(n_samples, power_med, color=BioTeal, lw=2.2, label='Medium effect (d = 0.5)')
ax.plot(n_samples, power_small, color=BioAmber, lw=2.2, label='Small effect (d = 0.2)')
ax.axhline(0.80, color=BioRed, linestyle='--', lw=1.5, label='Publication standard (Power = 80%)')

ax.set_title(r"Statistical Power ($1 - \beta$) as a Function of Sample Size ($N$)", fontweight='bold', fontsize=10.5, color=BioNavy)
ax.set_xlabel(r"Number of animals or replicates per group ($n$)", fontsize=9)
ax.set_ylabel(r"Statistical power ($1 - \beta$)", fontsize=9)
ax.set_ylim(0, 1.05)
ax.legend(frameon=True, facecolor='white', fontsize=8, loc='lower right')
ax.grid(True, alpha=0.4)
plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig07_power_sample_size_curve.png'))
plt.close()

print("All English figures successfully generated in sources/figures_en/!")
