// Lays out what the FTP deploy uploads to the subdomain's public_html:
//
//   deploy/.htaccess   the 301s from every old guide.lasaladitarentals.com
//                      address to lasaladitarentals.com/guide/...
//   deploy/guide/...   the build, which the main site serves at /guide
//
// Astro's `base` prefixes the links but leaves the files at the root of dist,
// so they are moved under guide/ here, where the links now point.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

rmSync('deploy', { recursive: true, force: true });
mkdirSync('deploy/guide', { recursive: true });
cpSync('dist', 'deploy/guide', { recursive: true });
cpSync('deploy-root/.htaccess', 'deploy/.htaccess');
console.log('deploy/ ready: .htaccess (301s) + guide/ (the build)');
