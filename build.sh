#!/bin/sh
# Assemble le site en une seule page : dist/info-quotidienne.html
cd "$(dirname "$0")"
mkdir -p dist
{
  echo '<title>Info Quotidienne</title>'
  echo '<meta name="claude:viewport-fit-sides" content="cover">'
  echo '<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">'
  echo '<style>'; cat style.css; echo '</style>'
  sed -n '/<!--CONTENT-->/,/<!--\/CONTENT-->/p' index.html | sed '1d;$d'
  echo '<script>'; cat facts.js; cat app.js; echo '</script>'
} > dist/info-quotidienne.html
echo "OK: dist/info-quotidienne.html"
