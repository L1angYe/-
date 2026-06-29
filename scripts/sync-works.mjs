import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const root = process.cwd();
const worksDir = path.join(root, 'public/optimized/works');
const previewDir = path.join(root, 'public/optimized/works-preview');
const orderFile = path.join(root, 'src/data/work-order.txt');
const outputFile = path.join(root, 'src/data/works.js');

const getTitle = (file) => file
  .replace(/\.webp$/i, '')
  .replace(/^\d+-/, '');

const getDimensions = async (file) => {
  const { stdout } = await execFileAsync('sips', [
    '-g',
    'pixelWidth',
    '-g',
    'pixelHeight',
    path.join(worksDir, file),
  ]);

  const width = Number(stdout.match(/pixelWidth:\s*(\d+)/)?.[1]);
  const height = Number(stdout.match(/pixelHeight:\s*(\d+)/)?.[1]);

  if (!width || !height) {
    throw new Error(`Cannot read image dimensions: ${file}`);
  }

  return { width, height };
};

const readOrder = async (availableFiles) => {
  if (!existsSync(orderFile)) {
    return availableFiles;
  }

  const lines = (await readFile(orderFile, 'utf8'))
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));

  const available = new Set(availableFiles);
  const ordered = lines.filter((line) => available.has(line));
  const seen = new Set(ordered);
  const missingFromOrder = availableFiles.filter((file) => !seen.has(file));

  return [...ordered, ...missingFromOrder];
};

const sync = async () => {
  const workFiles = (await readdir(worksDir))
    .filter((file) => file.toLowerCase().endsWith('.webp'))
    .sort((a, b) => a.localeCompare(b, 'zh-Hans-CN', { numeric: true }));

  const previewFiles = new Set(
    (await readdir(previewDir))
      .filter((file) => file.toLowerCase().endsWith('.webp')),
  );

  const availableFiles = workFiles.filter((file) => previewFiles.has(file));
  const orderedFiles = await readOrder(availableFiles);

  await writeFile(
    orderFile,
    [
      '# 每一行是一张作品文件名；网页会按这里从上到下展示。',
      '# 你可以剪切整行调整顺序；删除某一行不会删除图片，只是不优先排序。',
      '# 新增但未写入这里的图片会自动排在最后。',
      '',
      ...orderedFiles,
      '',
    ].join('\n'),
  );

  const items = [];
  for (const [index, file] of orderedFiles.entries()) {
    const { width, height } = await getDimensions(file);
    const id = String(index + 1).padStart(3, '0');
    items.push(
      `  { id: '${id}', image: '/optimized/works/${file}', title: '${getTitle(file).replaceAll("'", "\\'")}', width: ${width}, height: ${height} },`,
    );
  }

  await writeFile(
    outputFile,
    `export const publishedWorks = [\n${items.join('\n')}\n];\n`,
  );

  console.log(`Synced ${items.length} works.`);
};

sync().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
