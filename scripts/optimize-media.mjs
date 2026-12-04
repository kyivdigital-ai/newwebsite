import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';
import ffmpeg from '@ffmpeg-installer/ffmpeg';

// Only the publishable output is optimized. Original assets in Git are never modified.
const root = process.cwd();
const dist = path.join(root, 'dist');
const previews = path.join(dist, 'media-preview');
await fs.rm(dist,{recursive:true,force:true});
await fs.mkdir(previews,{recursive:true});
const app = await fs.readFile(path.join(root,'app.js'),'utf8');
const reelMatch = app.match(/const ARCHIVE_REEL_MEDIA = (\[[\s\S]*?\n\]);/);
if (!reelMatch) throw new Error('Archive media list not found');
const reel = new Set(JSON.parse(reelMatch[1]));
const covers = new Set([...app.matchAll(/\bcover:\s*['"]([^'"]+)['"]/g)].map(m=>m[1]));
const manifest = {};
let originalBytes = 0, outputBytes = 0;
const size = async file => (await fs.stat(file)).size;
const hash = data => createHash('sha256').update(data).digest('hex').slice(0,20);
function run(args) {
  const r = spawnSync(ffmpeg.path, ['-hide_banner','-loglevel','error','-nostdin','-y',...args],{encoding:'utf8',timeout:120000,maxBuffer:1024*1024});
  if (r.error || r.status !== 0) throw new Error(r.error?.message || (r.stderr || 'FFmpeg failed').slice(-500));
}
async function retainSmaller(src,temp,dest) {
  if (await size(temp) < await size(src)) await fs.rename(temp,dest);
  else { await fs.rm(temp,{force:true}); await fs.copyFile(src,dest); }
}
async function addPreview(file, data, ext, field) {
  const name = 'media-preview/'+hash(data)+'.'+ext;
  await fs.writeFile(path.join(dist,name),data);
  (manifest[file] ||= {})[field]=name;
}
const entries = await fs.readdir(root,{withFileTypes:true});
for (const entry of entries) {
  const file=entry.name;
  if (!entry.isFile() || !/\.(html|css|js|svg|pdf|jpe?g|png|webp|avif|mp4|mov|ico|woff2?)$/i.test(file)) continue;
  const src=path.join(root,file), dest=path.join(dist,file);
  const bytes=await size(src);
  originalBytes += bytes;
  const ext=path.extname(file).toLowerCase();
  try {
    if (/\.(jpe?g|png|webp)$/i.test(file)) {
      // Retain original URLs, aspect ratio, transparency and embedded color conversion.
      if (bytes > 150000 && file !== 'portfolio-og.png') {
        const image=sharp(src).rotate().resize({width:2200,height:2200,fit:'inside',withoutEnlargement:true});
        const data = ext === '.png' ? await image.png({compressionLevel:9,adaptiveFiltering:true}).toBuffer()
          : ext === '.webp' ? await image.webp({quality:83,effort:5}).toBuffer()
          : await image.jpeg({quality:83,mozjpeg:true,chromaSubsampling:'4:4:4'}).toBuffer();
        if (data.length < bytes) await fs.writeFile(dest,data);
        else await fs.copyFile(src,dest);
      } else await fs.copyFile(src,dest);
    } else if (/\.(mp4|mov)$/i.test(file) && bytes > 10000) {
      // Preserve duration, sound, original file format and frame rate on detail pages.
      if (bytes > 900000) {
        const tmp=path.join(dist,'.encode-'+hash(file)+ext);
        try {
          run(['-i',src,'-map','0:v:0','-map','0:a?','-vf',
            "scale=if(gte(iw\\,ih)\\,trunc(min(1440\\,iw)/2)*2\\,-2):if(gte(iw\\,ih)\\,-2\\,trunc(min(1440\\,ih)/2)*2)",
            '-c:v','libx264','-preset','veryfast','-crf','24','-pix_fmt','yuv420p','-threads','2','-c:a','aac','-b:a','112k','-movflags','+faststart',tmp]);
          await retainSmaller(src,tmp,dest);
        } catch(err) { await fs.rm(tmp,{force:true}); await fs.copyFile(src,dest); console.warn('Video retained:',file,err.message); }
      } else await fs.copyFile(src,dest);
      const posterTmp=path.join(dist,'.poster-'+hash(file)+'.jpg');
      try {
        try { run(['-ss','0.35','-i',dest,'-frames:v','1','-q:v','3',posterTmp]); }
        catch { run(['-i',dest,'-frames:v','1','-q:v','3',posterTmp]); }
        const data=await sharp(posterTmp).resize({width:900,height:900,fit:'inside',withoutEnlargement:true}).webp({quality:78}).toBuffer();
        await addPreview(file,data,'webp','poster');
      } catch(err) { console.warn('Poster unavailable:',file,err.message); }
      finally { await fs.rm(posterTmp,{force:true}); }
      if (reel.has(file)) {
        const tmp=path.join(dist,'.orbit-'+hash(file)+'.mp4');
        try {
          run(['-i',dest,'-map','0:v:0','-an','-vf',
            "scale=if(gte(iw\\,ih)\\,trunc(min(640\\,iw)/2)*2\\,-2):if(gte(iw\\,ih)\\,-2\\,trunc(min(640\\,ih)/2)*2)",
            '-r','24','-c:v','libx264','-preset','veryfast','-crf','28','-pix_fmt','yuv420p','-threads','2','-movflags','+faststart',tmp]);
          if (await size(tmp) < await size(dest)) await addPreview(file,await fs.readFile(tmp),'mp4','orbit');
        } catch(err) { console.warn('Orbit uses main video:',file,err.message); }
        finally { await fs.rm(tmp,{force:true}); }
      }
    } else await fs.copyFile(src,dest);
    if ((reel.has(file)||covers.has(file)) && /\.(jpe?g|png|webp|avif)$/i.test(file)) {
      try {
        const data=await sharp(src).rotate().resize({width:720,height:720,fit:'inside',withoutEnlargement:true}).webp({quality:80,effort:5}).toBuffer();
        await addPreview(file,data,'webp','preview');
      } catch(err) { console.warn('Preview uses full image:',file,err.message); }
    }
  } catch(err) {
    console.warn('Original retained:',file,err.message);
    await fs.copyFile(src,dest);
  }
  outputBytes += await size(dest);
}
await fs.writeFile(path.join(dist,'media-manifest.js'),'window.PORTFOLIO_MEDIA = '+JSON.stringify(manifest)+';\n');
let index=await fs.readFile(path.join(dist,'index.html'),'utf8');
index=index.replace(/<link rel="preload" href="project%20pdf%201\.2\.jpg" as="image" fetchpriority="high">\s*/,'');
index=index.replace('<script src="app.js" defer></script>','<script src="media-manifest.js" defer></script>\n  <script src="app.js" defer></script>');
await fs.writeFile(path.join(dist,'index.html'),index);
for(const name of await fs.readdir(previews)) outputBytes += await size(path.join(previews,name));
outputBytes += await size(path.join(dist,'media-manifest.js'));
console.log('Media build: '+(originalBytes/1e6).toFixed(2)+' MB input → '+(outputBytes/1e6).toFixed(2)+' MB output (including lightweight previews).');
