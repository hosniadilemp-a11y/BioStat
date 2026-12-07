#!/usr/bin/env python3
"""
Tableau de Bord & Serveur Local de Gestion Automatisée du Cours
Biostatistiques Appliquées & Modélisation (Master 2 Biochimie - UMBB)
Enseignante : Dr. Sarra BENMOUMOU-HOSNI
"""

import os
import sys
import json
import shutil
import subprocess
import webbrowser
from datetime import datetime
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

PORT = 8000
ADMIN_DIR = os.path.dirname(os.path.abspath(__file__))
BASE_DIR = os.path.dirname(ADMIN_DIR)

COURSES_MAP = {
    "00": ("sources/chapitre_00_introduction", "chapitre_00_intro.tex", "Chapitre_00_Introduction_Biostatistiques.pdf"),
    "01": ("sources/chapitre_01_anova_croisee", "chapitre_01_anova_croisee.tex", "Chapitre_01_ANOVA_Croisee.pdf"),
    "02": ("sources/chapitre_02_anova_hierarchisee", "chapitre_02_anova_hierarchisee.tex", "Chapitre_02_ANOVA_Hierarchisee.pdf"),
    "03": ("sources/chapitre_03_regression_lineaire", "chapitre_03_regression_lineaire.tex", "Chapitre_03_Regression_Lineaire.pdf"),
    "04": ("sources/chapitre_04_regression_non_lineaire", "chapitre_04_regression_non_lineaire.tex", "Chapitre_04_Regression_Non_Lineaire.pdf"),
    "05": ("sources/chapitre_05_acp", "chapitre_05_acp.tex", "Chapitre_05_ACP.pdf"),
    "06": ("sources/chapitre_06_cah", "chapitre_06_cah.tex", "Chapitre_06_CAH.pdf"),
    "07": ("sources/chapitre_07_interpretation_analyse", "chapitre_07_interpretation.tex", "Chapitre_07_Interpretation_Analyse.pdf"),
}

POLYCOPIES_MAP = {
    "00": ("polycopies/sources", "polycopie_ch00_intro.tex", "Polycopie_Chapitre_00_Introduction_Biostatistiques.pdf"),
    "01": ("polycopies/sources", "polycopie_ch01_anova_croisee.tex", "Polycopie_Chapitre_01_ANOVA_Croisee.pdf"),
    "02": ("polycopies/sources", "polycopie_ch02_anova_hierarchisee.tex", "Polycopie_Chapitre_02_ANOVA_Hierarchisee.pdf"),
    "03": ("polycopies/sources", "polycopie_ch03_regression_lineaire.tex", "Polycopie_Chapitre_03_Regression_Lineaire.pdf"),
    "04": ("polycopies/sources", "polycopie_ch04_regression_non_lineaire.tex", "Polycopie_Chapitre_04_Regression_Non_Lineaire.pdf"),
    "05": ("polycopies/sources", "polycopie_ch05_acp.tex", "Polycopie_Chapitre_05_ACP.pdf"),
    "06": ("polycopies/sources", "polycopie_ch06_cah.tex", "Polycopie_Chapitre_06_CAH.pdf"),
    "07": ("polycopies/sources", "polycopie_ch07_interpretation.tex", "Polycopie_Chapitre_07_Interpretation.pdf"),
}

COURSES_MAP_EN = {
    "00": ("sources/en", "chapter_00_intro_en.tex", "Chapter_00_Introduction_Biostatistics.pdf"),
    "01": ("sources/en", "chapter_01_two_way_anova_en.tex", "Chapter_01_Two_Way_ANOVA.pdf"),
    "02": ("sources/en", "chapter_02_nested_anova_en.tex", "Chapter_02_Nested_ANOVA.pdf"),
    "03": ("sources/en", "chapter_03_linear_regression_en.tex", "Chapter_03_Linear_Regression.pdf"),
    "04": ("sources/en", "chapter_04_nonlinear_regression_en.tex", "Chapter_04_Nonlinear_Regression.pdf"),
    "05": ("sources/en", "chapter_05_pca_en.tex", "Chapter_05_PCA.pdf"),
    "06": ("sources/en", "chapter_06_hca_en.tex", "Chapter_06_HCA.pdf"),
    "07": ("sources/en", "chapter_07_interpretation_en.tex", "Chapter_07_Interpretation_Analysis.pdf"),
}

