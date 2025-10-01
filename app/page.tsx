import fs from 'fs';
import path from 'path';
import ReactMarkdown from 'react-markdown';

export default async function Home() {
  const markdownPath = path.join(process.cwd(), 'public', 'content.md');
  const markdownContent = fs.readFileSync(markdownPath, 'utf-8');

  return (
    <main className="min-h-screen p-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-900">
          Estrategias Avanzadas de Inversión y Opciones Financieras
        </h1>
        <div className="prose prose-lg max-w-none text-gray-800">
          <ReactMarkdown>{markdownContent}</ReactMarkdown>
        </div>
      </div>
    </main>
  );
}
