#!/usr/bin/env python3
"""
Generation of pedagogical PCA figures for Chapter V (English):
Concrete biological example in mice:
- Reduction of 2 strongly correlated variables (Body weight vs Adipose tissue) into 1 component (PC1).
- Scree plot and Kaiser criterion.
"""

import os
import numpy as np
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

OUTPUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sources', 'figures_en')
os.makedirs(OUTPUT_DIR, exist_ok=True)

BioNavy  = '#1A365D'
BioTeal  = '#0D9488'
BioGreen = '#2E7D32'
BioAmber = '#D97706'
BioRed   = '#E11D48'
BioDark  = '#1E293B'

np.random.seed(42)

n_chow = 12
n_hfd = 12

weight_chow = np.random.normal(26.0, 1.8, n_chow)
adip_chow   = 12.0 * weight_chow + np.random.normal(10, 25, n_chow)

weight_hfd = np.random.normal(44.0, 3.2, n_hfd)
adip_hfd   = 32.0 * weight_hfd + np.random.normal(-50, 45, n_hfd)

weight = np.concatenate([weight_chow, weight_hfd])
adip   = np.concatenate([adip_chow, adip_hfd])

X_raw = np.column_stack([weight, adip])

# FIG 1: 2D Biological Redundancy
fig, ax = plt.subplots(figsize=(7.2, 4.0), dpi=300)

ax.scatter(weight_chow, adip_chow, color=BioGreen, s=65, edgecolors='black', lw=0.7, label='Control Mice (Chow, n=12)', zorder=4)
ax.scatter(weight_hfd, adip_hfd, color=BioRed, s=65, edgecolors='black', lw=0.7, label='Obese Mice (HFD, n=12)', zorder=4)

m, b = np.polyfit(weight, adip, 1)
x_vals = np.linspace(22, 52, 100)
r_val = np.corrcoef(weight, adip)[0, 1]
ax.plot(x_vals, m * x_vals + b, color=BioNavy, lw=2.0, linestyle='--', label=f'Common linear trajectory (r = {r_val:.2f})')

ax.scatter([np.mean(weight)], [np.mean(adip)], color='gold', s=120, marker='*', edgecolors='black', lw=1.2, zorder=6, label='Centroid G(X̄₁, X̄₂)')

ax.set_title("A. The 2D Problem: Two Strongly Correlated Variables in Mice", fontweight='bold', fontsize=10, color=BioNavy)
ax.set_xlabel("Variable 1: Total Body Weight ($X_1$, in g)", fontsize=9)
ax.set_ylabel("Variable 2: Adipose Tissue Mass ($X_2$, in mg)", fontsize=9)
ax.legend(frameon=True, facecolor='white', fontsize=7.5, loc='upper left')
ax.grid(True, alpha=0.35)
plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig05_mice_2d_redundancy.png'))
plt.close()

# FIG 2: Axes Rotation & Maximum Variance
scaler = StandardScaler()
X_std = scaler.fit_transform(X_raw)

pca = PCA(n_components=2)
X_pca = pca.fit_transform(X_std)

eig_vals = pca.explained_variance_
var_exp = pca.explained_variance_ratio_ * 100

v1 = pca.components_[0]
v2 = pca.components_[1]

fig, ax = plt.subplots(figsize=(7.2, 4.0), dpi=300)

ax.scatter(X_std[:n_chow, 0], X_std[:n_chow, 1], color=BioGreen, s=60, edgecolors='black', lw=0.6, label='Controls (Chow)', zorder=5)
ax.scatter(X_std[n_chow:, 0], X_std[n_chow:, 1], color=BioRed, s=60, edgecolors='black', lw=0.6, label='Obese (HFD)', zorder=5)

scale_arrow = 2.4
ax.plot([-scale_arrow * v1[0], scale_arrow * v1[0]], [-scale_arrow * v1[1], scale_arrow * v1[1]], color=BioNavy, lw=2.2, label=f'PC1 Axis: {var_exp[0]:.1f}% variance (λ₁ = {eig_vals[0]:.2f})')
ax.plot([-1.1 * v2[0], 1.1 * v2[0]], [-1.1 * v2[1], 1.1 * v2[1]], color=BioTeal, lw=2.0, linestyle='-.', label=f'PC2 Axis (orthogonal): {var_exp[1]:.1f}% (λ₂ = {eig_vals[1]:.2f})')

for i in [2, 7, 14, 20]:
    pt = X_std[i]
    proj = np.dot(pt, v1) * v1
    ax.plot([pt[0], proj[0]], [pt[1], proj[1]], color='gray', linestyle=':', lw=1.2, zorder=3)
    ax.scatter([proj[0]], [proj[1]], color=BioNavy, s=25, zorder=4)