POLYCOPIES_MAP_EN = {
    "00": ("polycopies/sources_en", "handout_ch00_intro_en.tex", "Handout_Chapter_00_Introduction_Biostatistics.pdf"),
    "01": ("polycopies/sources_en", "handout_ch01_two_way_anova_en.tex", "Handout_Chapter_01_Two_Way_ANOVA.pdf"),
    "02": ("polycopies/sources_en", "handout_ch02_nested_anova_en.tex", "Handout_Chapter_02_Nested_ANOVA.pdf"),
    "03": ("polycopies/sources_en", "handout_ch03_linear_regression_en.tex", "Handout_Chapter_03_Linear_Regression.pdf"),
    "04": ("polycopies/sources_en", "handout_ch04_nonlinear_regression_en.tex", "Handout_Chapter_04_Nonlinear_Regression.pdf"),
    "05": ("polycopies/sources_en", "handout_ch05_pca_en.tex", "Handout_Chapter_05_PCA.pdf"),
    "06": ("polycopies/sources_en", "handout_ch06_hca_en.tex", "Handout_Chapter_06_HCA.pdf"),
    "07": ("polycopies/sources_en", "handout_ch07_interpretation_en.tex", "Handout_Chapter_07_Interpretation.pdf"),
}

TD_MAP = [
    ("td_ch00_intro.tex", "TD_Chapitre_00_Introduction.pdf", "enonce"),
    ("corrige_td_ch00_intro.tex", "Corrige_TD_Chapitre_00_Introduction.pdf", "corrige"),
    ("td_ch01_anova_croisee.tex", "TD_Chapitre_01_ANOVA_Croisee.pdf", "enonce"),
    ("corrige_td_ch01_anova_croisee.tex", "Corrige_TD_Chapitre_01_ANOVA_Croisee.pdf", "corrige"),
    ("td_ch02_anova_hierarchisee.tex", "TD_Chapitre_02_ANOVA_Hierarchisee.pdf", "enonce"),
    ("corrige_td_ch02_anova_hierarchisee.tex", "Corrige_TD_Chapitre_02_ANOVA_Hierarchisee.pdf", "corrige"),
    ("td_ch03_regression_lineaire.tex", "TD_Chapitre_03_Regression_Lineaire.pdf", "enonce"),
    ("corrige_td_ch03_regression_lineaire.tex", "Corrige_TD_Chapitre_03_Regression_Lineaire.pdf", "corrige"),
    ("td_ch04_regression_non_lineaire.tex", "TD_Chapitre_04_Regression_Non_Lineaire.pdf", "enonce"),
    ("corrige_td_ch04_regression_non_lineaire.tex", "Corrige_TD_Chapitre_04_Regression_Non_Lineaire.pdf", "corrige"),
    ("td_ch05_acp.tex", "TD_Chapitre_05_ACP.pdf", "enonce"),
    ("corrige_td_ch05_acp.tex", "Corrige_TD_Chapitre_05_ACP.pdf", "corrige"),
    ("td_ch06_cah.tex", "TD_Chapitre_06_CAH.pdf", "enonce"),
    ("corrige_td_ch06_cah.tex", "Corrige_TD_Chapitre_06_CAH.pdf", "corrige"),
    ("td_ch07_interpretation.tex", "TD_Chapitre_07_Interpretation.pdf", "enonce"),
    ("corrige_td_ch07_interpretation.tex", "Corrige_TD_Chapitre_07_Interpretation.pdf", "corrige"),
]

