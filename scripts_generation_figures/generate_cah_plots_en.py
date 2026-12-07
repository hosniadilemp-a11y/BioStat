#!/usr/bin/env python3
"""
Generation of pedagogical HCA (Hierarchical Cluster Analysis) figures for Chapter VI (English):
- 2D scatter with hierarchical fusions and centroids
- Ward dendrogram with inertia jumps and optimal cut line
- Comparison of 4 linkage methods (Single, Complete, Average, Ward)
- Inertia jump plot (elbow rule for choosing k)
- Clustermap (bi-clustered heatmap: samples x biomarkers)
"""

import os
import numpy as np
import matplotlib.pyplot as plt
from scipy.cluster.hierarchy import dendrogram, linkage
import seaborn as sns

OUTPUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sources', 'figures_en')
os.makedirs(OUTPUT_DIR, exist_ok=True)

BioNavy  = '#1A365D'
BioTeal  = '#0D9488'
BioGreen = '#2E7D32'
BioAmber = '#D97706'
BioRed   = '#E11D48'
BioDark  = '#1E293B'
BioGray  = '#64748B'

# FIG 1: 2D Cloud and Stepwise Hierarchical Fusions
np.random.seed(42)

pts_c1 = np.array([
    [1.0, 2.0],
    [2.0, 1.0],
    [1.2, 1.4],
    [1.8, 2.1],
])

pts_c2 = np.array([
    [5.0, 5.0],
    [6.0, 4.0],
    [5.2, 4.2],
    [5.8, 5.3],
])

labels_pts = ['S1', 'S2', 'S1b', 'S2b', 'S3', 'S4', 'S3b', 'S4b']

g1 = np.mean(pts_c1, axis=0)
g2 = np.mean(pts_c2, axis=0)

fig, ax = plt.subplots(figsize=(7.2, 3.8), dpi=300)

ax.scatter(pts_c1[:, 0], pts_c1[:, 1], color=BioGreen, s=80, edgecolors='black', lw=0.8, zorder=5, label='Cluster 1: Susceptible Strains (Low expression)')
for i in range(len(pts_c1)):
    ax.annotate(labels_pts[i], (pts_c1[i, 0]+0.12, pts_c1[i, 1]-0.05), fontsize=8.5, fontweight='bold', color=BioDark)

ax.scatter(pts_c2[:, 0], pts_c2[:, 1], color=BioRed, s=80, edgecolors='black', lw=0.8, zorder=5, label='Cluster 2: Multidrug-Resistant (Efflux & $\\beta$-lactamase overexpression)')
for i in range(len(pts_c2)):
    ax.annotate(labels_pts[4+i], (pts_c2[i, 0]+0.12, pts_c2[i, 1]-0.05), fontsize=8.5, fontweight='bold', color=BioDark)

ax.scatter([g1[0]], [g1[1]], marker='X', color=BioNavy, s=130, edgecolors='white', lw=1.2, zorder=6, label=f'Centroid $g_1 = ({g1[0]:.2f}, {g1[1]:.2f})$')
ax.scatter([g2[0]], [g2[1]], marker='X', color=BioAmber, s=130, edgecolors='white', lw=1.2, zorder=6, label=f'Centroid $g_2 = ({g2[0]:.2f}, {g2[1]:.2f})$')

circle1 = plt.Circle((g1[0], g1[1]), 1.1, color=BioGreen, fill=True, alpha=0.15, linestyle='--', lw=1.5, edgecolor=BioGreen)
circle2 = plt.Circle((g2[0], g2[1]), 1.1, color=BioRed, fill=True, alpha=0.15, linestyle='--', lw=1.5, edgecolor=BioRed)
ax.add_patch(circle1)
ax.add_patch(circle2)

ax.annotate('', xy=(g2[0], g2[1]), xytext=(g1[0], g1[1]),
            arrowprops=dict(arrowstyle='<->', color=BioDark, lw=2.0, linestyle=':'))
ax.text((g1[0]+g2[0])/2 - 0.2, (g1[1]+g2[1])/2 + 0.35, f'$d_E(g_1, g_2) = {np.linalg.norm(g1-g2):.2f}$\n$\\Delta I(C_1, C_2) = 25.0$',
        fontsize=8.5, fontweight='bold', color=BioNavy, bbox=dict(boxstyle='round,pad=0.25', facecolor='#F8FAFC', edgecolor=BioNavy, alpha=0.9))