ax.axhline(0, color='lightgray', linestyle='-', lw=0.8)
ax.axvline(0, color='lightgray', linestyle='-', lw=0.8)
ax.set_title("B. Axis Rotation: PC1 Maximizes Inertia, PC2 Is Orthogonal", fontweight='bold', fontsize=10, color=BioNavy)
ax.set_xlabel("Standardized Body Weight ($Z_1$)", fontsize=9)
ax.set_ylabel("Standardized Adipose Mass ($Z_2$)", fontsize=9)
ax.legend(frameon=True, facecolor='white', fontsize=7.5, loc='upper left')
ax.set_aspect('equal')
ax.grid(True, alpha=0.35)
plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig05_mice_pca_axes_rotation.png'))
plt.close()

# FIG 3: 1D Reduction
fig, (ax_top, ax_bot) = plt.subplots(2, 1, figsize=(7.5, 4.0), dpi=300, sharex=True, gridspec_kw={'height_ratios': [1.2, 1]})

ax_top.scatter(X_pca[:n_chow, 0], np.zeros(n_chow), color=BioGreen, s=70, edgecolors='black', lw=0.8, label='Chow (Negative PC1 scores)', zorder=5)
ax_top.scatter(X_pca[n_chow:, 0], np.zeros(n_hfd), color=BioRed, s=70, edgecolors='black', lw=0.8, label='HFD (Positive PC1 scores)', zorder=5)
ax_top.axhline(0, color=BioNavy, lw=1.8)
ax_top.set_yticks([])
ax_top.set_title("C. 2D $\\to$ 1D Reduction: Projection of Mice onto Single Axis PC1", fontweight='bold', fontsize=10, color=BioNavy)
ax_top.legend(frameon=True, facecolor='white', fontsize=8, loc='upper left')
ax_top.grid(True, alpha=0.3)

ax_bot.hist(X_pca[:n_chow, 0], bins=6, color=BioGreen, alpha=0.55, edgecolor=BioGreen, label='Control Distribution (Lean)')
ax_bot.hist(X_pca[n_chow:, 0], bins=6, color=BioRed, alpha=0.55, edgecolor=BioRed, label='HFD Distribution (Obese)')
ax_bot.axvline(0, color=BioNavy, linestyle='--', lw=1.5, label='Origin (Global mean = 0)')
ax_bot.set_xlabel("Score on Principal Component 1 (Composite Adiposity Index)", fontsize=9, fontweight='bold')
ax_bot.set_ylabel("Count", fontsize=9)
ax_bot.legend(frameon=True, facecolor='white', fontsize=8, loc='upper left')
ax_bot.grid(True, alpha=0.3)

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig05_mice_1d_reduction.png'))
plt.close()

# FIG 4: Scree Plot & Kaiser Criterion
lambdas = np.array([2.65, 1.25, 0.60, 0.35, 0.15])
axes_labels = [f"PC{k}" for k in range(1, 6)]
pct_variance = lambdas / np.sum(lambdas) * 100
cum_pct = np.cumsum(pct_variance)

fig, ax1 = plt.subplots(figsize=(7.2, 3.8), dpi=300)

bars = ax1.bar(axes_labels, lambdas, color=BioNavy, alpha=0.85, width=0.55, edgecolor='black', lw=0.8, label='Eigenvalue (λₖ)')
ax1.axhline(1.0, color=BioAmber, linestyle='--', lw=2.0, label='Kaiser Criterion (λ = 1.0)')
ax1.set_ylabel("Eigenvalue (Inertia λₖ)", fontsize=9, color=BioNavy, fontweight='bold')
ax1.set_ylim(0, 3.2)

ax2 = ax1.twinx()
ax2.plot(axes_labels, cum_pct, color=BioTeal, marker='o', lw=2.2, markersize=6, label='Cumulative Variance %')
ax2.set_ylabel("Cumulative Inertia (%)", fontsize=9, color=BioTeal, fontweight='bold')
ax2.set_ylim(0, 110)

for i, bar in enumerate(bars):
    yval = bar.get_height()
    ax1.text(bar.get_x() + bar.get_width()/2.0, yval + 0.08, f"{pct_variance[i]:.1f}%", ha='center', va='bottom', fontsize=8, fontweight='bold', color=BioNavy)

ax1.annotate("Elbow Rule\nStop at PC2", xy=(1, 1.25), xytext=(2.2, 2.0),
            arrowprops=dict(facecolor=BioRed, shrink=0.08, width=1.5, headwidth=6),
            fontsize=8.5, fontweight='bold', color=BioRed, bbox=dict(boxstyle="round,pad=0.3", fc="white", ec=BioRed, lw=1))

ax1.set_title("Eigenvalue Scree Plot & Kaiser Criterion", fontweight='bold', fontsize=10, color=BioNavy)
lines1, labels1 = ax1.get_legend_handles_labels()
lines2, labels2 = ax2.get_legend_handles_labels()
ax1.legend(lines1 + lines2, labels1 + labels2, loc='upper right', fontsize=8, frameon=True, facecolor='white')
ax1.grid(True, alpha=0.35, axis='y')

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_DIR, 'fig05_scree_plot_kaiser.png'))
plt.close()

print("English PCA figures generated successfully in:", OUTPUT_DIR)
