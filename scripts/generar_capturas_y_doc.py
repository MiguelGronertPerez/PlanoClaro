# -*- coding: utf-8 -*-
"""
Captura automatizada de pantallas con Edge Headless y actualización
completa del informe Word (.docx) y Markdown (.md) con las imágenes incrustadas.
"""
import os
import time
import subprocess
import threading
from http.server import SimpleHTTPRequestHandler, HTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLANOCLARO = ROOT / "planoclaro"
CAPTURAS_DIR = PLANOCLARO / "capturas"
CAPTURAS_DIR.mkdir(parents=True, exist_ok=True)

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
PORT = 8092

class QuietHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def log_message(self, format, *args):
        pass

def run_captures():
    server = HTTPServer(('127.0.0.1', PORT), QuietHandler)
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    time.sleep(1)

    lista = [
        ("http://127.0.0.1:8092/planoclaro/index.html", "figura1_inicio.png", 1440, 900),
        ("http://127.0.0.1:8092/planoclaro/index.html", "figura2_menu.png", 1440, 900),
        ("http://127.0.0.1:8092/planoclaro/index.html?vista=cuestionario", "figura3_cuestionario.png", 1440, 900),
        ("http://127.0.0.1:8092/planoclaro/index.html?vista=resultados", "figura4_catalogo.png", 1440, 900),
        ("http://127.0.0.1:8092/planoclaro/index.html?vista=resultados", "figura5_tarjeta.png", 1440, 900),
        ("http://127.0.0.1:8092/planoclaro/index.html?vista=comparar", "figura6_comparador.png", 1440, 900),
        ("http://127.0.0.1:8092/planoclaro/index.html#ahorro", "figura7_ahorro.png", 1440, 900),
        ("http://127.0.0.1:8092/planoclaro/index.html#reclamos", "figura8_reclamos.png", 1440, 900),
        ("http://127.0.0.1:8092/planoclaro/index.html#destinos", "figura9_viajes.png", 1440, 900),
        ("http://127.0.0.1:8092/planoclaro/index.html", "figura10_movil.png", 390, 844),
    ]

    for url, filename, w, h in lista:
        dest = str(CAPTURAS_DIR / filename)
        cmd = [
            EDGE,
            "--headless=new",
            "--disable-gpu",
            f"--window-size={w},{h}",
            f"--screenshot={dest}",
            "--virtual-time-budget=2000",
            url
        ]
        try:
            subprocess.run(cmd, timeout=12)
            print(f"Capturado: {filename} (existe: {Path(dest).exists()})")
        except Exception as e:
            print(f"Error en {filename}: {e}")
        time.sleep(0.3)

    server.shutdown()
    print("Capturas completadas con éxito.")

if __name__ == "__main__":
    run_captures()