TD_MAP_EN = [
    ("td_ch00_intro_en.tex", "TD_Chapter_00_Introduction.pdf", "enonce"),
    ("solutions_td_ch00_intro_en.tex", "Solutions_TD_Chapter_00_Introduction.pdf", "corrige"),
    ("td_ch01_two_way_anova_en.tex", "TD_Chapter_01_Two_Way_ANOVA.pdf", "enonce"),
    ("solutions_td_ch01_two_way_anova_en.tex", "Solutions_TD_Chapter_01_Two_Way_ANOVA.pdf", "corrige"),
    ("td_ch02_nested_anova_en.tex", "TD_Chapter_02_Nested_ANOVA.pdf", "enonce"),
    ("solutions_td_ch02_nested_anova_en.tex", "Solutions_TD_Chapter_02_Nested_ANOVA.pdf", "corrige"),
    ("td_ch03_linear_regression_en.tex", "TD_Chapter_03_Linear_Regression.pdf", "enonce"),
    ("solutions_td_ch03_linear_regression_en.tex", "Solutions_TD_Chapter_03_Linear_Regression.pdf", "corrige"),
    ("td_ch04_nonlinear_regression_en.tex", "TD_Chapter_04_Nonlinear_Regression.pdf", "enonce"),
    ("solutions_td_ch04_nonlinear_regression_en.tex", "Solutions_TD_Chapter_04_Nonlinear_Regression.pdf", "corrige"),
    ("td_ch05_pca_en.tex", "TD_Chapter_05_PCA.pdf", "enonce"),
    ("solutions_td_ch05_pca_en.tex", "Solutions_TD_Chapter_05_PCA.pdf", "corrige"),
    ("td_ch06_hca_en.tex", "TD_Chapter_06_HCA.pdf", "enonce"),
    ("solutions_td_ch06_hca_en.tex", "Solutions_TD_Chapter_06_HCA.pdf", "corrige"),
    ("td_ch07_interpretation_en.tex", "TD_Chapter_07_Interpretation.pdf", "enonce"),
    ("solutions_td_ch07_interpretation_en.tex", "Solutions_TD_Chapter_07_Interpretation.pdf", "corrige"),
]

def compile_latex(src_dir, tex_file, dest_pdf_name, is_course=True, is_enonce=True, is_polycopie=False, lang="fr"):
    abs_src_dir = os.path.join(BASE_DIR, src_dir)
    pdf_base = os.path.splitext(tex_file)[0] + ".pdf"
    
    cmd = ["pdflatex", "-interaction=nonstopmode", tex_file]
    # Deux passes pour résoudre références/sommaires; errors="replace" évite les plantages UTF-8
    subprocess.run(cmd, cwd=abs_src_dir, capture_output=True, text=True, errors="replace")
    proc = subprocess.run(cmd, cwd=abs_src_dir, capture_output=True, text=True, errors="replace")
    
    src_pdf_path = os.path.join(abs_src_dir, pdf_base)
    if not os.path.exists(src_pdf_path):
        stdout_tail = (proc.stdout or "")[-500:]
        return False, f"Erreur de compilation pour {tex_file}:\n{stdout_tail}"
        
    dl_root = os.path.join(BASE_DIR, "website", "downloads", "en") if lang == "en" else os.path.join(BASE_DIR, "website", "downloads")
    if is_polycopie:
        sub_folder = "polycopies"
    elif is_course:
        sub_folder = "cours"
    elif is_enonce:
        sub_folder = "td_enonces"
    else:
        sub_folder = "td_corriges_enseignant"

    target = os.path.join(dl_root, sub_folder, dest_pdf_name)
    os.makedirs(os.path.dirname(target), exist_ok=True)
    shutil.copy2(src_pdf_path, target)
    try:
        os.remove(src_pdf_path)
    except OSError:
        pass
            
    return True, f"Succès : {dest_pdf_name} ({lang.upper()}) généré."

class CourseManagementHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def do_HEAD(self):
        if self.path in ["/", "/index.html", "/gestion_cours.html"]:
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            html_path = os.path.join(ADMIN_DIR, "gestion_cours.html")
            self.send_header("Content-Length", str(os.path.getsize(html_path)))
            self.end_headers()
            return
        return super().do_HEAD()

    def do_GET(self):
        if self.path in ["/", "/index.html", "/gestion_cours.html"]:
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            with open(os.path.join(ADMIN_DIR, "gestion_cours.html"), "rb") as f:
                self.wfile.write(f.read())
            return
        return super().do_GET()

    def do_POST(self):
        content_length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_length).decode("utf-8", errors="replace")
        payload = json.loads(body) if body else {}

        response_data = {"success": False, "message": "Action inconnue"}

        try:
            lang = "en" if payload.get("lang") == "en" else "fr"
            c_map = COURSES_MAP_EN if lang == "en" else COURSES_MAP
            p_map = POLYCOPIES_MAP_EN if lang == "en" else POLYCOPIES_MAP
            t_map = TD_MAP_EN if lang == "en" else TD_MAP

            if self.path == "/api/compile_course":
                chap = payload.get("chapter", "00")
                if chap in c_map:
                    src_dir, tex_file, dest_pdf = c_map[chap]
                    ok, msg = compile_latex(src_dir, tex_file, dest_pdf, is_course=True, lang=lang)
                    response_data = {
                        "success": ok,
                        "message": f"Chapitre {chap} ({lang.upper()}) : Diapositives PDF régénérées et mises à jour sur le site !",
                        "details": msg
                    }
                else:
                    response_data = {"success": False, "message": f"Chapitre inconnu : {chap}"}

            elif self.path == "/api/compile_polycopie":
                chap = payload.get("chapter", "00")
                if chap in p_map:
                    src_dir, tex_file, dest_pdf = p_map[chap]
                    ok, msg = compile_latex(src_dir, tex_file, dest_pdf, is_polycopie=True, lang=lang)
                    response_data = {
                        "success": ok,
                        "message": f"Chapitre {chap} ({lang.upper()}) : Polycopié de cours A4 généré avec succès !",
                        "details": msg
                    }
                else:
                    response_data = {"success": False, "message": f"Polycopié inconnu : {chap}"}

            elif self.path == "/api/compile_all_polycopies":
                results = []
                for chap, (src_dir, tex_file, dest_pdf) in p_map.items():
                    ok, msg = compile_latex(src_dir, tex_file, dest_pdf, is_polycopie=True, lang=lang)
                    results.append(f"Polycopié Ch. {chap} ({lang.upper()}): {'OK' if ok else 'ÉCHEC'}")
                response_data = {
                    "success": True,
                    "message": f"Les 8 polycopiés de cours rédigés ({lang.upper()}) ont été régénérés !",
                    "details": "\n".join(results)
                }

            elif self.path == "/api/compile_all_courses":
                results = []
                for chap, (src_dir, tex_file, dest_pdf) in c_map.items():
                    ok, msg = compile_latex(src_dir, tex_file, dest_pdf, is_course=True, lang=lang)
                    results.append(f"Ch. {chap} ({lang.upper()}): {'OK' if ok else 'ÉCHEC'}")
                response_data = {
                    "success": True,
                    "message": f"Les 8 cours magistraux ({lang.upper()}) ont été régénérés avec succès !",
                    "details": "\n".join(results)
                }

            elif self.path == "/api/compile_td":
                td_type = payload.get("type", "enonces")
                results = []
                src_dir = "travaux_diriges/sources_en" if lang == "en" else "travaux_diriges/sources"
                
                for tex_file, dest_pdf, cat in t_map:
                    if td_type == "enonces" and cat != "enonce":
                        continue
                    if td_type == "corriges" and cat != "corrige":
                        continue
                    ok, msg = compile_latex(src_dir, tex_file, dest_pdf, is_course=False, is_enonce=(cat == "enonce"), lang=lang)
                    results.append(f"{dest_pdf}: {'OK' if ok else 'ÉCHEC'}")

                response_data = {
                    "success": True,
                    "message": f"Les séries de TD ({td_type}, {lang.upper()}) ont été régénérées avec succès !",
                    "details": "\n".join(results)
                }

            elif self.path == "/api/generate_figures":
                suffix = "_en.py" if lang == "en" else ".py"
                scripts = [
                    f"generate_all_course_plots{suffix}",
                    f"generate_pca_mice_plots{suffix}",
                    f"generate_cah_plots{suffix}",
                ]
                outputs = []
                all_ok = True
                src_fig_dir = os.path.join(BASE_DIR, "sources", "figures_en" if lang == "en" else "figures")
                dst_fig_dir = os.path.join(BASE_DIR, "website", "assets", "figures_en" if lang == "en" else "figures")
                os.makedirs(dst_fig_dir, exist_ok=True)

                for idx_s, s_name in enumerate(scripts):
                    s_path = os.path.join(BASE_DIR, "scripts_generation_figures", s_name)
                    proc = subprocess.run([sys.executable, s_path], cwd=BASE_DIR, capture_output=True, text=True, errors="replace")
                    outputs.append(f"[{s_name}] code={proc.returncode}")
                    if proc.returncode != 0:
                        all_ok = False
                        outputs.append((proc.stderr or proc.stdout or "")[-300:])
                    elif idx_s == 0 and os.path.exists(src_fig_dir):
                        for f in os.listdir(src_fig_dir):
                            if f.endswith(".png"):
                                shutil.copy2(os.path.join(src_fig_dir, f), os.path.join(dst_fig_dir, f))

                if os.path.exists(src_fig_dir):
                    for f in os.listdir(src_fig_dir):
                        if f.endswith(".png") and f != "fig06_dendrogram_ward.png":
                            shutil.copy2(os.path.join(src_fig_dir, f), os.path.join(dst_fig_dir, f))
                        
                response_data = {
                    "success": all_ok,
                    "message": f"Les figures scientifiques HD 300 DPI ({lang.upper()}) ont été recalculées et tracées !",
                    "details": "\n".join(outputs)
                }

            elif self.path == "/api/publish_github":
                # Git add, commit, push
                timestamp = datetime.now().strftime("%d/%m/%Y à %H:%M")
                commit_msg = f"Mise à jour du cours par l'enseignante ({timestamp})"
                
                subprocess.run(["git", "add", "."], cwd=BASE_DIR, check=True)
                
                # Check if there are changes to commit
                status_res = subprocess.run(["git", "status", "--porcelain"], cwd=BASE_DIR, capture_output=True, text=True, errors="replace")
                if status_res.stdout and status_res.stdout.strip():
                    subprocess.run(["git", "commit", "-m", commit_msg], cwd=BASE_DIR, capture_output=True, text=True, errors="replace", check=True)
                    
                push_res = subprocess.run(["git", "push", "origin", "main"], cwd=BASE_DIR, capture_output=True, text=True, errors="replace")
                
                if push_res.returncode == 0:
                    response_data = {
                        "success": True,
                        "message": "Publication réussie sur GitHub ! Le site en ligne s'actualise en moins de 60 secondes.",
                        "details": f"Commit : {commit_msg}\n{push_res.stderr or push_res.stdout or ''}"
                    }
                else:
                    response_data = {
                        "success": False,
                        "message": "Erreur lors de l'envoi vers GitHub.",
                        "details": push_res.stderr or push_res.stdout
                    }

        except Exception as e:
            response_data = {
                "success": False,
                "message": f"Erreur d'exécution interne : {str(e)}",
                "details": str(e)
            }

        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(json.dumps(response_data, ensure_ascii=False).encode("utf-8"))

def run_server():
    server_address = ("", PORT)
    ThreadingHTTPServer.allow_reuse_address = True
    httpd = ThreadingHTTPServer(server_address, CourseManagementHandler)
    url = f"http://localhost:{PORT}/"
    print("=" * 70)
    print(f"🎓 Serveur de Gestion du Cours de Biostatistiques démarré !")
    print(f"👉 Ouvrez votre navigateur sur : {url}")
    print(f"⌨️  Pour arrêter le serveur : appuyez sur Ctrl + C")
    print("=" * 70)
    
    try:
        webbrowser.open(url)
    except Exception:
        pass
        
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nArrêt du serveur. Au revoir !")
        httpd.server_close()

if __name__ == "__main__":
    run_server()