ax.set_title("2D Biological Space: Agglomerative Clustering & Centroids", fontsize=11, fontweight='bold', color=BioNavy, pad=8)
ax.set_xlabel("Relative Expression Gene $G_1$ (Efflux Pump) [$\\Delta\\Delta Ct$]", fontsize=9.5, fontweight='bold')
ax.set_ylabel("Relative Expression Gene $G_2$ ($\\beta$-lactamase) [$\\Delta\\Delta Ct$]", fontsize=9.5, fontweight='bold')
ax.set_xlim(0, 7.5)
ax.set_ylim(0, 6.8)
ax.grid(True, linestyle=':', alpha=0.6)
ax.legend(loc='lower right', fontsize=7.5, framealpha=0.95)

plt.tight_layout()
fig.savefig(os.path.join(OUTPUT_DIR, 'fig06_cah_2d_points_clustering.png'), dpi=300)
plt.close(fig)

# FIG 2: Ward Dendrogram & Optimal Horizontal Cut Line
np.random.seed(42)
iso_sensibles = np.random.normal(loc=[1.5, 1.5], scale=0.4, size=(6, 2))
iso_resistants = np.random.normal(loc=[5.5, 4.5], scale=0.5, size=(6, 2))
data_12 = np.vstack([iso_sensibles, iso_resistants])
labels_12 = [f'S{i+1}' for i in range(6)] + [f'R{i+1}' for i in range(6)]

Z_ward = linkage(data_12, method='ward')

fig, ax = plt.subplots(figsize=(7.2, 3.8), dpi=300)

color_threshold = 8.0
dendrogram(
    Z_ward,
    labels=labels_12,
    ax=ax,
    color_threshold=color_threshold,
    above_threshold_color=BioNavy,
    leaf_rotation=0,
    leaf_font_size=9
)

cut_height = 8.5
ax.axhline(y=cut_height, color=BioRed, linestyle='--', lw=2.0, label=f'Optimal Cut Threshold ($h = {cut_height}$) $\\to k = 2$ Clusters')

ax.text(15, 15.5, "Final fusion: $\\Delta I = 18.4$\n(Major Inertia Jump)", fontsize=8.5, fontweight='bold', color=BioNavy,
        bbox=dict(boxstyle='round,pad=0.25', facecolor='#EFF6FF', edgecolor=BioNavy, alpha=0.9))
ax.text(15, 2.5, "Initial fusions: $\\Delta I < 2.0$\n(Homogeneous local merges)", fontsize=8.0, color=BioDark,
        bbox=dict(boxstyle='round,pad=0.2', facecolor='#F1F5F9', edgecolor=BioGray, alpha=0.9))

ax.set_title("Ward Dendrogram: Hierarchy of Inertia Jumps $\\Delta I$", fontsize=11, fontweight='bold', color=BioNavy, pad=8)
ax.set_xlabel("Analyzed Bacterial Isolates (S: Susceptible, R: Multidrug-Resistant)", fontsize=9.5, fontweight='bold')
ax.set_ylabel("Aggregation Index (Inertia Jump $\\Delta I$)", fontsize=9.5, fontweight='bold')
ax.grid(axis='y', linestyle=':', alpha=0.6)
ax.legend(loc='upper right', fontsize=8.0, framealpha=0.95)

plt.tight_layout()
fig.savefig(os.path.join(OUTPUT_DIR, 'fig06_dendrogram_ward.png'), dpi=300)
plt.close(fig)

# FIG 3: Comparison of 4 Linkage Methods
fig, axes = plt.subplots(1, 4, figsize=(9.5, 3.5), dpi=300, sharey=False)

methods = [
    ('single', 'Single Linkage', 'Chaining effect\nNoise-sensitive'),
    ('complete', 'Complete Linkage', 'Compact clusters\nSpherical'),
    ('average', 'Average Linkage (UPGMA)', 'Phylogeny standard\nRobust trade-off'),
    ('ward', 'Ward Method', 'Minimizes $\\Delta I_{\\text{within}}$\nBiochemistry standard')
]

for idx, (m_code, m_title, m_comment) in enumerate(methods):
    ax = axes[idx]
    Z_m = linkage(data_12, method=m_code)
    dendrogram(Z_m, ax=ax, no_labels=True, color_threshold=0, above_threshold_color=BioNavy)
    ax.set_title(m_title, fontsize=8.2, fontweight='bold', color=BioNavy)
    ax.text(0.5, 0.88, m_comment, transform=ax.transAxes, fontsize=6.8, ha='center',
            bbox=dict(boxstyle='round,pad=0.2', facecolor='white', edgecolor=BioGray, alpha=0.85))
    ax.tick_params(axis='y', labelsize=7)
    if idx == 0:
        ax.set_ylabel("Merge Distance", fontsize=8.0, fontweight='bold')

