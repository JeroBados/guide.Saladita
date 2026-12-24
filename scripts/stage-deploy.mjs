// Lays out what the FTP deploy uploads to the subdomain's public_html:
//
//   deploy/guide/...   the build, which the main site serves at /guide
//   deploy/.htaccess   the 301s from every old guide.lasaladitarentals.com
//                      address to lasaladitarentals.com/guide/... — only once
//                      deploy-root/.htaccess is in the repo (second step)
//
// Astro's `base` prefixes the links but leaves the files at the root of dist,
// so they are moved under guide/ here, where the links now point.
//
// The move goes in two steps so the guide is never down: first the new build
// lands under /guide/ while the old one keeps answering at the root; once
// lasaladitarentals.com/guide reads it, the 301s turn the old addresses over.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';

rmSync('deploy', { recursive: true, force: true });
mkdirSync('deploy/guide', { recursive: true });
cpSync('dist', 'deploy/guide', { recursive: true });
const redirects = existsSync('deploy-root/.htaccess');
if (redirects) cpSync('deploy-root/.htaccess', 'deploy/.htaccess');
console.log(`deploy/ ready: guide/ (the build)${redirects ? ' + .htaccess (301s)' : ', old root untouched'}`);
