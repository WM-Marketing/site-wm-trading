#!/usr/bin/env bash
# Ver .github/workflows/publicar-blog.yml. SIMULAR=AAAA-MM-DD nao toca na main.
set -euo pipefail
GERADOS="blog/index.html blog/posts-aco.json blog/posts-maquinas.json sitemap.xml scripts/sitemap-datas.json"
SITE=https://www.wmtrading.com.br
hoje="${SIMULAR:-$(date +%F)}"
[[ "$hoje" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]] || { echo "Data invalida: $hoje"; exit 1; }
destino=main; [ -n "${SIMULAR:-}" ] && destino=teste/agendamento
git config user.name "WM-Marketing"
git config user.email "marketing@wmtrading.com.br"
echo "Data: $hoje | destino: $destino"
erros() { python3 scripts/verificar.py 2>/dev/null > /tmp/verificar.log || true; grep -i "\[erro\]" /tmp/verificar.log | sort || true; }
slugs=""
for b in $(git for-each-ref --format='%(refname:lstrip=3)' 'refs/remotes/origin/blog/2*' | sort); do
  data=$(grep -oE '^blog/[0-9]{4}-[0-9]{2}-[0-9]{2}' <<<"$b" | cut -c6-) || continue
  [[ "$data" > "$hoje" ]] && continue
  git merge-base --is-ancestor "origin/$b" HEAD && continue
  echo "== $b"
  base=$(git merge-base HEAD "origin/$b")
  slug=$(git diff --name-only "$base" "origin/$b" -- content/blog | xargs -n1 basename -s .mdx)
  refazer=0
  # menu, rodape ou gerador mudaram na main: a pagina pronta ficou velha
  git diff --quiet "$base" HEAD -- index.html scripts/build_pages.py scripts/build_en.py || refazer=1
  if ! git merge --no-ff --no-commit "origin/$b"; then
    refazer=1
    for f in $(git diff --name-only --diff-filter=U); do
      case " $GERADOS " in *" $f "*) git checkout --ours -- "$f"; git add "$f";;
        *) echo "Conflito fora dos arquivos gerados: $f"; exit 1;; esac
    done
  fi
  if [ $refazer = 1 ]; then
    echo "Site mudou desde a preparacao: refazendo as paginas"
    python3 scripts/build_pages.py >/dev/null
    python3 scripts/build_en.py >/dev/null
    git add $GERADOS; for s in $slug; do git add "blog/$s.html"; done
    git checkout -- .   # as demais paginas ficam como estao no ar
  fi
  git commit -q -m "Publica $b (agendado)"
  for s in $slug; do
    test -s "blog/$s.html"; grep -q "/blog/$s/" blog/index.html; grep -q "/blog/$s/" sitemap.xml
    slugs="$slugs $s"
  done
done
[ -z "$slugs" ] && { echo "Nada a publicar."; exit 0; }
# So trava por erro NOVO: um problema que ja estava no site nao segura o post.
erros > /tmp/depois.txt
if ! grep -q '^APROVADO' /tmp/verificar.log; then
  grep -vi '\[ok\]' /tmp/verificar.log
  git worktree add -q --detach /tmp/antes origin/main
  (cd /tmp/antes && erros) > /tmp/antes.txt
  if [ ! -s /tmp/depois.txt ] || [ -n "$(comm -13 /tmp/antes.txt /tmp/depois.txt)" ]; then
    echo "Verificacao reprovou por causa desta publicacao; nada foi ao ar."; exit 1
  fi
  echo "Aviso: os erros acima ja existiam no site; publicando mesmo assim."
fi
if [ -n "${SIMULAR:-}" ]; then
  [ -n "${SEM_PUSH:-}" ] || git push -f origin "HEAD:refs/heads/$destino"
  echo "SIMULACAO OK:$slugs"; exit 0
fi
git push origin HEAD:main
for s in $slugs; do
  ok=0
  for i in $(seq 1 40); do
    if curl -fsS "$SITE/blog/$s/" 2>/dev/null | tr -d '\r' | cmp -s - <(tr -d '\r' < "blog/$s.html"); then ok=1; break; fi
    sleep 15
  done
  [ $ok = 1 ] || { echo "Enviado, mas $SITE/blog/$s/ nao apareceu no ar em 10 min"; exit 1; }
  echo "NO AR: $SITE/blog/$s/"
  k=6410c8d7be6ba097d5d5d6a024f0c613
  curl -s -o /dev/null -w "IndexNow %{http_code}\n" -H 'Content-Type: application/json' https://api.indexnow.org/indexnow \
    -d "{\"host\":\"www.wmtrading.com.br\",\"key\":\"$k\",\"keyLocation\":\"$SITE/$k.txt\",\"urlList\":[\"$SITE/blog/$s/\",\"$SITE/blog/\"]}" || true
done
