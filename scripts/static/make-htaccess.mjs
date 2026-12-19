// Writes the .htaccess for the static build: clean URLs, legacy redirects, 404 page, caching, security headers.
import { writeFileSync } from "node:fs";
const out = process.argv[2];
const articles = [
  "the-latest-oil-news-in-nigeria-trends-and-developments",
  "the-future-of-sustainable-energy-trends-and-innovations",
  "the-role-of-ai-in-the-oil-and-gas-industry",
  "the-latest-developments-in-the-oil-and-gas-industry",
  "oil-and-gas-history-importance-and-challenges",
];
const redirects = [
  ...articles.map((s) => `RedirectMatch 301 ^/${s}/?$ /news-and-insights/${s}/`),
  "RedirectMatch 301 ^/about/?$ /our-company-overview/",
  "RedirectMatch 301 ^/our-operations/?$ /our-operation/",
  "RedirectMatch 301 ^/category/([^/]+)/?$ /news-and-insights/?category=$1",
].join("\n");

writeFileSync(`${out}/.htaccess`, `# Vrosk Energies website (static build)
Options -Indexes
DirectoryIndex index.html index.php
ErrorDocument 404 /404.html

# Legacy URLs from the previous WordPress site
${redirects}

<IfModule mod_rewrite.c>
  RewriteEngine On
  # Uncomment the next two lines once SSL is active to force HTTPS:
  # RewriteCond %{HTTPS} !=on
  # RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # Add a trailing slash to page URLs (matches the site's links)
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_URI} !\\.[a-zA-Z0-9]{2,5}$
  RewriteCond %{REQUEST_URI} !/$
  RewriteRule ^(.*)$ /$1/ [L,R=301]
</IfModule>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  <FilesMatch "\\.(js|css|woff2|png|jpg|jpeg|webp|svg|mp4)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.html$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml text/xml
</IfModule>

<Files "opengraph-image">
  ForceType image/png
</Files>

AddType video/mp4 .mp4
AddType font/woff2 .woff2
`);
console.log("wrote .htaccess");
