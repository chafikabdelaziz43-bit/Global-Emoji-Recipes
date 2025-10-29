import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface RecipeCardProps {
  recipe: string;
  imageUrl: string | null;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, imageUrl }) => {
  return (
    <div className="bg-white dark:bg-slate-800/80 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg border border-white/70 dark:border-slate-700/50 animate-fade-in-up w-full">
      <div className="flex flex-col md:flex-row gap-8">
        {imageUrl && (
          <div className="md:w-1/3 flex-shrink-0">
            <img 
              src={imageUrl} 
              alt="Generated photo of the dish" 
              className="w-full h-auto object-cover rounded-xl shadow-md border-2 border-white/50 dark:border-slate-700/50"
              loading="lazy"
            />
          </div>
        )}
        <div className={imageUrl ? "md:w-2/3" : "w-full"}>
          <ReactMarkdown
            children={recipe}
            remarkPlugins={[remarkGfm]}
            className="prose prose-orange dark:prose-invert max-w-none"
            components={{
              h1: ({node, ...props}) => <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-slate-900 dark:text-white" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-xl sm:text-2xl font-semibold mt-6 mb-3 border-b-2 border-orange-200 dark:border-slate-700 pb-2 text-slate-800 dark:text-slate-100" {...props} />,
              li: ({node, ...props}) => <li className="my-2" {...props} />,
              p: ({node, ...props}) => <p className="text-slate-600 dark:text-slate-300" {...props} />,
            }}
          />
        </div>
      </div>
    </div>
  );
};