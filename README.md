# Autentic North — Site institucional

Site da Autentic North, empresa de construção e reforma em Manaus/AM.

Site estático (HTML, CSS e JavaScript), pronto para publicar em qualquer hospedagem.

## Estrutura
- `index.html` — página principal
- `assets/` — CSS, JavaScript e imagens do site
- `images/` e `attached_assets/` — imagens de serviços, projetos e equipamentos
- `.htaccess` — regras de rota para hospedagens Apache (ex.: Hostinger), caso o site mude para lá
- `_headers` — cabeçalhos de segurança e cache no Netlify (onde o site está hoje: autenticnorth.com.br)
- Imagens em `.webp` (máx. 1600 px). Ao trocar uma foto, converta para WebP antes de subir
- `_redirects` — regras de rota para Netlify

## Rodar localmente
```bash
python3 -m http.server 5000
```
Depois abra http://localhost:5000

Desenvolvido por [Yasmim Medeiros](https://github.com/yazzymds).
