#!/usr/bin/env python3
"""Busca no YouTube a data de envio dos videos que ainda nao tem uma.

Por que existe: o VideoObject so vale para o Google com uploadDate e
thumbnailUrl. A data nao pode ser deduzida nem estimada — tem de vir da
pagina do proprio video —, e tambem nao pode ser buscada durante o build:
isso deixaria a publicacao dependente da rede e do humor do YouTube, e dois
builds do mesmo commit poderiam sair diferentes. Entao a data e buscada aqui,
a mao, e fica gravada no VIDEO_UPLOAD_DATES do scripts/build_pages.py.

Uso, depois de rodar o build:

    python3 scripts/datas_videos.py

Ele varre as paginas geradas, encontra os videos do YouTube sem data e
imprime a linha pronta para colar no VIDEO_UPLOAD_DATES. Nao altera nenhum
arquivo: quem confere e cola e uma pessoa.
"""

import os
import re
import sys
import urllib.request

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAVEGADOR = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"


def ids_sem_data():
    """IDs do YouTube que aparecem num VideoObject sem uploadDate."""
    faltando = set()
    for raiz, _, arquivos in os.walk(ROOT_DIR):
        if os.sep + ".git" in raiz:
            continue
        for arquivo in arquivos:
            if not arquivo.endswith(".html"):
                continue
            caminho = os.path.join(raiz, arquivo)
            with open(caminho, encoding="utf-8", errors="replace") as f:
                texto = f.read()
            for bloco in re.findall(r'\{[^{}]*"@type"\s*:\s*"VideoObject".*?\}', texto, re.S):
                if '"uploadDate"' in bloco:
                    continue
                m = re.search(
                    r'"embedUrl"\s*:\s*"https://www\.youtube\.com/embed/([A-Za-z0-9_-]+)"',
                    bloco,
                )
                if m:
                    faltando.add(m.group(1))
    return sorted(faltando)


def data_do_video(video_id):
    """Le o uploadDate do microformato da pagina publica do video."""
    pedido = urllib.request.Request(
        "https://www.youtube.com/watch?v=" + video_id,
        headers={"User-Agent": NAVEGADOR},
    )
    with urllib.request.urlopen(pedido, timeout=30) as resposta:
        html = resposta.read().decode("utf-8", "replace")
    m = re.search(r'"uploadDate"\s*:\s*"([^"]+)"', html)
    return m.group(1) if m else None


def main():
    faltando = ids_sem_data()
    if not faltando:
        print("Nenhum video do YouTube sem data. Nada a fazer.")
        return 0

    print("%d video(s) sem data. Linhas para o VIDEO_UPLOAD_DATES:\n" % len(faltando))
    sem_fonte = []
    for video_id in faltando:
        try:
            data = data_do_video(video_id)
        except Exception as erro:  # rede, bloqueio, video fora do ar
            data = None
            print("    # %s — falhou: %s" % (video_id, erro))
        if data:
            print('    "%s": "%s",' % (video_id, data))
        else:
            sem_fonte.append(video_id)

    if sem_fonte:
        print(
            "\n%d sem data legivel: %s\n"
            "Tente de novo (a pagina do YouTube as vezes volta incompleta na "
            "primeira chamada). Se insistir, o video pode estar privado ou fora "
            "do ar — nesse caso tire o embed da pagina em vez de inventar a data."
            % (len(sem_fonte), ", ".join(sem_fonte))
        )
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