fig.suptitle("Comparison of Linkage Strategies on the Same Dataset", fontsize=10.5, fontweight='bold', color=BioNavy, y=0.98)
plt.tight_layout()
fig.savefig(os.path.join(OUTPUT_DIR, 'fig06_linkage_comparison.png'), dpi=300)
plt.close(fig)

# FIG 4: Inertia Jump & Elbow Rule
k_values = np.array([1, 2, 3, 4, 5, 6])
inertia_intra = np.array([45.2, 8.4, 4.1, 2.3, 1.1, 0.4])
delta_inertia = np.array([36.8, 4.3, 1.8, 1.2, 0.7])

fig, ax1 = plt.subplots(figsize=(7.2, 3.6), dpi=300)

color_line = BioNavy
ax1.set_xlabel("Number of Retained Clusters ($k$)", fontsize=9.5, fontweight='bold')
ax1.set_ylabel("Residual Within-Cluster Inertia ($I_{\\text{within}}$)", color=color_line, fontsize=9.0, fontweight='bold')
ax1.plot(k_values, inertia_intra, marker='o', markersize=7, lw=2.2, color=color_line, label='Within-Cluster Inertia ($I_{\\text{within}}$)')
ax1.tick_params(axis='y', labelcolor=color_line, labelsize=8.5)
ax1.set_xticks(k_values)

ax2 = ax1.twinx()
color_bars = BioAmber
ax2.bar(k_values[:-1] + 0.5, delta_inertia, width=0.35, alpha=0.45, color=color_bars, edgecolor=BioAmber, lw=1.2, label="Inertia Jump ($\\Delta I$)")
ax2.set_ylabel("Inertia Jump at Fusion ($\\Delta I$)", color=BioAmber, fontsize=9.0, fontweight='bold')
ax2.tick_params(axis='y', labelcolor=BioAmber, labelsize=8.5)

ax1.annotate('Major Elbow ($k = 2$)\nSharp drop in $I_{\\text{within}}$\n$\\Delta I_{\\text{fusion}} = 36.8$',
             xy=(2, 8.4), xytext=(3.2, 28),
             arrowprops=dict(facecolor=BioRed, arrowstyle='->', lw=1.8),
             fontsize=8.5, fontweight='bold', color=BioRed,
             bbox=dict(boxstyle='round,pad=0.25', facecolor='#FEF2F2', edgecolor=BioRed, alpha=0.9))

ax1.grid(True, linestyle=':', alpha=0.5)
ax1.set_title("Inertia Jump Criterion & Elbow Rule for Selecting $k$", fontsize=10.5, fontweight='bold', color=BioNavy, pad=8)

plt.tight_layout()
fig.savefig(os.path.join(OUTPUT_DIR, 'fig06_inertia_jump_elbow.png'), dpi=300)
plt.close(fig)

# FIG 5: Biological Clustermap
np.random.seed(42)
genes = ['IL-6', 'TNF-$\\alpha$', 'CRP', 'SOD', 'Catalase', 'GPx']

controls = np.random.normal(loc=[-1.0, -1.0, -1.2, +1.2, +1.1, +1.0], scale=0.4, size=(8, 6))
patients = np.random.normal(loc=[+1.4, +1.3, +1.5, -0.9, -1.1, -0.8], scale=0.45, size=(8, 6))
heatmap_data = np.vstack([controls, patients])

sample_labels = [f'Ctrl_{i+1}' for i in range(8)] + [f'Pat_{i+1}' for i in range(8)]

cm = sns.clustermap(
    heatmap_data,
    method='ward',
    metric='euclidean',
    cmap='coolwarm',
    center=0,
    figsize=(7.2, 4.0),
    xticklabels=genes,
    yticklabels=sample_labels,
    cbar_kws={'label': 'Standardized Expression (Z-score)'},
    tree_kws={'linewidths': 1.2, 'colors': BioNavy}
)

cm.fig.suptitle("Bivariate Clustermap: Dual HCA Samples $\\times$ Biomarkers", fontsize=10.5, fontweight='bold', color=BioNavy, y=1.02)
cm.ax_heatmap.set_xlabel("Clustered Biomarkers (Metabolic Modules)", fontsize=8.5, fontweight='bold')
cm.ax_heatmap.set_ylabel("Clustered Samples (Clinical Phenotypes)", fontsize=8.5, fontweight='bold')
cm.ax_heatmap.tick_params(axis='both', labelsize=7.5)

cm.savefig(os.path.join(OUTPUT_DIR, 'fig06_clustermap_heatmap.png'), dpi=300, bbox_inches='tight')
plt.close(cm.fig)

print("All English HCA figures generated successfully in:", OUTPUT_DIR)
