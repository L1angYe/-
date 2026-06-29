import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownToLine, ArrowUpToLine, Copy, Download, GripVertical, RotateCcw } from 'lucide-react';
import { publishedWorks } from './data/works';
import './sort.css';

const getPreviewImage = (image) => image.replace('/optimized/works/', '/optimized/works-preview/');
const getFileName = (image) => decodeURIComponent(image.split('/').pop());

function SortApp() {
  const initialWorks = useMemo(() => publishedWorks, []);
  const [works, setWorks] = useState(initialWorks);
  const [draggedId, setDraggedId] = useState(null);
  const [message, setMessage] = useState('');

  const orderText = useMemo(
    () => [
      '# 每一行是一张作品文件名；网页会按这里从上到下展示。',
      '# 你可以在 sort.html 可视化拖拽排序，然后把生成内容保存为 src/data/work-order.txt。',
      '',
      ...works.map((work) => getFileName(work.image)),
      '',
    ].join('\n'),
    [works],
  );

  const moveWork = (fromIndex, toIndex) => {
    if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return;

    setWorks((current) => {
      const next = [...current];
      const [item] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, item);
      return next;
    });
  };

  const moveToEdge = (id, edge) => {
    const fromIndex = works.findIndex((work) => work.id === id);
    const toIndex = edge === 'top' ? 0 : works.length - 1;
    moveWork(fromIndex, toIndex);
  };

  const copyOrder = async () => {
    await navigator.clipboard.writeText(orderText);
    setMessage('排序清单已复制');
  };

  const downloadOrder = () => {
    const blob = new Blob([orderText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'work-order.txt';
    link.click();
    URL.revokeObjectURL(url);
    setMessage('已下载 work-order.txt');
  };

  const resetOrder = () => {
    setWorks(initialWorks);
    setMessage('已恢复当前网页顺序');
  };

  return (
    <main className="sort-page">
      <header className="sort-header">
        <div>
          <span>Visual Sorter</span>
          <h1>作品可视化排序</h1>
          <p>拖拽缩略图即可调整每一张作品的展示顺序。排序越靠前，越先显示在作品区。</p>
        </div>
        <div className="sort-actions">
          <a href="/" className="sort-button secondary">返回网站</a>
          <button type="button" className="sort-button secondary" onClick={resetOrder}>
            <RotateCcw size={17} />
            恢复
          </button>
          <button type="button" className="sort-button" onClick={copyOrder}>
            <Copy size={17} />
            复制排序清单
          </button>
          <button type="button" className="sort-button" onClick={downloadOrder}>
            <Download size={17} />
            下载排序文件
          </button>
        </div>
      </header>

      {message ? <div className="sort-message">{message}</div> : null}

      <section className="sort-grid" aria-label="作品排序列表">
        {works.map((work, index) => (
          <article
            className={`sort-card${draggedId === work.id ? ' is-dragging' : ''}`}
            key={work.id}
            draggable
            onDragStart={() => setDraggedId(work.id)}
            onDragEnd={() => setDraggedId(null)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              const fromIndex = works.findIndex((item) => item.id === draggedId);
              moveWork(fromIndex, index);
              setDraggedId(null);
            }}
          >
            <img
              src={getPreviewImage(work.image)}
              alt=""
              width={work.width}
              height={work.height}
              loading={index < 24 ? 'eager' : 'lazy'}
              decoding="async"
            />
            <div className="sort-card-bar">
              <strong>{String(index + 1).padStart(3, '0')}</strong>
              <span>{getFileName(work.image)}</span>
              <GripVertical size={16} aria-hidden="true" />
            </div>
            <div className="sort-card-tools">
              <button type="button" onClick={() => moveToEdge(work.id, 'top')} aria-label="移到最前">
                <ArrowUpToLine size={15} />
              </button>
              <button type="button" onClick={() => moveToEdge(work.id, 'bottom')} aria-label="移到最后">
                <ArrowDownToLine size={15} />
              </button>
            </div>
          </article>
        ))}
      </section>

      <aside className="sort-output">
        <h2>生成的排序清单</h2>
        <p>下载或复制后替换 [src/data/work-order.txt]，再运行同步和构建。</p>
        <textarea value={orderText} readOnly aria-label="排序清单内容" />
      </aside>
    </main>
  );
}

createRoot(document.getElementById('sort-root')).render(<SortApp />);
